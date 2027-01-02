// Galería: héroes creados desde la página, fotos de héroes y monturas, y rituales de Moraathis.
// Crear héroes y quitar fotos ajenas pide la contraseña del staff. Está en el secreto CLAVE_HEROES de Cloudflare,
// nunca en este repositorio ni en la página.
import * as R from './rules.js';

const W = R.world;
const HOUR = 3600_000;
const PASS_HOURS = 4;          // cuánto dura la entrada del staff
const TRIES = 6;               // contraseñas mal escritas por jugador y hora
const TRIES_ALL = 60;          // y entre todos
const PHOTOS_A_DAY = 40;       // fotos que puede subir cada jugador al día
const PHOTO_BYTES = 330_000;
const HEROES = 60;             // héroes creados en la página, como mucho

const fail = (error, status = 400, more = {}) => ({ status, body: { error, ...more } });
const hex = bytes => [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, '0')).join('');
const digest = async data => hex(await crypto.subtle.digest('SHA-256', typeof data === 'string' ? new TextEncoder().encode(data) : data));
const token = () => hex(crypto.getRandomValues(new Uint8Array(24)));
// El tipo se decide por el contenido, no por lo que diga quien la sube.
const imageType = b => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff ? 'image/jpeg'
  : String.fromCharCode(...b.slice(0, 4)) === 'RIFF' && String.fromCharCode(...b.slice(8, 12)) === 'WEBP' ? 'image/webp' : null;

function readPhoto(photo) {
  if (typeof photo?.data !== 'string' || photo.data.length > PHOTO_BYTES * 1.4) throw new R.PlayerError('Esa imagen pesa demasiado. Prueba con otra.');
  let bytes;
  try { bytes = Uint8Array.from(atob(photo.data), c => c.charCodeAt(0)); } catch { throw new R.PlayerError('No se pudo leer esa imagen.'); }
  const type = imageType(bytes), w = Math.round(Number(photo.w)), h = Math.round(Number(photo.h));
  if (!type || bytes.length > PHOTO_BYTES || !(w >= 40 && w <= 2000 && h >= 40 && h <= 2000)) throw new R.PlayerError('No se pudo usar esa imagen. Prueba con una en JPG o PNG.');
  return { bytes, type, w, h };
}

export class Gallery {
  constructor(host) {
    this.host = host;
    this.sql = host.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS extra_heroes (id TEXT PRIMARY KEY, sheet TEXT NOT NULL, author TEXT, at INTEGER NOT NULL)');
    this.sql.exec(`CREATE TABLE IF NOT EXISTS photos (key TEXT PRIMARY KEY, hash TEXT NOT NULL, type TEXT NOT NULL,
      w INTEGER NOT NULL, h INTEGER NOT NULL, body BLOB NOT NULL, owner TEXT, at INTEGER NOT NULL)`);
    this.sql.exec('CREATE INDEX IF NOT EXISTS photos_hash ON photos (hash)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS staff_passes (hash TEXT PRIMARY KEY, player TEXT NOT NULL, expires INTEGER NOT NULL)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS castle_names (id TEXT PRIMARY KEY, name TEXT NOT NULL, author TEXT, at INTEGER NOT NULL)');
    for (const { id, name } of this.sql.exec('SELECT id, name FROM castle_names')) W.nameCastle(id, name);
    // Títulos que el staff cambió a héroes de siempre. Los de un héroe creado aquí van en su ficha.
    this.sql.exec('CREATE TABLE IF NOT EXISTS hero_titles (id TEXT PRIMARY KEY, title TEXT NOT NULL, author TEXT, at INTEGER NOT NULL)');
    W.setTitles(this.titles());
    this.sheets = new Map();
    for (const row of this.sql.exec('SELECT id, sheet FROM extra_heroes ORDER BY at')) {
      try { this.put(row.id, JSON.parse(row.sheet)); } catch (e) { console.error('Héroe guardado', row.id, e?.message); }
    }
    this.version = Number(host.note('galeria')) || 1;
  }

  put(id, sheet) {
    const hero = { ...R.world.heroSheet(sheet), id };
    this.sheets.set(id, { sheet, hero });
    R.world.addHero({ ...hero });
  }

  titles() { return Object.fromEntries([...this.sql.exec('SELECT id, title FROM hero_titles')].map(({ id, title }) => [id, title])); }

  bump() { this.version++; this.host.setNote('galeria', this.version); }

