// Servidor de GOT Expediciones en Cloudflare.
// - Sirve la página (carpeta public).
// - /auth/discord y /auth/callback: entrar con Discord (solo miembros del servidor).
// - /api/cuenta: las mismas acciones que la edición local, aplicadas a las cuentas de todos.
// Todas las cuentas viven en un único Durable Object ("Realm") con SQLite, que atiende
// las acciones de una en una para que dos jugadores no se pisen.

import { DurableObject } from 'cloudflare:workers';
import * as R from './rules.js';
import { Unb, UnbError } from './unb.js';
import { writeTale } from './cronista.js';
import { writePlan } from './defensa.js';
import { Raids } from './saqueos.js';
import { Wars } from './guerras.js';
import { Duels } from './duelos.js';
import { Beasts } from './bestias.js';
import { Hunts } from './eventos.js';
import { Gallery } from './heroes.js';
import { cleanAll, hadTaken } from './reinicio.js';

const SESSION_COOKIE = 'sid';
const STATE_COOKIE = 'oauth_state';
const SESSION_DAYS = 30;
const GOLD_TTL = 30_000;      // cada cuánto se vuelve a leer el efectivo en UnbelievaBoat
const ARMORY_TTL = 60_000;    // cada cuánto se vuelve a leer el inventario
const RETRY_MS = 60_000;      // reintento de lo pendiente con UnbelievaBoat
const TALES_A_DAY = 160;      // crónicas al día con la IA gratis: cabe en el cupo de Cloudflare
const TALES_A_DAY_CLAUDE = 400;
const PLANS_A_DAY = 12;       // defensas que cada jugador puede pedir a la IA al día
const TALE_TRIES = [1, 5, 30, 120, 360].map(minutes => minutes * 60_000);

const json = (body, status = 200, headers = {}) => new Response(JSON.stringify(body), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers },
});

function cookies(request) {
  const out = {};
  for (const part of (request.headers.get('Cookie') || '').split(';')) {
    const at = part.indexOf('=');
    if (at > 0) out[part.slice(0, at).trim()] = decodeURIComponent(part.slice(at + 1).trim());
  }
  return out;
}