  // Lo que ven todos. Una foto de montura solo sale si su dueño todavía la tiene.
  view() {
    const photos = {}, owners = new Map(this.host.roster().map(row => [row.hero, row]));
    for (const { key, hash, w, h } of this.sql.exec('SELECT key, hash, w, h FROM photos')) {
      const entry = { url: '/api/foto/' + hash, w, h };
      if (key.startsWith('beast:')) {
        const beast = this.beast(owners.get(key.split(':')[1]), key.split(':').slice(2).join(':'));
        if (!beast) continue;
        entry.name = beast.name || beast.species;
      }
      photos[key] = entry;
    }
    return { v: this.version, titles: this.titles(), heroes: [...this.sheets.values()].map(({ hero }) => hero), photos,
      castles: Object.fromEntries([...this.sql.exec('SELECT id, name FROM castle_names')].map(({ id, name }) => [id, name])) };
  }

  beast(row, id) {
    const found = row?.hero && W.stableOf(row.hero, row.game).find(entry => entry.id === id && W.isRidden(entry.species));
    return found ? W.beastView(found) : null;
  }

  photo(hash) {
    const row = /^[0-9a-f]{40}$/.test(hash) && [...this.sql.exec('SELECT type, body FROM photos WHERE hash = ? LIMIT 1', hash)][0];
    return row ? { type: row.type, body: row.body } : null;
  }

  // Cambió el nombre o el dueño de una montura con foto.
  beastsMoved(hero) {
    if ([...this.sql.exec("SELECT key FROM photos WHERE key LIKE 'beast:' || ? || ':%' LIMIT 1", hero)].length) this.bump();
  }

  async staff(pass, player) {
    if (typeof pass !== 'string' || !pass) return false;
    const row = [...this.sql.exec('SELECT player, expires FROM staff_passes WHERE hash = ?', await digest(pass))][0];
    return !!row && row.player === player && row.expires > Date.now();
  }

  async enter(input, player) {
    const secret = String(this.host.env.CLAVE_HEROES || '').trim();
    if (!secret) return fail('Falta poner la contraseña en Cloudflare: un secreto llamado CLAVE_HEROES.', 503);
    const now = Date.now(), hour = Math.floor(now / HOUR), mine = 'clave:' + hour + ':' + player, all = 'clave:' + hour + ':todos';
    const used = Number(this.host.note(mine) || 0), total = Number(this.host.note(all) || 0);
    if (used >= TRIES || total >= TRIES_ALL) return fail('Demasiados intentos. Prueba otra vez dentro de una hora.', 429);
    if (await digest(String(input.password ?? '').trim()) !== await digest(secret)) {
      this.sql.exec("DELETE FROM chronicle_notes WHERE key LIKE 'clave:%' AND key NOT LIKE ?", 'clave:' + hour + ':%');
      this.host.setNote(mine, used + 1);
      this.host.setNote(all, total + 1);
      return fail('Contraseña incorrecta.' + (used + 1 < TRIES ? ' Te quedan ' + (TRIES - used - 1) + (TRIES - used - 1 === 1 ? ' intento.' : ' intentos.') : ''), 403);
    }
    const pass = token();
    this.sql.exec('DELETE FROM staff_passes WHERE expires < ?', now);
    this.sql.exec('INSERT INTO staff_passes (hash, player, expires) VALUES (?, ?, ?)', await digest(pass), player, now + PASS_HOURS * HOUR);
    return { body: { pass, ...this.room() } };
  }

  // Lo que ve el staff: rituales sin responder y los héroes creados aquí.
  room() {
    const rites = this.host.roster().filter(row => row.game?.ritual && !row.game.ritual.answered)
      .map(row => ({ player: row.id, hero: row.hero, id: row.game.ritual.id, who: row.game.ritual.who, ask: row.game.ritual.ask, at: row.game.ritual.at })).sort((a, b) => a.at - b.at);
    return { rites, heroes: [...this.sheets].map(([id, { sheet }]) => ({ id, sheet })), gallery: this.view() };
  }

  async store(key, photo, player) {
    const { bytes, type, w, h } = readPhoto(photo);
    const day = new Date().toISOString().slice(0, 10), note = 'fotos:' + day + ':' + player, used = Number(this.host.note(note) || 0);
    if (used >= PHOTOS_A_DAY) throw new R.PlayerError('Ya subiste ' + PHOTOS_A_DAY + ' fotos hoy. Mañana podrás subir más.');
    const hash = (await digest(new Uint8Array([...new TextEncoder().encode(key + '|'), ...bytes]))).slice(0, 40);
    this.sql.exec("DELETE FROM chronicle_notes WHERE key LIKE 'fotos:%' AND key NOT LIKE ?", 'fotos:' + day + ':%');
    this.host.setNote(note, used + 1);
    this.sql.exec('INSERT OR REPLACE INTO photos (key, hash, type, w, h, body, owner, at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', key, hash, type, w, h, bytes.buffer, player, Date.now());
    this.bump();
  }

  // Cada jugador cambia la foto de su héroe y de sus monturas. El staff, cualquiera.
  owns(row, key) {
    const [kind, hero, ...rest] = key.split(':');
    if (kind === 'castle') return !rest.length && !!row?.hero && W.hasPhoto(W.castleById(hero)) && W.marksCastle(row.hero, W.castleById(hero));
    if (!row?.hero || row.hero !== hero) return false;
    return kind === 'hero' ? !rest.length : kind === 'beast' && !!this.beast(row, rest.join(':'));
  }

  known(key) {
    const [kind, hero, ...rest] = key.split(':');
    if (kind === 'castle') return !rest.length && W.hasPhoto(W.castleById(hero));
    if (!R.findHero(hero)) return false;
    if (kind === 'hero') return !rest.length;
    return kind === 'beast' && !!this.beast(this.host.roster().find(row => row.hero === hero), rest.join(':'));
  }

  async handle(input, player) {
    const row = player && this.host.rows.get(player);
    if (!row) return fail(R.sessionMessage, 401);
    try {
      if (input.do === 'entrar') return await this.enter(input, player);
      const staff = await this.staff(input.pass, player);
      if (input.do === 'foto' || input.do === 'quitar') {
        const key = typeof input.key === 'string' ? input.key.slice(0, 160) : '';
        if (!this.owns(row, key) && !(staff && this.known(key))) return fail(key.startsWith('castle:') ? 'La foto del castillo la pone el líder de su casa.' : 'Solo puedes cambiar la foto de tu héroe y de tus monturas.', 403);
        if (input.do === 'foto') await this.store(key, input.photo, player);
        else { this.sql.exec('DELETE FROM photos WHERE key = ?', key); this.bump(); }
        return { body: { gallery: this.view() } };
      }
      // El líder le pone nombre a su castillo extra. El staff puede quitarlo.
      if (input.do === 'nombre') {
        const castle = W.castleById(typeof input.castle === 'string' ? input.castle : ''), name = W.castleName(input.name);
        if (!castle?.extra) return fail('Ese castillo no cambia de nombre.');
        if (!W.marksCastle(row.hero, castle) && !staff) return fail('El nombre lo pone el líder de la casa.', 403);
        if (name) {
          const plain = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
          if (name.length < 3 || !/\p{L}{2}/u.test(name)) return fail('El nombre necesita al menos 3 letras.');
          if (W.castles.some(c => c.id !== castle.id && plain(c.name) === plain(name))) return fail('Ya hay un lugar con ese nombre.');
          this.sql.exec('INSERT OR REPLACE INTO castle_names (id, name, author, at) VALUES (?, ?, ?, ?)', castle.id, name, player, Date.now());
        } else this.sql.exec('DELETE FROM castle_names WHERE id = ?', castle.id);
        W.nameCastle(castle.id, name);
        this.bump();
        return { body: { gallery: this.view() } };
      }
      if (!staff) return fail('Escribe otra vez la contraseña del staff.', 403, { locked: true });
      if (input.do === 'zona') return { body: this.room() };
      if (input.do === 'crear') return await this.create(input, player);
      // Después del reinicio: Discord ya está limpio y se puede jugar.
      if (input.do === 'abrir') { this.host.openGame(); return { body: this.room() }; }
      if (input.do === 'titulo') {
        const id = typeof input.id === 'string' ? input.id : '', title = typeof input.title === 'string' ? input.title : '';
        if (!R.findHero(id)) return fail('Ese héroe ya no está.');
        if (title && !W.heroTitles.includes(title)) return fail('Elige un título de la lista.');
        if (this.sheets.has(id)) {
          const sheet = { ...this.sheets.get(id).sheet, title };
          this.sql.exec('UPDATE extra_heroes SET sheet = ? WHERE id = ?', JSON.stringify(sheet), id);
          this.put(id, sheet);
        } else {
          this.sql.exec('INSERT OR REPLACE INTO hero_titles (id, title, author, at) VALUES (?, ?, ?, ?)', id, title, player, Date.now());
          W.setTitles(this.titles());
        }
        this.bump();
        return { body: this.room() };
      }
      if (input.do === 'borrar') {
        if (!this.sheets.has(input.id)) return fail('Ese héroe ya no está.');
        if (this.host.roster().some(other => other.hero === input.id)) return fail('Ese héroe ya tiene jugador. No se puede borrar.');
        this.sql.exec('DELETE FROM extra_heroes WHERE id = ?', input.id);
        this.sql.exec('DELETE FROM photos WHERE key = ?', 'hero:' + input.id);
        this.sheets.delete(input.id);
        R.world.dropHero(input.id);
        this.bump();
        return { body: this.room() };
      }
      if (input.do === 'respondido') {
        const other = this.host.rows.get(input.player), rite = other?.game?.ritual;
        if (rite && rite.id === input.ritual && !rite.answered)
          this.host.save([{ ...other, revision: other.revision + 1, game: { ...other.game, ritual: { ...rite, answered: Date.now() } } }]);
        return { body: this.room() };
      }
      return fail('Petición no válida.');
    } catch (e) {
      if (e instanceof R.PlayerError) return fail(e.message);
      console.error('Galería', input?.do, e?.stack || e);
      return fail('Error del servidor. Inténtalo de nuevo en un momento.', 500);
    }
  }