const cookie = (name, value, maxAge, path = '/') =>
  `${name}=${encodeURIComponent(value)}; Path=${path}; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;

function randomToken(bytes = 32) {
  const raw = crypto.getRandomValues(new Uint8Array(bytes));
  return btoa(String.fromCharCode(...raw)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function sha256(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
}

const realmOf = env => env.REALM.get(env.REALM.idFromName('poniente'));
const discordApi = env => (env.DISCORD_API || 'https://discord.com/api/v10').replace(/\/+$/, '');

function back(url, outcome, headers = {}) {
  return new Response(null, { status: 302, headers: { Location: url.origin + '/?acceso=' + outcome, 'Cache-Control': 'no-store', ...headers } });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    try {
      if (url.pathname === '/api/cuenta') return await account(request, env, url);
      if (url.pathname === '/api/defensa') return await account(request, env, url, 'defense');
      if (url.pathname === '/api/duelo') return await account(request, env, url, 'duel');
      if (url.pathname === '/api/bestias') return await account(request, env, url, 'beasts');
      if (url.pathname === '/api/saqueo') return await account(request, env, url, 'sack');
      if (url.pathname === '/api/guerra') return await account(request, env, url, 'war');
      if (url.pathname === '/api/heroes') return await account(request, env, url, 'heroes');
      if (url.pathname.startsWith('/api/foto/') && request.method === 'GET') {
        const photo = await realmOf(env).photo(url.pathname.slice(10));
        // La dirección cambia con cada foto, así que el navegador la puede guardar para siempre.
        return photo ? new Response(photo.body, { headers: { 'Content-Type': photo.type, 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'none'" } })
          : new Response('No encontrada', { status: 404 });
      }
      if (url.pathname === '/auth/discord') return startLogin(request, env, url);
      if (url.pathname === '/auth/callback') return await finishLogin(request, env, url);
      if (url.pathname === '/api/prueba' && env.TEST_HOOKS === '1') return await testHook(request, env, url);
      if (url.pathname === '/api/inventario' && request.method === 'GET') {
        // Muestra al jugador lo que UnbelievaBoat devuelve de su inventario (solo el suyo).
        const result = await realmOf(env).inventoryCheck(cookies(request)[SESSION_COOKIE] || '');
        return new Response(JSON.stringify(result, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
      }
      if (url.pathname === '/api/cronicas' && request.method === 'GET') {
        return json(await realmOf(env).chronicles(Object.fromEntries(url.searchParams), cookies(request)[SESSION_COOKIE] || ''));
      }
      if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/auth/')) return new Response('No encontrado', { status: 404 });
      return env.ASSETS.fetch(request);
    } catch (e) {
      console.error('Error del servidor', e?.stack || e);
      return json({ error: 'Error del servidor. Inténtalo de nuevo en un momento.' }, 500);
    }
  },
};

async function account(request, env, url, kind = 'account') {
  if (request.method !== 'POST') return json({ error: 'Método no permitido.' }, 405);
  // La página siempre manda esta cabecera. Otra web no puede añadirla sin permiso (CORS).
  if (request.headers.get('X-Expediciones') !== '1') return json({ error: 'Petición no válida.' }, 403);
  const origin = request.headers.get('Origin');
  if (origin && origin !== url.origin) return json({ error: 'Petición no válida.' }, 403);
  const text = await request.text();
  if (text.length > (kind === 'heroes' ? 600_000 : 200_000)) return json({ error: 'Petición demasiado grande.' }, 413);
  let input;
  try { input = JSON.parse(text); } catch { return json({ error: 'Petición no válida.' }, 400); }
  if (!input || typeof input !== 'object' || Array.isArray(input) || (kind === 'account' && typeof input.action !== 'string')) return json({ error: 'Petición no válida.' }, 400);
  const token = cookies(request)[SESSION_COOKIE] || '';
  const realm = realmOf(env);
  const result = kind === 'defense' ? await realm.defense(input, token) : kind === 'duel' ? await realm.duel(input, token) : kind === 'beasts' ? await realm.beastFight(input, token) : kind === 'sack' ? await realm.sack(input, token) : kind === 'war' ? await realm.war(input, token) : kind === 'heroes' ? await realm.gallery(input, token) : await realm.account(input, token);
  const headers = result.logout ? { 'Set-Cookie': cookie(SESSION_COOKIE, '', 0) } : {};
  return json(result.body, result.status || 200, headers);
}

function startLogin(request, env, url) {
  if (!env.DISCORD_CLIENT_ID || !env.DISCORD_CLIENT_SECRET) return back(url, 'sin-configurar');
  const state = randomToken(24);
  const authorize = new URL(env.DISCORD_AUTHORIZE || 'https://discord.com/oauth2/authorize');
  authorize.searchParams.set('response_type', 'code');
  authorize.searchParams.set('client_id', env.DISCORD_CLIENT_ID);
  authorize.searchParams.set('scope', 'identify guilds.members.read');
  authorize.searchParams.set('redirect_uri', url.origin + '/auth/callback');
  authorize.searchParams.set('state', state);
  authorize.searchParams.set('prompt', 'none');
  return new Response(null, {
    status: 302,
    headers: { Location: authorize.toString(), 'Set-Cookie': cookie(STATE_COOKIE, state, 600, '/auth'), 'Cache-Control': 'no-store' },
  });
}

async function finishLogin(request, env, url) {
  const clearState = { 'Set-Cookie': cookie(STATE_COOKIE, '', 0, '/auth') };
  const state = url.searchParams.get('state');
  const code = url.searchParams.get('code');
  if (url.searchParams.get('error')) return back(url, 'cancelado', clearState);
  if (!state || !code || state !== cookies(request)[STATE_COOKIE]) return back(url, 'caducado', clearState);
  const api = discordApi(env);
  const tokenRes = await fetch(api + '/oauth2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
    body: new URLSearchParams({
      client_id: env.DISCORD_CLIENT_ID,
      client_secret: env.DISCORD_CLIENT_SECRET,
      grant_type: 'authorization_code',
      code,
      redirect_uri: url.origin + '/auth/callback',
    }),
  });
  if (!tokenRes.ok) {
    console.error('Discord rechazó el código', tokenRes.status, (await tokenRes.text()).slice(0, 300));
    return back(url, 'error', clearState);
  }
  const { access_token: access } = await tokenRes.json();
  const auth = { Authorization: 'Bearer ' + access, Accept: 'application/json' };
  const userRes = await fetch(api + '/users/@me', { headers: auth });
  if (!userRes.ok) return back(url, 'error', clearState);
  const user = await userRes.json();
  const memberRes = await fetch(api + '/users/@me/guilds/' + env.DISCORD_GUILD_ID + '/member', { headers: auth });
  if (memberRes.status === 404) return back(url, 'no-miembro', clearState);
  if (!memberRes.ok) return back(url, 'error', clearState);
  const member = await memberRes.json();
  const name = String(member.nick || user.global_name || user.username || 'Jugador').slice(0, 32);
  const token = await realmOf(env).login({ discord: String(user.id), name, roles: Array.isArray(member.roles) ? member.roles.map(String) : [] });
  const headers = new Headers({ Location: url.origin + '/?acceso=ok', 'Cache-Control': 'no-store' });
  headers.append('Set-Cookie', clearState['Set-Cookie']);
  headers.append('Set-Cookie', cookie(SESSION_COOKIE, token, SESSION_DAYS * 86400));
  return new Response(null, { status: 302, headers });
}

// Solo para las pruebas locales (TEST_HOOKS=1): adelanta el reloj de las partidas en curso.
async function testHook(request, env, url) {
  const days = Number(url.searchParams.get('dias') || 0);
  if (url.searchParams.has('reloj')) return json(await realmOf(env).testClock(Number(url.searchParams.get('reloj')) || 0));
  return json(await realmOf(env).testShift(days));
}

// Lo único que se puede hacer con el juego cerrado: leer y escribir cuervos, ponerle nombre a una bestia y escribir la defensa.
const WHILE_CLOSED = new Set(['readRavens', 'raven', 'takeGift', 'nameBeast', 'savePlan', 'saveRoute', 'dropRoute']);
// Especies que ya comparten cuenta con Discord. «true» es de cuando solo había cinco.
const firstRecruits = ['Centauro', 'Sátiro guerrero', 'Minotauro', 'Orco', 'Gigante norteño'];
const linkedRecruits = game => game?.recruitsLinked === true ? firstRecruits : game?.recruitsLinked || [];

// Reclutas de un jugador: su bolsa, lo que guardó para otras casas y su establo.
function recruitsOf(row) {
  const out = {};
  const add = beasts => { for (const unit of R.recruitNames) if (beasts?.[unit]) out[unit] = (out[unit] || 0) + beasts[unit]; };
  add(row.game?.bag?.beasts);
  for (const bag of Object.values(row.game?.coffers || {})) add(bag?.beasts);
  for (const entry of Array.isArray(row.game?.stable) ? row.game.stable : []) if (R.recruitNames.includes(entry.species)) add({ [entry.species]: entry.count });
  // Los que están de marcha siguen siendo suyos. Los regalados ya no.
  for (const move of row.game?.moves || []) if (!move.gift) for (const group of move.recruits || []) add({ [group.species]: group.count });
  return out;
}

// Los nuevos entran al establo, listos para marchar. Al quitar: primero de la bolsa, luego de lo guardado y al final los menos expertos.
function withRecruits(hero, game, unit, diff) {
  const next = structuredClone(game);
  const change = (beasts, n) => { const left = (beasts[unit] || 0) + n; if (left > 0) beasts[unit] = left; else delete beasts[unit]; };
  next.bag = next.bag || {};
  next.bag.beasts = next.bag.beasts || {};
  if (diff > 0) {
    const copy = { hero, game: next };
    // Las que pasan del máximo por jugador esperan en Discord hasta que haya sitio.
    const count = Math.min(diff, R.recruitRoom(copy));
    if (!count) return game;
    R.stableRecruits(copy, [{ species: unit, count, xp: 0 }]);
    return copy.game;
  }
  let left = -diff;
  for (const beasts of [next.bag.beasts, ...Object.values(next.coffers || {}).map(bag => bag?.beasts).filter(Boolean)]) {
    const n = Math.min(left, beasts[unit] || 0);
    if (n) { change(beasts, -n); left -= n; }
  }
  if (left && Array.isArray(next.stable)) {
    for (const entry of next.stable.filter(e => e.species === unit).sort((a, b) => (a.xp || 0) - (b.xp || 0))) {
      const n = Math.min(left, entry.count || 0);
      entry.count -= n;
      left -= n;
    }
    next.stable = next.stable.filter(e => e.species !== unit || e.count > 0);
  }
  for (const move of left ? next.moves || [] : []) {
    if (move.gift || !move.recruits) continue;
    for (const group of move.recruits.filter(g => g.species === unit)) {
      const n = Math.min(left, group.count);
      group.count -= n;
      left -= n;
    }
    move.recruits = move.recruits.filter(g => g.count > 0);
  }
  return next;
}

export class Realm extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.unb = env.UNB_TOKEN && env.DISCORD_GUILD_ID ? new Unb(env) : null;
    this.rows = new Map();
    this.goldAt = new Map();
    this.armories = new Map();
    this.sentAt = new Map();
    this.chain = Promise.resolve();
    ctx.blockConcurrencyWhile(async () => {
      this.sql.exec(`CREATE TABLE IF NOT EXISTS players (
        id TEXT PRIMARY KEY, discord TEXT UNIQUE, hero TEXT UNIQUE, data TEXT NOT NULL)`);
      this.sql.exec(`CREATE TABLE IF NOT EXISTS sessions (
        hash TEXT PRIMARY KEY, player TEXT NOT NULL, expires INTEGER NOT NULL)`);
      this.sql.exec(`CREATE TABLE IF NOT EXISTS outbox (
        id INTEGER PRIMARY KEY AUTOINCREMENT, discord TEXT NOT NULL, kind TEXT NOT NULL,
        unit TEXT, amount INTEGER NOT NULL, reason TEXT, tries INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL)`);
      this.sql.exec(`CREATE TABLE IF NOT EXISTS settled (key TEXT PRIMARY KEY, at INTEGER NOT NULL)`);
      this.sql.exec(`CREATE TABLE IF NOT EXISTS unit_items (unit TEXT PRIMARY KEY, item TEXT NOT NULL)`);
      for (const { data } of this.sql.exec('SELECT data FROM players')) {
        const row = JSON.parse(data);
        this.rows.set(row.id, row);
      }
      this.sql.exec(`CREATE TABLE IF NOT EXISTS chronicles (
        id TEXT PRIMARY KEY, raid TEXT NOT NULL, hero TEXT NOT NULL, house TEXT NOT NULL, kind TEXT NOT NULL,
        at INTEGER NOT NULL, secret INTEGER NOT NULL, ord INTEGER NOT NULL, tale TEXT NOT NULL,
        title TEXT, body TEXT, author TEXT, tries INTEGER NOT NULL DEFAULT 0, next INTEGER, wait TEXT, UNIQUE (raid, hero))`);
      this.sql.exec('CREATE INDEX IF NOT EXISTS chronicles_house ON chronicles (house, at)');
      this.sql.exec('CREATE INDEX IF NOT EXISTS chronicles_next ON chronicles (next)');
      this.sql.exec('CREATE TABLE IF NOT EXISTS chronicle_notes (key TEXT PRIMARY KEY, value TEXT)');
      this.duels = new Duels(this);
      this.beasts = new Beasts(this);
      this.hunts = new Hunts(this);
      this.raids = new Raids(this);
      this.wars = new Wars(this);
      this.heroes = new Gallery(this);
      try {
        await this.pastChronicles();
        this.renameWorms();
        // Si cambió la IA (se añadió la clave de Claude, o por fin hay una), lo pendiente se intenta ya.
        const engine = env.ANTHROPIC_API_KEY ? 'claude' : env.AI ? 'gemma' : '';
        if (engine && this.note('ia') !== engine) {
          this.sql.exec('UPDATE chronicles SET next = ?, tries = 0, wait = NULL WHERE body IS NULL', Date.now());
          this.setNote('ia', engine);
          if ([...this.sql.exec('SELECT id FROM chronicles WHERE next IS NOT NULL LIMIT 1')].length) await this.wake(Date.now() + 2000);
        }
      } catch (e) { console.error('Crónicas anteriores', e?.stack || e); }
      // Si algo falla, queda cerrado y se vuelve a intentar en el siguiente arranque.
      try { this.reset(); } catch (e) { console.error('Reinicio', e?.stack || e); }
    });
  }
  // ---------- El reinicio ----------
  // La primera vez que arranca esta versión se guarda una copia de todo y se limpia cada cuenta.
  // Después el juego queda cerrado («cerrado») hasta que el staff lo abre («abierto»). Una base sin jugadores nace abierta.
  reset() {
    let state = this.note('reinicio');
    if (state == null) {
      this.closed = true;
      R.world.shutTrips(true);
      if (!this.rows.size) { state = 'abierto'; this.setNote('reinicio', state); }
      else {
        this.sql.exec('CREATE TABLE IF NOT EXISTS copias (id TEXT PRIMARY KEY, at INTEGER NOT NULL, data TEXT NOT NULL)');
        this.transaction(() => { for (const row of this.rows.values()) this.sql.exec('INSERT OR IGNORE INTO copias (id, at, data) VALUES (?, ?, ?)', row.id, Date.now(), JSON.stringify(row)); });
        for (const row of this.rows.values()) if (hadTaken(row)) console.log('Reinicio: Cuerno ancestral retirado a', row.hero);
        const clean = cleanAll([...this.rows.values()]);
        this.transaction(() => {
          this.writeRows(clean);
          // Lo que faltaba por llevar a Discord ya no vale: allí también se reinicia.
          this.sql.exec('DELETE FROM outbox');
          this.setNote('reinicio', 'cerrado');
        });
        for (const row of clean) this.rows.set(row.id, row);
        for (const live of [this.duels, this.beasts]) for (const room of [...live.live.values()]) if (room.war) live.drop(room);
        state = 'cerrado';
        console.log('Reinicio:', clean.length, 'cuentas limpias');
      }
    }
    this.closed = state !== 'abierto';
    R.world.shutTrips(this.closed);
  }

  // El staff lo abre cuando Discord ya está limpio. Las bestias empiezan a contar sus días desde aquí.
  openGame() {
    if (!this.closed) return false;
    const now = Date.now(), rows = [...this.rows.values()].filter(row => row.hero).map(row => ({ ...row, revision: row.revision + 1, game: { ...row.game,
      ...(Array.isArray(row.game.stable) ? { stable: row.game.stable.map(beast => beast.clock ? { ...beast, clock: now } : beast) } : {}) } }));
    this.transaction(() => { this.writeRows(rows); this.setNote('reinicio', 'abierto'); });
    for (const row of rows) this.rows.set(row.id, row);
    this.closed = false;
    R.world.shutTrips(false);
    this.goldAt.clear();
    this.armories.clear();
    this.ctx.waitUntil(this.wake(now + 1000));
    return true;
  }

  // Devuelve a Discord los reclutas de cada uno, de pocos en pocos. Manda lo que dice la página.
  // Quien no conteste tras varios intentos se queda para cuando entre a la página.
  async relink() {
    if (this.closed || !this.unb) return;
    const tries = this.relinkTries ||= new Map(), now = Date.now();
    const left = () => this.roster().filter(row => row.discord && row.game.recruitsPage && (tries.get(row.id)?.n || 0) < 5);
    const ready = left().filter(row => now >= (tries.get(row.id)?.next || 0)).slice(0, 4);
    for (const row of ready) {
      tries.set(row.id, { n: (tries.get(row.id)?.n || 0) + 1, next: now + RETRY_MS });
      await this.syncRecruits(row, true);
    }
    const rest = left();
    if (rest.length) await this.wake(Math.max(Date.now() + 2000, Math.min(...rest.map(row => tries.get(row.id)?.next || 0))));
  }

  // Una acción a la vez: las respuestas de UnbelievaBoat no deben mezclarse entre jugadores.
  serial(fn) {
    const run = this.chain.then(fn, fn);
    this.chain = run.catch(() => {});
    return run;
  }

  // ---------- Sesiones ----------
  async login(identity) {
    return this.serial(async () => {
      let row = [...this.rows.values()].find(r => r.discord === identity.discord);
      if (!row) {
        row = { id: crypto.randomUUID(), name: identity.name, handle: 'discord:' + identity.discord, discord: identity.discord,
          roles: identity.roles, hero: null, revision: 0, game: R.newJourney() };
      } else {
        row = { ...row, name: identity.name, roles: identity.roles };
      }
      this.save([row]);
      const token = randomToken();
      const now = Date.now();
      this.sql.exec('DELETE FROM sessions WHERE expires < ?', now);
      this.sql.exec('INSERT INTO sessions (hash, player, expires) VALUES (?, ?, ?)', await sha256(token), row.id, now + SESSION_DAYS * 86400_000);
      return token;
    });
  }

  async sessionPlayer(token) {
    if (!token) return null;
    const hash = await sha256(token);
    const found = [...this.sql.exec('SELECT player, expires FROM sessions WHERE hash = ?', hash)][0];
    if (!found) return null;
    if (found.expires < Date.now()) {
      this.sql.exec('DELETE FROM sessions WHERE hash = ?', hash);
      return null;
    }
    return this.rows.has(found.player) ? found.player : null;
  }

  // ---------- Acciones de la página ----------
  async account(input, token) {
    return this.serial(async () => {
      try {
        const result = await this.handle(input, token);
        this.ctx.waitUntil(this.serial(() => this.flush()));
        return result;
      } catch (e) {
        if (e instanceof R.PlayerError) return { status: 400, body: { error: e.message } };
        console.error('Fallo en la acción', input?.action, e?.stack || e);
        return { status: 500, body: { error: 'Error del servidor. Inténtalo de nuevo en un momento.' } };
      }
    });
  }

  async handle(input, token) {
    let id = await this.sessionPlayer(token);
    const action = input.action;
    let logout = false;
    if (action === 'logout') {
      if (token) this.sql.exec('DELETE FROM sessions WHERE hash = ?', await sha256(token));
      id = null;
      logout = true;
    } else if (action === 'register' || action === 'login') {
      throw new R.PlayerError('Entra con tu cuenta de Discord.');
    } else if (action === 'civic' || action === 'forge' || R.marketActions.includes(action) || R.partyActions.includes(action)) {
      R.ensurePlayer(id, R.sessionMessage);
      R.ensurePlayer(input.player === id, R.sessionMessage);
      R.ensurePlayer(!this.closed || WHILE_CLOSED.has(action), R.world.shutText);
      const actor = this.rows.get(id);
      await this.syncGold(actor, true);
      if (input.kit && typeof input.kit === 'object') await this.checkKit(this.rows.get(id), input.kit);
      if (action === 'travel' && input.mode === 'barco') await this.checkShip(this.rows.get(id));
      if (action === 'adoptBeast' || action === 'releaseBeast' || action === 'dismissTroops' || Object.keys(input.kit?.recruits || {}).length) await this.syncRecruits(this.rows.get(id), true);
      const rows = this.roster().map(r => structuredClone(r));
      const changes = R.withMarches(rows, input, (rows, input) => action === 'civic' ? R.civicChanges(R.world, rows, input)
        : R.partyActions.includes(action) ? R.partyChanges(rows, input, false, R.civicRevolts(R.world, rows))
        : (action === 'forge' ? R.forge : R.marketOrder)(rows, input));
      this.commit(changes, action);
      if (action === 'ritual') this.ctx.waitUntil(this.heroes.announce(this.rows.get(id)));
      if (['nameBeast', 'releaseBeast', 'giveBeast', 'takeGift', 'dropGift'].includes(action)) this.heroes.beastsMoved(this.rows.get(id).hero);
    } else if (action !== 'state') {
      R.ensurePlayer(id, R.sessionMessage);
      await this.syncGold(this.rows.get(id), true);
      const next = R.movePlayer(structuredClone(this.rows.get(id)), input);
      this.commit([next], action);
    } else if (id) {
      await this.syncGold(this.rows.get(id), false);
    }
    // Marchas que llegaron o volvieron mientras nadie miraba.
    const due = R.marchTick(this.roster().map(r => structuredClone(r)));
    if (due.length) this.commit(due, 'marcha');
    this.wars.settle();
    this.wars.follow();
    this.hunts.settle();
    this.hunts.follow();
    if (id) await this.syncRecruits(this.rows.get(id), false);
    const body = this.state(id);
    if (input.gallery !== this.heroes.version) body.gallery = this.heroes.view();
    if (id && this.unb && this.rows.get(id)?.discord) {
      const armory = await this.armory(this.rows.get(id), false).catch(e => { console.warn(e.message); return null; });
      if (armory) body.armory = this.freeUnits(this.rows.get(id), armory.counts);
    }
    return { body, logout };
  }

  roster() { return [...this.rows.values()].filter(r => r.hero); }

  state(id) {
    const row = id ? this.rows.get(id) : null;
    const roster = this.roster();
    const player = row ? { id, name: row.name, hero: row.hero, revision: row.revision, game: R.world.quietGame(row.game) } : null;
    // El combate ya está decidido, pero su grupo lo sabrá al llegar a casa.
    if (player?.game?.raid?.result) player.game = { ...player.game, raid: { ...row.game.raid, result: undefined } };
    const stock = player?.hero ? R.houseStock(player.hero, roster) : null;
    return { ...R.partyView(player?.hero, roster), civic: R.civicView(R.world, roster, player?.hero), player,
      taken: roster.map(v => v.hero), stock, market: R.marketFor(player?.game, undefined, player?.id) };
  }

  // Guarda filas. Un héroe solo puede tenerlo una cuenta (UNIQUE en la tabla).
  writeRows(rows) {
    for (const row of rows) {
      this.sql.exec(`INSERT INTO players (id, discord, hero, data) VALUES (?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET discord = excluded.discord, hero = excluded.hero, data = excluded.data`,
        row.id, row.discord || null, row.hero || null, JSON.stringify(row));
    }
  }

  transaction(fn) {
    try { this.ctx.storage.transactionSync(fn); }
    catch (e) {
      if (/UNIQUE/i.test(String(e?.message))) throw new R.PlayerError(R.usedMessage);
      throw e;
    }
  }

  save(rows) {
    this.transaction(() => this.writeRows(rows));
    for (const row of rows) this.rows.set(row.id, row);
  }

  // Aplica el resultado de una acción y deja anotado lo que hay que llevar a UnbelievaBoat.
  commit(changes, action) {
    const rows = changes.map(row => ({ ...(this.rows.get(row.id) || {}), ...row }));
    const now = Date.now();
    const pending = [];
    const settled = [];
    for (const row of rows) {
      const old = this.rows.get(row.id);
      if (!old || !row.discord || !this.unb) continue;
      const delta = Math.trunc((row.game?.bag?.gold || 0) - (old.game?.bag?.gold || 0));
      if (delta) pending.push([row.discord, 'cash', null, delta, 'GOT Expediciones · ' + action]);
      // Tropas regaladas, recibidas o perdidas en una guerra.
      for (const entry of row.game?.ledger || []) {
        const key = 'L:' + entry.id;
        if (!entry.id || !entry.n || settled.includes(key) || [...this.sql.exec('SELECT key FROM settled WHERE key = ?', key)].length) continue;
        settled.push(key);
        pending.push([row.discord, entry.n > 0 ? 'give' : 'item', entry.unit, Math.abs(Math.trunc(entry.n)), 'Marchas']);
      }
      // Reclutas ganados, entregados a otra casa o llevados al establo de un compañero.
      const linked = linkedRecruits(old.game);
      if (linked.length) {
        const before = recruitsOf(old), after = recruitsOf(row);
        for (const unit of linked) {
          const diff = (after[unit] || 0) - (before[unit] || 0);
          if (diff) pending.push([row.discord, diff > 0 ? 'give' : 'item', unit, Math.abs(diff), 'Reclutas']);
        }
      }
      const receipt = row.game?.receipt;
      if (receipt?.raid && receipt.losses && JSON.stringify(receipt) !== JSON.stringify(old.game?.receipt)) {
        const key = row.id + ':' + receipt.raid;
        const done = [...this.sql.exec('SELECT key FROM settled WHERE key = ?', key)].length;
        if (!done) {
          settled.push(key);
          for (const [unit, count] of Object.entries(receipt.losses)) {
            const amount = Math.trunc(Number(count) || 0);
            if (amount > 0) pending.push([row.discord, 'item', unit, amount, 'Bajas de ' + (receipt.destination || 'una incursión')]);
          }
        }
      }
    }
    const tales = this.newTales(rows);
    this.transaction(() => {
      this.writeRows(rows);
      this.writeTales(tales, now);
      for (const entry of pending) {
        this.sql.exec('INSERT INTO outbox (discord, kind, unit, amount, reason, created) VALUES (?, ?, ?, ?, ?, ?)', ...entry, now);
      }
      for (const key of settled) this.sql.exec('INSERT OR IGNORE INTO settled (key, at) VALUES (?, ?)', key, now);
    });
    for (const row of rows) this.rows.set(row.id, row);
    for (const [discord] of pending) this.armories.delete(discord);
    if (tales.length) this.ctx.waitUntil(this.wake(now + 1500));
  }

  // ---------- Crónicas ----------
  // Una alarma sirve para lo pendiente con UnbelievaBoat y para escribir: gana la más próxima.
  async wake(at) {
    const set = await this.ctx.storage.getAlarm();
    if (set == null || set > at) await this.ctx.storage.setAlarm(at);
  }

  // Salidas que se cobran con este cambio. Un fallo aquí nunca debe impedir que el jugador cobre.
  newTales(rows) {
    try {
      const groups = new Map();
      for (const row of rows) {
        const old = this.rows.get(row.id), receipt = row.game?.receipt;
        if (!receipt?.raid || !row.hero || !old?.hero || old.game?.receipt?.raid === receipt.raid) continue;
        const raid = old.game?.raid?.id === receipt.raid ? old.game.raid : null;
        groups.set(receipt.raid, [...(groups.get(receipt.raid) || []), { hero: row.hero, receipt, raid, game: old.game }]);
      }
      // Compañeros que todavía van de regreso: salen en el relato, y el suyo se escribe cuando lleguen.
      for (const [id, entries] of groups) {
        const raid = entries.find(e => e.raid)?.raid;
        for (const hero of raid?.heroes || []) {
          const row = [...this.rows.values()].find(r => r.hero === hero);
          if (row && !entries.some(e => e.hero === hero)) entries.push({ hero, receipt: null, raid, game: row.game });
        }
      }
      return [...groups].flatMap(([raid, entries]) => R.chroniclesOf(entries).map(tale => ({ ...tale, raid })));
    } catch (e) {
      console.error('No se pudo preparar la crónica', e?.stack || e);
      return [];
    }
  }

  writeTales(tales, now) {
    for (const { raid, hero, house, kind, secret, ord, at, ...tale } of tales) {
      this.sql.exec(`INSERT OR IGNORE INTO chronicles (id, raid, hero, house, kind, at, secret, ord, tale, next) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        crypto.randomUUID(), raid, hero, house, kind, (at || now) - ord, secret ? 1 : 0, ord, JSON.stringify(tale), now);
    }
  }

  // La primera vez se escribe también la última salida de cada héroe, para no empezar con el archivo vacío.
  async pastChronicles() {
    if ([...this.sql.exec("SELECT key FROM chronicle_notes WHERE key = 'inicio'")].length) return;
    const groups = new Map();
    for (const row of this.rows.values()) {
      const receipt = row.game?.receipt;
      if (row.hero && receipt?.raid) groups.set(receipt.raid, [...(groups.get(receipt.raid) || []), { hero: row.hero, receipt, raid: null, game: row.game }]);
    }
    const tales = [];
    for (const [raid, entries] of groups) {
      try { tales.push(...R.chroniclesOf(entries).map(tale => ({ ...tale, raid, at: R.chronicleTime(entries[0].game) }))); }
      catch (e) { console.error('Crónica anterior', raid, e?.stack || e); }
    }
    this.transaction(() => {
      this.writeTales(tales, Date.now());
      this.sql.exec("INSERT INTO chronicle_notes (key, value) VALUES ('inicio', ?)", String(Date.now()));
    });
    if (tales.length) await this.wake(Date.now() + 2000);
  }

  note(key) { return [...this.sql.exec('SELECT value FROM chronicle_notes WHERE key = ?', key)][0]?.value; }

  setNote(key, value) { this.sql.exec('INSERT OR REPLACE INTO chronicle_notes (key, value) VALUES (?, ?)', key, String(value)); }

  // Escribe lo pendiente sin frenar el juego: la IA tarda varios segundos y las acciones siguen entrando.
  async narrate() {
    if (this.narrating) return;
    this.narrating = true;
    try {
      const end = Date.now() + 5 * 60_000;
      while (Date.now() < end) {
        const due = [...this.sql.exec('SELECT * FROM chronicles WHERE next IS NOT NULL AND next <= ? ORDER BY next, at DESC LIMIT 1', Date.now())][0];
        if (!due) break;
        await this.tell(due);
      }
    } finally {
      this.narrating = false;
    }
    const next = [...this.sql.exec('SELECT MIN(next) AS next FROM chronicles WHERE next IS NOT NULL')][0]?.next;
    if (next) await this.wake(Math.max(Number(next), Date.now() + 1000));
  }

  async tell(row) {
    const day = new Date().toISOString().slice(0, 10), used = Number(this.note('dia:' + day) || 0);
    const tomorrow = Date.parse(day) + 86400_000 + 5 * 60_000;
    const hold = (until, wait) => this.sql.exec('UPDATE chronicles SET next = ?, wait = ? WHERE next IS NOT NULL AND next < ?', until, wait, until);
    const limit = Number(this.env.CHRONICLE_LIMIT) || (this.env.ANTHROPIC_API_KEY ? TALES_A_DAY_CLAUDE : TALES_A_DAY);
    if (used >= limit) return hold(tomorrow, 'cupo');
    const tale = { ...JSON.parse(row.tale), house: row.house };
    // Un relato ya escrito de la misma salida, para contar lo mismo. El del líder primero.
    const lead = [...this.sql.exec('SELECT title, body FROM chronicles WHERE raid = ? AND id != ? AND body IS NOT NULL ORDER BY ord LIMIT 1', row.raid, row.id)][0];
    const houses = [...new Set(R.world.heroes.map(hero => hero.house))];
    try {
      const text = await writeTale(this.env, tale, lead ? lead.title + '\n\n' + lead.body : '', houses, row.tries < 2);
      this.setNote('dia:' + day, used + 1);
      this.sql.exec('UPDATE chronicles SET title = ?, body = ?, author = ?, next = NULL, wait = NULL WHERE id = ?', text.title, text.body, text.author, row.id);
    } catch (e) {
      this.setNote('error', new Date().toISOString() + ' ' + e.message);
      if (e.kind === 'cupo') return hold(tomorrow, 'cupo');
      if (e.kind === 'nadie') return hold(Date.now() + 3600_000, 'ia');
      if (e.kind === 'texto') this.setNote('dia:' + day, used + 1);
      const pause = TALE_TRIES[row.tries];
      if (!pause) return this.sql.exec("UPDATE chronicles SET next = NULL, wait = 'nunca' WHERE id = ?", row.id);
      // Las de sus compañeros esperan a la del líder, para contar lo mismo.
      this.sql.exec('UPDATE chronicles SET tries = tries + 1 WHERE id = ?', row.id);
      this.sql.exec("UPDATE chronicles SET next = ?, wait = 'ia' WHERE raid = ? AND next IS NOT NULL AND ord >= ?", Date.now() + pause, row.raid, row.ord);
    }
  }

  // Lo que ve quien abre la sección. Las secretas solo salen, y solo se cuentan, para su propia casa.
  // El gusano de fuego ahora es el dragón valyrio: las crónicas ya guardadas usan el nombre nuevo. Las del Wyrm no cambian.
  renameWorms() {
    if (this.note('dragones')) return;
    const swap = text => text && text.replace(/gusanos de fuego/g, 'dragones valyrios').replace(/gusano de fuego/g, 'dragón valyrio')
      .replace(/Gusanos de fuego/g, 'Dragones valyrios').replace(/Gusano de fuego/g, 'Dragón valyrio')
      .replace(/gusanos/g, 'dragones').replace(/gusano/g, 'dragón').replace(/Gusanos/g, 'Dragones').replace(/Gusano/g, 'Dragón');
    const rows = [...this.sql.exec("SELECT id, tale, title, body FROM chronicles WHERE kind != 'jefe' AND (tale LIKE '%gusano%' OR title LIKE '%gusano%' OR body LIKE '%gusano%')")];
    for (const row of rows) this.sql.exec('UPDATE chronicles SET tale = ?, title = ?, body = ? WHERE id = ?', swap(row.tale), swap(row.title), swap(row.body), row.id);
    this.setNote('dragones', String(rows.length));
  }

  async chronicles(query, token) {
    const id = await this.sessionPlayer(token), house = R.findHero(this.rows.get(id)?.hero)?.house || '';
    const seen = '(secret = 0 OR house = ?)';
    const card = row => {
      const tale = JSON.parse(row.tale);
      return { id: row.id, hero: row.hero, house: row.house, kind: row.kind, at: row.at, place: tale.place, won: tale.won, line: tale.line,
        title: row.title || '', secret: !!row.secret, lead: row.body ? row.body.replace(/\n/g, ' ').slice(0, 130).replace(/\s+\S*$/, '') + '…' : row.wait === 'nunca' ? tale.plain : '' };
    };
    if (query.id) {
      const row = [...this.sql.exec(`SELECT * FROM chronicles WHERE id = ? AND ${seen}`, String(query.id), house)][0];
      if (!row) return { tale: null, others: [] };
      const others = [...this.sql.exec(`SELECT * FROM chronicles WHERE raid = ? AND id != ? AND ${seen} ORDER BY ord`, row.raid, row.id, house)];
      return { tale: { ...card(row), body: row.body || '', plain: JSON.parse(row.tale).plain, wait: row.body ? null : row.wait }, others: others.map(card) };
    }
    if (query.casa) {
      const many = Math.min(60, Math.max(1, Math.trunc(Number(query.cuantas)) || 12)), before = Number(query.antes) || Number.MAX_SAFE_INTEGER;
      const kind = String(query.tipo || '');
      const rows = [...this.sql.exec(`SELECT * FROM chronicles WHERE house = ? AND (? = '' OR kind = ?) AND at < ? AND ${seen} ORDER BY at DESC LIMIT ?`,
        String(query.casa), kind, kind, before, house, many + 1)];
      return { items: rows.slice(0, many).map(card), more: rows.length > many };
    }
    if (query.estado && id) {
      const count = where => Number([...this.sql.exec('SELECT COUNT(*) AS n FROM chronicles WHERE ' + where)][0].n);
      return { ia: this.env.ANTHROPIC_API_KEY ? 'Claude' : this.env.AI ? 'Gemma (Cloudflare)' : 'Ninguna: falta subir wrangler.jsonc', escritas: count('body IS NOT NULL'),
        en_espera: count('next IS NOT NULL'), solo_resumen: count("wait = 'nunca'"), hoy: Number(this.note('dia:' + new Date().toISOString().slice(0, 10)) || 0), ultimo_error: this.note('error') || null };
    }
    const houses = Object.fromEntries([...this.sql.exec(`SELECT house, COUNT(*) AS n FROM chronicles WHERE ${seen} GROUP BY house`, house)].map(row => [row.house, Number(row.n)]));
    return { houses, items: [...this.sql.exec(`SELECT * FROM chronicles WHERE ${seen} ORDER BY at DESC LIMIT 4`, house)].map(card) };
  }

  // ---------- Duelos ----------
  // Tampoco pasa por la cola: la sala guarda su propio estado y no toca la partida de nadie.
  async duel(input, token) {
    const player = await this.sessionPlayer(token);
    const viewer = player || (token ? 'visita:' + (await sha256(token)).slice(0, 16) : 'visita');
    return this.duels.handle(input, player, viewer);
  }
  async beastFight(input, token) {
    const player = await this.sessionPlayer(token), viewer = player || (token ? 'visita:' + (await sha256(token)).slice(0, 16) : 'visita');
    return this.beasts.handle(input, player, viewer);
  }
  // ---------- Héroes creados y fotos ----------
  async gallery(input, token) {
    const player = await this.sessionPlayer(token);
    return this.serial(() => this.heroes.handle(input, player));
  }
  async photo(hash) { return this.heroes.photo(hash); }
  // ---------- Saqueos ----------
  async sack(input, token) {
    const player = await this.sessionPlayer(token);
    const result = await this.raids.handle(input, player);
    this.ctx.waitUntil(this.serial(() => this.flush()));
    return result;
  }
  // ---------- Guerras ----------
  async war(input, token) {
    const player = await this.sessionPlayer(token);
    const result = await this.wars.handle(input, player);
    this.ctx.waitUntil(this.serial(() => this.flush()));
    return result;
  }
  now() { return Date.now(); }

  // ---------- Defensas ----------
  // No pasa por la cola de acciones: la IA tarda varios segundos y el juego sigue. No guarda nada: lo guarda el jugador al confirmar.
  async defense(input, token) {
    const fail = (error, status = 400) => ({ status, body: { error } });
    const id = await this.sessionPlayer(token), row = this.rows.get(id), world = R.world;
    if (!row?.hero) return fail(R.sessionMessage, 401);
    const spot = typeof input.castle === 'string' ? input.castle : '', post = world.postsOf(this.roster()).find(p => p.kind === 'trampa' && p.point === spot && world.knowsPost(row.hero, p));
    const castle = world.castleById(spot) || (post && world.fieldOf(null, spot));
    if (!castle || !world.governs(row.hero, castle.id)) return fail('Ese lugar no es tuyo.', 403);
    const text = (value, limit) => String(typeof value === 'string' ? value : '').trim().slice(0, limit);
    const layout = text(input.layout, world.planRules.layout), orders = text(input.orders, world.planRules.orders);
    if (!layout || !orders) return fail(post ? 'Escribe cómo es el lugar y qué pasa cuando entran.' : 'Escribe cómo es tu castillo y qué pones en cada lugar.');
    const plain = { body: { plan: world.plainPlan(layout, orders), author: '' } };
    const day = 'defensa:' + new Date().toISOString().slice(0, 10) + ':', key = day + id, used = Number(this.note(key) || 0);
    if (used >= PLANS_A_DAY) return fail('Ya le pediste ' + PLANS_A_DAY + ' defensas a la IA hoy. Mañana podrás pedir más.', 429);
    if ((this.planning ||= new Set()).has(id)) return fail('La IA todavía está ordenando tu defensa.', 429);
    this.planning.add(id);
    try {
      this.sql.exec("DELETE FROM chronicle_notes WHERE key LIKE 'defensa:%' AND key NOT LIKE ?", day + '%');
      this.setNote(key, used + 1);
      const garrison = world.garrisonText(world.garrisonOf(this.roster(), castle.id, null, true));
      const traps = post && ((post.arm || []).map(a => world.trapKinds[a.kind]?.name.toLowerCase()).filter(Boolean).join(', ') || 'ninguna');
      return { body: await writePlan(this.env, { castle: (post?.name || castle.name) + ', de la Casa ' + (post?.house || castle.house), garrison, layout, orders, ...(post ? { traps } : {}) }) };
    } catch (e) {
      console.error('Defensa', e?.message || e);
      return plain;
    } finally {
      this.planning.delete(id);
    }
  }

  // ---------- UnbelievaBoat ----------
  pendingCash(discord) {
    const row = [...this.sql.exec("SELECT COALESCE(SUM(amount), 0) AS total FROM outbox WHERE discord = ? AND kind = 'cash'", discord)][0];
    return Number(row?.total || 0);
  }

  // El oro de la página es el efectivo de UnbelievaBoat más lo que aún esté por enviar.
  async syncGold(row, force) {
    if (!this.unb || !row?.discord) return;
    if (!force && Date.now() - (this.goldAt.get(row.id) || 0) < GOLD_TTL) return;
    let cash;
    try { cash = await this.unb.cash(row.discord); }
    catch (e) { console.warn('No se pudo leer el efectivo', e.message); return; }
    this.goldAt.set(row.id, Date.now());
    const gold = cash + this.pendingCash(row.discord);
    const current = this.rows.get(row.id);
    if ((current.game?.bag?.gold || 0) === gold) return;
    // No cambia la revisión: el oro de Discord no invalida lo que el jugador tenga abierto.
    const next = { ...current, game: { ...current.game, bag: { ...(current.game.bag || {}), gold } } };
    this.save([next]);
  }

  // Lo que queda libre: inventario menos lo que está de marcha y lo que falta por descontar.
  freeUnits(row, counts) {
    const out = { ...counts }, away = R.committedUnits(row);
    for (const [unit, n] of Object.entries(away)) if (unit in out) out[unit] -= n;
    for (const { unit, total } of this.sql.exec("SELECT unit, SUM(amount) AS total FROM outbox WHERE discord = ? AND kind = 'item' GROUP BY unit", row.discord)) {
      if (unit in out) out[unit] -= Number(total);
    }
    for (const unit of Object.keys(out)) out[unit] = Math.max(0, out[unit]);
    return out;
  }

  // Los reclutas de la página y los del inventario de Discord son los mismos.
  // La primera vez se entregan en Discord los que ya se habían ganado; después manda Discord.
  async syncRecruits(row, fresh) {
    // Con el juego cerrado Discord se está limpiando: no se mira, para no borrar aquí los reclutas de nadie.
    if (!this.unb || !row?.discord || !row.hero || this.closed) return;
    const raid = row.game?.raid;
    if (raid && Object.keys(raid.kits?.[row.hero]?.recruits || {}).length) return;
    let armory;
    try { armory = await this.armory(row, fresh); }
    catch (e) { console.warn('No se pudieron leer los reclutas', e.message); return; }
    const current = this.rows.get(row.id), mine = recruitsOf(current), now = Date.now();
    // Una especie nueva empieza igual: primero se entrega en Discord lo que ya se tenía aquí.
    const linked = linkedRecruits(current.game), fresher = R.recruitNames.filter(unit => !linked.includes(unit));
    if (fresher.length) {
      const { recruitsPage, ...rest } = current.game, next = { ...current, game: { ...rest, recruitsLinked: [...R.recruitNames] } };
      this.transaction(() => {
        for (const unit of fresher) {
          const missing = (mine[unit] || 0) - (armory.counts[unit] || 0);
          // Tras el reinicio manda la página: también se quita en Discord lo que sobre.
          if (missing > 0 || (missing < 0 && recruitsPage)) this.sql.exec('INSERT INTO outbox (discord, kind, unit, amount, reason, created) VALUES (?, ?, ?, ?, ?, ?)', current.discord, missing > 0 ? 'give' : 'item', unit, Math.abs(missing), 'Reclutas', now);
        }
        this.writeRows([next]);
      });
      this.rows.set(current.id, next);
    }
    const waiting = {};
    for (const { unit, kind, total } of this.sql.exec("SELECT unit, kind, SUM(amount) AS total FROM outbox WHERE discord = ? AND kind IN ('give', 'item') GROUP BY unit, kind", row.discord)) {
      waiting[unit] = (waiting[unit] || 0) + (kind === 'give' ? 1 : -1) * Number(total);
    }
    let game = this.rows.get(row.id).game, changed = false;
    for (const unit of R.recruitNames) {
      // Si UnbelievaBoat no aceptó este objeto, no se toca lo que hay en la página hasta que exista en su tienda.
      const refused = 'X:' + row.discord + ':' + unit;
      if ([...this.sql.exec('SELECT key FROM settled WHERE key = ?', refused)].length) {
        if (!armory.ids[unit] && now - (this.storeSeen?.[refused] || 0) < 10 * 60_000) continue;
        (this.storeSeen ||= {})[refused] = now;
        const item = await this.itemId(unit, armory.ids).catch(() => null);
        if (!item) continue;
        const missing = (mine[unit] || 0) - (armory.counts[unit] || 0) - (waiting[unit] || 0);
        this.transaction(() => {
          this.sql.exec('DELETE FROM settled WHERE key = ?', refused);
          if (missing > 0) this.sql.exec('INSERT INTO outbox (discord, kind, unit, amount, reason, created) VALUES (?, ?, ?, ?, ?, ?)', row.discord, 'give', unit, missing, 'Reclutas', now);
        });
        if (missing > 0) await this.wake(now + 1000);
        continue;
      }
      const diff = Math.max(0, (armory.counts[unit] || 0) + (waiting[unit] || 0)) - (mine[unit] || 0);
      // Justo después de entregar algo, UnbelievaBoat puede tardar en mostrarlo.
      if (!diff || (diff < 0 && now - (this.sentAt.get(row.discord) || 0) < 60_000)) continue;
      const next = withRecruits(row.hero, game, unit, diff);
      changed ||= next !== game;
      game = next;
    }
    if (changed) this.save([{ ...this.rows.get(row.id), game }]);
  }

  async checkShip(row) {
    if (!this.unb || !row?.discord) return;
    let armory;
    try { armory = await this.armory(row, true); }
    catch { throw new R.PlayerError('No se pudo comprobar tu inventario de UnbelievaBoat. Inténtalo de nuevo en un momento.'); }
    const free = this.freeUnits(row, armory.counts);
    if (!['barco', 'galeon', 'destructor'].some(ship => free[ship] > 0)) throw new R.PlayerError('Para viajar en barco necesitas uno libre en tu inventario de Discord.');
  }

  // ID del objeto de UnbelievaBoat de una unidad: el del jugador, uno ya visto o el de la tienda.
  async itemId(unit, ids) {
    if (ids[unit]) return ids[unit];
    const seen = [...this.sql.exec('SELECT item FROM unit_items WHERE unit = ?', unit)][0];
    if (seen) return seen.item;
    const store = this.unb.armory(await this.unb.store());
    return store.ids[unit] || null;
  }

  async armory(row, fresh) {
    const cached = this.armories.get(row.discord);
    if (!fresh && cached && Date.now() - cached.at < ARMORY_TTL) return cached;
    const items = await this.unb.inventory(row.discord);
    const armory = { ...this.unb.armory(items), at: Date.now() };
    this.armories.set(row.discord, armory);
    for (const [unit, item] of Object.entries(armory.ids)) this.sql.exec('INSERT OR REPLACE INTO unit_items (unit, item) VALUES (?, ?)', unit, item);
    return armory;
  }

  // No se puede llevar a la marcha más de lo que hay en el inventario de UnbelievaBoat.
  async checkKit(row, kit) {
    if (!this.unb || !row?.discord) return;
    const wanted = {};
    for (const group of ['troops', 'siege', 'ships']) {
      for (const [unit, count] of Object.entries(kit[group] || {})) {
        const n = Math.trunc(Number(count) || 0);
        if (n > 0) wanted[unit] = (wanted[unit] || 0) + n;
      }
    }
    if (!Object.keys(wanted).length) return;
    let armory;
    try { armory = await this.armory(row, true); }
    catch (e) {
      console.warn('No se pudo leer el inventario', e.message);
      throw new R.PlayerError('No se pudo comprobar tu inventario de UnbelievaBoat. Inténtalo de nuevo en un momento.');
    }
    const names = Object.fromEntries(Object.values(R.armyUnits).flat().map(unit => [unit.id, unit.name]));
    const free = this.freeUnits(row, armory.counts);
    for (const [unit, n] of Object.entries(wanted)) {
      const have = free[unit] || 0;
      if (n > have) {
        throw new R.PlayerError((have < (armory.counts[unit] || 0) ? 'Te quedan libres ' : 'En UnbelievaBoat tienes ') + have + ' de ' + (names[unit] || unit) + '. No puedes llevar ' + n + '.');
      }
    }
  }

  // Envía a UnbelievaBoat el oro ganado o gastado y las bajas. Lo que falle se reintenta solo.
  async flush() {
    if (!this.unb) return;
    const entries = [...this.sql.exec('SELECT * FROM outbox ORDER BY id LIMIT 40')];
    for (const entry of entries) {
      try {
        if (entry.kind === 'cash') {
          await this.unb.addCash(entry.discord, entry.amount, entry.reason);
        } else if (entry.kind === 'give') {
          const armory = await this.armory({ discord: entry.discord }, true);
          const item = await this.itemId(entry.unit, armory.ids);
          if (item) await this.unb.addItem(entry.discord, item, entry.amount);
          else {
            console.error('No se encontró el objeto en UnbelievaBoat', JSON.stringify(entry));
            this.noSync(entry);
          }
          this.sentAt.set(entry.discord, Date.now());
          this.armories.delete(entry.discord);
        } else {
          const armory = await this.armory({ discord: entry.discord }, true);
          const have = armory.counts[entry.unit] || 0;
          const take = Math.min(have, entry.amount);
          if (take > 0 && armory.ids[entry.unit]) await this.unb.removeItem(entry.discord, armory.ids[entry.unit], take);
          if (take < entry.amount) console.warn('Bajas sin descontar del todo', entry.discord, entry.unit, entry.amount - take);
          this.armories.delete(entry.discord);
        }
        this.sql.exec('DELETE FROM outbox WHERE id = ?', entry.id);
      } catch (e) {
        if (e instanceof UnbError && !e.temporary) {
          console.error('UnbelievaBoat rechazó un movimiento; se descarta', JSON.stringify(entry), e.message);
          if (entry.kind === 'give') this.noSync(entry);
          this.sql.exec('DELETE FROM outbox WHERE id = ?', entry.id);
          continue;
        }
        console.warn('UnbelievaBoat no disponible; se reintentará', e.message);
        this.sql.exec('UPDATE outbox SET tries = tries + 1 WHERE id = ?', entry.id);
        await this.wake(Date.now() + RETRY_MS);
        return;
      }
    }
    if ([...this.sql.exec('SELECT id FROM outbox LIMIT 1')].length) await this.wake(Date.now() + 1000);
  }

  noSync(entry) {
    if (R.recruitNames.includes(entry.unit)) this.sql.exec('INSERT OR IGNORE INTO settled (key, at) VALUES (?, ?)', 'X:' + entry.discord + ':' + entry.unit, Date.now());
  }

  async alarm() {
    await this.serial(async () => { await this.relink(); await this.flush(); });
    try { await this.narrate(); } catch (e) { console.error('Crónicas', e?.stack || e); await this.wake(Date.now() + RETRY_MS); }
  }

  // Diagnóstico: qué objetos devuelve UnbelievaBoat y con qué unidad del juego se reconoce cada uno.
  async inventoryCheck(token) {
    return this.serial(async () => {
      const id = await this.sessionPlayer(token);
      if (!id) return { error: 'Primero entra a la página con Discord y luego abre este enlace.' };
      const row = this.rows.get(id);
      if (!this.unb) return { error: 'Falta la clave UNB_TOKEN en Cloudflare.' };
      try {
        const items = await this.unb.inventory(row.discord);
        const armory = this.unb.armory(items);
        this.armories.set(row.discord, { ...armory, at: Date.now() });
        return {
          jugador: row.name,
          discord: row.discord,
          unidades_reconocidas: armory.counts,
          objetos_en_unbelievaboat: items.map(item => ({ nombre: item.name, cantidad: item.quantity })),
        };
      } catch (e) {
        return { error: 'UnbelievaBoat respondió con un error: ' + e.message };
      }
    });
  }

  // Solo pruebas locales: adelanta el reloj del juego.
  async testClock(ms) {
    const real = this.realNow ||= Date.now.bind(Date);
    Date.now = () => real() + ms;
    return { now: Date.now() };
  }

  // Solo pruebas locales.
  async testShift(days) {
    return this.serial(async () => {
      const changed = [];
      for (const row of this.rows.values()) {
        if (!row.game?.raid) continue;
        if (row.game.raid.kind === 'march') continue;
        changed.push({ ...row, game: { ...row.game, raid: { ...row.game.raid, date: row.game.raid.date - days * 86400_000 } } });
      }
      const back = days * 86400_000, times = ['start', 'arrive', 'home', 'meet', 'together', 'date'];
      const shift = o => o && Object.fromEntries(Object.entries(o).map(([k, v]) => [k, times.includes(k) && Number.isFinite(v) ? v - back : v]));
      for (const row of this.rows.values()) {
        if (!row.game?.moves?.length && !row.game?.campaign && !row.game?.travel) continue;
        const now = changed.find(r => r.id === row.id) || row;
        const next = { ...now, game: { ...now.game, moves: (row.game.moves || []).map(shift), campaign: shift(row.game.campaign), ...(row.game.travel ? { travel: shift(row.game.travel) } : {}) } };
        if (now === row) changed.push(next); else changed[changed.indexOf(now)] = next;
      }
      this.save(changed);
      return { moved: changed.length };
    });
  }
}