  async create(input, player) {
    const editing = typeof input.id === 'string' ? input.id : null, limits = W.sheetRules.limits, sheet = { attrs: {} };
    if (editing && !this.sheets.has(editing)) return fail('Ese héroe ya no está.');
    if (!editing && this.sheets.size >= HEROES) return fail('Ya hay ' + HEROES + ' héroes creados aquí. Borra alguno que esté libre.');
    // Solo se guarda lo que pide la ficha.
    for (const key of ['house', 'cls', 'title', 'style', ...Object.keys(limits)]) sheet[key] = String(input.sheet?.[key] ?? '').slice(0, limits[key] || 40);
    sheet.age = Number(input.sheet?.age);
    for (const [key, value] of Object.entries(input.sheet?.attrs || {}).slice(0, 12)) sheet.attrs[String(key).slice(0, 20)] = Number(value);
    // El arma y el grifo salen del título con el que se creó. Cambiarlo después no da ni quita nada.
    const dowry = editing ? this.sheets.get(editing).sheet.dowry : W.heroTitles.includes(sheet.title) ? sheet.title : '';
    if (dowry) sheet.dowry = dowry;
    const hero = W.heroSheet(sheet);
    if (input.photo) readPhoto(input.photo);
    let id = editing;
    if (!id) {
      const plain = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
      if (W.heroes.some(other => plain(other.name) === plain(hero.name))) return fail('Ya hay un héroe con ese nombre.');
      id = hero.id;
      for (let n = 2; R.findHero(id); n++) id = hero.id + '-' + n;
    }
    // Cambiar de casa a un héroe con jugador movería sus castillos, tropas y alianzas.
    if (editing && this.sheets.get(editing).hero.house !== hero.house && this.host.roster().some(row => row.hero === editing)) return fail('Ese héroe ya tiene jugador: no se le puede cambiar la casa.');
    if (editing && this.sheets.get(editing).hero.house !== hero.house) R.world.dropHero(editing);
    this.sql.exec('INSERT INTO extra_heroes (id, sheet, author, at) VALUES (?, ?, ?, ?) ON CONFLICT(id) DO UPDATE SET sheet = excluded.sheet', id, JSON.stringify(sheet), player, Date.now());
    this.put(id, sheet);
    if (input.photo) await this.store('hero:' + id, input.photo, player);
    else this.bump();
    return { body: { id, ...this.room() } };
  }

  // Aviso en un canal de Discord del staff, si se puso el secreto AVISOS_WEBHOOK. Sin él, el jugador copia el texto.
  async announce(row) {
    const hook = String(this.host.env.AVISOS_WEBHOOK || '').trim(), rite = row?.game?.ritual, hero = R.findHero(row?.hero);
    if (!hook || !rite || !hero) return;
    const text = ['🕯️ **Ritual en Moraathis**', '**Héroe:** ' + hero.name + ' (Casa ' + hero.house + ')' + (row.discord ? ' · <@' + row.discord + '>' : ''),
      '**Quiere hablar con:** ' + rite.who, '**Le dice o le pregunta:** ' + rite.ask, 'Ofrenda cobrada. Respóndanle en Discord.'].join('\n');
    try {
      const res = await fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ content: text.slice(0, 1900), allowed_mentions: { parse: [] } }), signal: AbortSignal.timeout(8000) });
      if (!res.ok) console.warn('Aviso del ritual', res.status);
    } catch (e) { console.warn('Aviso del ritual', e?.message); }
  }
}
