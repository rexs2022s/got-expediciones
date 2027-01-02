// Duelos: salas con código, turnos con reloj, espectadores y narración.
// Las reglas están en rules.js. Aquí se guarda el estado, se lleva el tiempo y se le pide el texto a la IA.
import * as R from './rules.js';
import { CronistaError, askClaude, askGemma } from './cronista.js';

const W = R.world;
const SEC = 1000, MIN = 60 * SEC, DAY = 1440 * MIN;
const NARRATE = 30 * SEC;        // si el texto no llega en este tiempo, se usa el de reserva
const LOBBY = 20 * MIN;          // una sala vacía se cierra
const KEEP = 15 * MIN;           // el resultado sigue a la vista un rato
const CLOSED = 60 * SEC;         // lo que tiene para decidir quien acaba rodeado
const GONE = 12 * SEC;           // sin señales: se muestra como desconectado
const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
// Turnos que narra la IA cada día. La gratis se reparte con las crónicas; la práctica usa solo una parte.
const TURNS = { gemma: 420, claude: 1500 }, PRACTICE = .4;

const random = () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
const pick = list => list[Math.floor(random() * list.length)];

const TURN_RULES = `Eres el cronista de un duelo entre dos héroes en un mundo medieval de casas nobles, dragones y acero. Te llegan los hechos de un momento de la pelea, ya decididos. Tú los cuentas en español.

CÓMO NARRAS
- En tercera persona y en pasado, como una crónica. Detalles concretos que se puedan ver u oír: los pies, el aliento, el peso del arma, el polvo, la luz.
- Un solo párrafo de 2 a 4 frases, entre 35 y 75 palabras.
- Cuenta lo que pasó en el mismo orden, y que se entienda quién hizo qué y cómo le fue.
- Cada uno pelea con sus armas y a su manera, según su ficha.
- Continúa desde donde quedó la pelea, sin repetir frases ni imágenes anteriores.
- Nada cursi: sin discursos sobre el honor, el destino o la gloria.
- Si alguien distrae, provoca o seduce, puede decir una frase corta con raya (—). En lo demás no hay diálogo.

LO QUE NO PUEDES HACER
- Cambiar quién acierta, quién falla o cómo queda cada uno. No añadas golpes, heridas graves, caídas, muertes ni rendiciones que no estén en los hechos.
- Dar cifras, o hablar de turnos, dados, puntos, vida, habilidades, niveles o jugadores.
- La seducción es solo una mirada, una sonrisa o una frase que hace dudar al rival. Sin contacto, sin ropa y sin nada sexual.
- Meter a otras personas en la pelea.

FORMATO: solo el párrafo, sin título ni comentarios.`;

const TALE_RULES = `Eres el cronista de un juego de rol medieval. Recibes los hechos de un duelo entre dos héroes que ya terminó y escribes su crónica corta en español.

- Narrador omnisciente, en tercera persona y en pasado. Detalles concretos, que se puedan ver o tocar.
- Entre 130 y 200 palabras, en 2 o 3 párrafos: cómo empezó, el momento que cambió la pelea y cómo acabó.
- Trata igual a los dos héroes. Cada uno pelea con sus armas y a su manera.
- No cambies el resultado ni añadas muertes, heridas graves o personas que no estén en los hechos.
- Sin cifras, y sin hablar de turnos, dados, puntos, vida, habilidades o jugadores. Nada sexual.
- Nada cursi: sin discursos sobre el honor, el destino o la gloria, y sin moraleja.

FORMATO: en la primera línea, un título de 3 a 7 palabras, sin comillas ni punto. Después una línea en blanco y el texto.`;

function sheet(side) {
  if (side.npc) return `${side.name}: un rival de práctica sin nombre. Espada, escudo y armadura corriente.`;
  const hero = R.findHero(side.hero), sword = (hero.gear || []).slice(0, 3).map(([name, text]) => name + ', ' + text).join(' ');
  return `${hero.name}, de la Casa ${hero.house}. ${W.classText(hero)}. Armas: ${sword} Cómo pelea: ${(hero.fight || [])[0] || ''} Su movimiento propio, «${hero.skill?.[0] || ''}»: ${hero.skill?.[1] || ''}`;
}

const tidy = text => String(text || '').replace(/<think>[\s\S]*?<\/think>/g, '').replace(/\r/g, '').replace(/\*\*|__|`|^#+\s*/gm, '')
  .replace(/(^|\s)[-–](?=\p{L})/gu, '$1—').trim();
const lastStop = text => { const end = Math.max(...['.', '!', '?', '…', '—', '»'].map(mark => text.lastIndexOf(mark))); return end > 0 ? text.slice(0, end + 1) : ''; };
// Solo palabras que delatan el juego: «había dado», «con habilidad» o «le llegó el turno» son español normal.
const GAME = /\d|\b(?:el|los|un|unos|tir\p{L}*(?: \p{L}+)?) dados?\b|\b(?:este|pr[oó]ximo|siguiente|primer|segundo|tercer) turno\b|\bpuntos? de (?:vida|golpe|da[nñ]o)|\bporcentaje|\bjugador(?:es)?\b|\bhabilidad especial\b|\bestad[ií]sticas?\b/iu;

export function readTurn({ text, cut }) {
  let body = tidy(text).replace(/^["«“']+|["»”']+$/g, '').replace(/\n+/g, ' ').replace(/\s{2,}/g, ' ');
  if (cut) body = lastStop(body);
  if (body.length < 60) throw new CronistaError('El turno salió demasiado corto.', 'texto');
  if (GAME.test(body)) throw new CronistaError('El turno hablaba de cosas del juego.', 'texto');
  if (body.length > 900) body = lastStop(body.slice(0, 900)) || body.slice(0, 900);
  return body;
}

export function readDuelTale({ text, cut }) {
  const lines = tidy(text).split('\n').map(line => line.trim()).filter(Boolean);
  let title = (lines[0] || '').replace(/^t[ií]tulo\s*:\s*/i, '').replace(/^["«“']+|["»”'.]+$/g, '').trim();
  let rest = lines.slice(1);
  if (title.length > 80 || !rest.length) { rest = lines; title = ''; }
  let body = rest.join('\n');
  if (cut) body = lastStop(body);
  if (body.length < 350) throw new CronistaError('El resumen salió demasiado corto.', 'texto');
  if (GAME.test(body)) throw new CronistaError('El resumen hablaba de cosas del juego.', 'texto');
  return { title, body: body.slice(0, 2600) };
}

export class Duels {
  constructor(host) {
    this.host = host;
    this.sql = host.sql;
    this.live = new Map();
    this.seen = new Map();      // duelo -> quien mira -> última vez
    this.sql.exec('CREATE TABLE IF NOT EXISTS duels (id TEXT PRIMARY KEY, state TEXT NOT NULL)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS duel_tales (id TEXT PRIMARY KEY, at INTEGER NOT NULL, state TEXT NOT NULL)');
    for (const { id, state } of this.sql.exec('SELECT id, state FROM duels')) this.live.set(id, JSON.parse(state));
  }

  save(room) {
    room.rev++;
    this.live.set(room.id, room);
    this.sql.exec('INSERT OR REPLACE INTO duels (id, state) VALUES (?, ?)', room.id, JSON.stringify(room));
  }
  drop(room) {
    this.live.delete(room.id); this.seen.delete(room.id);
    this.sql.exec('DELETE FROM duels WHERE id = ?', room.id);
  }

  // ---------- Peticiones ----------
  handle(input, player, viewer) {
    const now = this.host.now(), fail = (error, status = 400) => ({ status, body: { error } });
    for (const room of [...this.live.values()]) this.tick(room, now);
    const row = player && this.host.rows.get(player), op = input.op;
    const mine = player ? [...this.live.values()].find(room => room.players.includes(player) && room.phase !== 'fin') : null;
    if (op === 'lista') return { body: { now, mine: mine?.id || null, duels: [...this.live.values()].filter(room => ['lobby', 'guerra'].includes(room.kind) && ['narra', 'elige', 'rodeado'].includes(room.phase)).map(room => ({
      id: room.id, mode: room.mode, turn: room.duel.turn, watching: this.watching(room, now), sides: room.duel.sides.map(s => ({ hero: s.hero, hp: s.hp })) })), beasts: this.host.beasts.list(now), mineBeasts: this.host.beasts.mineOf(player)?.id || null } };
    if (op === 'mio') return { body: { now, mine: mine?.id || null, mineBeasts: this.host.beasts.mineOf(player)?.id || null } };
    if (op === 'cronicas') return { body: { now, tales: [...this.sql.exec('SELECT state FROM duel_tales ORDER BY at DESC LIMIT 60')].map(({ state }) => { const { log, intro, ...tale } = JSON.parse(state); return tale; }) } };
    if (op === 'cronica') {
      const found = typeof input.id === 'string' && [...this.sql.exec('SELECT state FROM duel_tales WHERE id = ?', input.id)][0];
      return found ? { body: { now, tale: JSON.parse(found.state) } } : fail('Esa crónica ya no existe.', 404);
    }
    if (op === 'ver') {
      const room = typeof input.id === 'string' && this.live.get(input.id);
      if (!room) return fail('Ese duelo ya terminó.', 404);
      const index = room.players.indexOf(player);
      if (index < 0 && (room.kind === 'npc' || room.phase === 'espera')) return fail('No puedes ver ese duelo.', 403);
      this.mark(room, index < 0 ? viewer : player, now);
      return { body: input.rev === room.rev ? { now, same: true, ...this.pulse(room, now) } : { now, duel: this.view(room, index, now) } };
    }
    if (!row?.hero) return fail(player ? 'Elige primero a tu héroe.' : R.sessionMessage, player ? 400 : 401);
    const show = room => { this.mark(room, player, now); return { body: { now, duel: this.view(room, room.players.indexOf(player), now) } }; };
    if (op === 'crear' || op === 'npc') {
      if (mine) return fail('Ya tienes un duelo en marcha.', 409);
      if (op === 'npc') {
        const level = input.level;
        if (!Number.isInteger(level) || level < 1 || level > W.duelNpcs.length) return fail('Elige el nivel del rival.');
        const room = this.room('npc', 'parejo', [player, null], now);
        this.start(room, [W.duelist(row.hero, null, 'parejo'), W.duelNpc(level)], now);
        return show(room);
      }
      if (typeof input.mode !== 'string' || !Object.hasOwn(W.duelModes, input.mode)) return fail('Elige el modo del duelo.');
      const room = this.room('lobby', input.mode, [player, null], now);
      room.host = row.hero;
      do room.code = Array.from({ length: 5 }, () => pick(LETTERS)).join(''); while ([...this.live.values()].some(r => r.code === room.code));
      this.save(room);
      return show(room);
    }
    if (op === 'entrar') {
      const code = String(input.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
      const room = [...this.live.values()].find(r => r.code && r.code === code && r.phase === 'espera');
      if (!room) return fail('No hay ninguna sala abierta con ese código.', 404);
      if (room.players[0] === player) return show(room);
      if (mine) return fail('Ya tienes un duelo en marcha.', 409);
      const other = this.host.rows.get(room.players[0]);
      if (!other?.hero) { this.drop(room); return fail('Quien creó la sala ya no tiene héroe.', 404); }
      room.players[1] = player; room.code = null;
      this.start(room, [W.duelist(other.hero, other.game, room.mode), W.duelist(row.hero, row.game, room.mode)], now);
      return show(room);
    }
    const room = typeof input.id === 'string' && this.live.get(input.id), index = room ? room.players.indexOf(player) : -1;
    if (!room || index < 0) return fail('Ese duelo ya terminó.', 404);
    if (op === 'cancelar') {
      if (room.phase !== 'espera' || room.war) return fail('El duelo ya empezó.', 409);
      this.drop(room);
      return { body: { now, gone: true } };
    }
    if (op === 'rendir') {
      if (!['narra', 'elige'].includes(room.phase)) return fail('El duelo ya terminó.', 409);
      room.duel.over = { winner: 1 - index, why: 'rinde' };
      this.finish(room, now);
      return show(room);
    }
    if (op === 'elegir') {
      if (room.phase !== 'elige' || input.turn !== room.duel.turn) return fail('Ese turno ya pasó.', 409);
      const me = room.duel.sides[index];
      if (me.pick) return fail('Ya elegiste en este turno.', 409);
      const block = W.duelBlock(room.duel, index, input.move);
      if (block) return fail(block);
      me.pick = input.move; me.missed = 0;
      if (room.duel.sides.every((s, i) => s.pick || s.npc || room.auto?.[i])) this.resolve(room, now); else this.save(room);
      return show(room);
    }
    // Traición en un duelo por un huevo: llamar a los soldados. El primero que lo hace lleva ventaja.
    if (op === 'llamar') {
      const why = this.callBlock(room, index);
      if (why) return fail(why, 409);
      room.calls = [...(room.calls || []), { by: index, turn: room.duel.turn, due: room.calls?.length ? null : room.duel.turn + W.eventRules.calls }];
      this.save(room);
      return show(room);
    }
    if (op === 'rodeado') {
      if (room.phase !== 'rodeado' || index === room.trap.by) return fail('Eso ya pasó.', 409);
      if (!['rendirse', 'pelear'].includes(input.how)) return fail('Elige si te rindes o peleas.');
      this.betray(room, input.how === 'pelear' ? 'rodeado' : 'rendido', now);
      return show(room);
    }
    return fail('No entiendo esa petición.');
  }

  // ---------- Traición ----------
  callBlock(room, index) {
    if (!room.war?.egg || index < 0) return 'Aquí no puedes llamar a nadie.';
    if (!['narra', 'elige'].includes(room.phase) || room.duel.over) return 'Ya no da tiempo.';
    if (room.calls?.some(c => c.by === index)) return 'Ya los llamaste.';
    return this.host.hunts.armed(room, index) ? '' : 'No trajiste soldados.';
  }
  // Llegan los soldados del primero que llamó. Si el otro también llamó, casi siempre llega tarde.
  arrive(room, now) {
    const [first, second] = room.calls || [];
    if (!first || room.duel.turn < first.due) return false;
    room.trap = { by: first.by, late: !!second };
    if (second && random() >= W.eventRules.first) { this.betray(room, 'juntos', now); return true; }
    room.phase = 'rodeado'; room.since = now; room.deadline = now + CLOSED;
    for (const side of room.duel.sides) side.pick = null;
    this.save(room);
    return true;
  }
  betray(room, how, now) {
    room.egg = { how, side: room.trap.by };
    for (const side of room.duel.sides) side.pick = null;
    room.duel.over = { winner: null, why: 'traicion' };
    this.finish(room, now);
  }

  room(kind, mode, players, now) {
    return { id: crypto.randomUUID(), kind, mode, players, code: null, phase: 'espera', made: now, since: now, deadline: null, duel: null, intro: null, closing: null, rev: 0 };
  }
  start(room, sides, now) {
    room.duel = W.newDuel({ mode: room.mode, sides, place: room.war?.place || pick(W.duelPlaces) });
    room.intro = { text: null, author: '' };
    room.phase = 'narra'; room.since = now;
    for (const player of room.players) if (player) this.mark(room, player, now);
    this.save(room);
    this.tell(room, null);
  }

  // ---------- Duelos de una batalla ----------
  // La guerra guarda el reto y el plazo. Aquí está la sala, y el resultado vuelve a la guerra.
  warRoom(duel) { return [...this.live.values()].find(room => room.war?.duel === duel); }
  warOpen(link, players, now) {
    const room = this.room('guerra', 'cancion', players, now);
    Object.assign(room, { war: link, auto: [false, false], here: [false, false] });
    return room;
  }
  warSides(room) { return room.players.map(id => { const row = this.host.rows.get(id); return W.duelist(row.hero, row.game, room.mode); }); }
  warEnter(link, players, ai, player, now) {
    for (const room of [...this.live.values()]) this.tick(room, now);
    R.ensurePlayer(![...this.live.values()].some(r => r.players.includes(player) && r.phase !== 'fin' && r.war?.duel !== link.duel), 'Tienes otro duelo abierto. Termínalo o cierra la sala antes de entrar.');
    const room = this.warRoom(link.duel) || this.warOpen(link, players, now), me = players.indexOf(player);
    room.here[me] = true; room.auto[me] = false;
    if (room.duel) room.duel.sides[me].missed = 0;
    players.forEach((id, i) => { if (ai[i] && !room.here[i]) room.auto[i] = true; });
    this.mark(room, player, now);
    if (room.phase === 'espera' && room.here.every((here, i) => here || room.auto[i])) this.start(room, this.warSides(room), now); else this.save(room);
    return room.id;
  }
  // Se acabó el plazo o la batalla y no hay nadie jugando: los dos pelean solos hasta el final.
  warAlone(link, players, now) {
    const room = this.warRoom(link.duel) || this.warOpen(link, players, now);
    if (!room.duel) { room.duel = W.newDuel({ mode: room.mode, sides: this.warSides(room), place: link.place }); room.intro = { text: null, author: '' }; }
    this.alone(room, now);
  }
  alone(room, now) {
    if (room.phase === 'rodeado') return this.betray(room, 'rendido', now);
    if (room.calls?.length) { room.calls[0].due = 0; this.arrive(room, now); return; }
    this.byHand(room, now);
  }
  byHand(room, now) { W.duelAlone(room.duel, random); this.finish(room, now); }
  playing(room, now) { const seen = this.seen.get(room.id); return room.players.some((p, i) => room.here[i] && now - (seen?.get(p) || 0) < MIN); }

  // ---------- Tiempo ----------
  tick(room, now) {
    const quiet = Math.max(...room.players.filter(Boolean).map(p => now - (this.seen.get(room.id)?.get(p) || room.since)));
    // El de una guerra no caduca: la guerra guarda el plazo. Su sala se cierra cuando ya se llevó el resultado.
    if (room.phase === 'espera') { if (room.war ? now - room.made > 4 * DAY : now - room.made > LOBBY || quiet > 5 * MIN) this.drop(room); return; }
    if (room.phase === 'fin') { if (now - room.since > (room.war && !room.war.done ? DAY : KEEP)) this.drop(room); return; }
    if (room.phase === 'narra' && now - room.since > NARRATE) return this.told(room, null);
    if (room.phase === 'rodeado') { if (now >= room.deadline + 1500) this.betray(room, 'rendido', now); return; }
    if (room.phase !== 'elige' || now < room.deadline + 1500) return;
    if (room.war) {
      // En una batalla nadie abandona: si no eliges, la IA pelea por ti. Si no queda nadie mirando, acaban solos.
      room.duel.sides.forEach((side, i) => { if (!side.pick && !room.auto[i]) side.missed++; });
      if (room.duel.sides.every((side, i) => room.auto[i] || side.missed >= 2)) return this.alone(room, now);
      room.duel.sides.forEach((side, i) => { side.pick ||= W.npcPick(room.duel, i, random); });
      return this.resolve(room, now);
    }
    // Se acabó el tiempo: quien no eligió, se defiende solo.
    room.duel.sides.forEach((side, i) => { if (!side.npc && !side.pick) { side.pick = 'defender'; side.missed++; } });
    const out = room.duel.sides.map(side => !side.npc && side.missed >= W.duelRules.misses);
    if (out[0] && (out[1] || room.kind === 'npc')) { this.drop(room); return; }
    if (out[1] && room.kind === 'npc') { this.drop(room); return; }
    if (out[0] || out[1]) { room.duel.sides.forEach(side => { side.pick = null; }); room.duel.over = { winner: out[0] ? 1 : 0, why: 'ausente' }; return this.finish(room, now); }
    this.resolve(room, now);
  }

  resolve(room, now) {
    const duel = room.duel;
    duel.sides.forEach((side, i) => { if (side.npc || (room.auto?.[i] && !side.pick)) side.pick = W.npcPick(duel, i, random); });
    const entry = W.duelTurn(duel, random);
    room.phase = 'narra'; room.since = now; room.deadline = null;
    this.save(room);
    this.tell(room, entry.n);
  }

  // ---------- Narración ----------
  tell(room, n) { this.host.ctx.waitUntil(this.narrate(room.id, n).catch(e => console.error('Duelo', e?.stack || e))); }

  budget(room) {
    const { env } = this.host, engine = env.ANTHROPIC_API_KEY ? 'claude' : env.AI ? 'gemma' : '';
    if (!engine) return false;
    const day = new Date().toISOString().slice(0, 10), limit = Number(env.DUEL_LIMIT) || TURNS[engine];
    if (this.dry === day) return false;
    const key = 'duelos:' + day, all = Number(this.host.note(key) || 0), own = Number(this.host.note(key + ':npc') || 0);
    if (all >= limit || (room.kind === 'npc' && own >= limit * PRACTICE)) return false;
    if (!all) this.sql.exec("DELETE FROM chronicle_notes WHERE key LIKE 'duelos:%' AND key NOT LIKE ?", key + '%');
    this.host.setNote(key, all + 1);
    if (room.kind === 'npc') this.host.setNote(key + ':npc', own + 1);
    return true;
  }

  async ask(prompt, read, { wait, tokens, heat, tries = 2 }) {
    const { env } = this.host, engines = [env.ANTHROPIC_API_KEY && askClaude, env.AI && askGemma].filter(Boolean), end = Date.now() + wait;
    for (const ask of engines) for (let go = 0; go < tries; go++) {
      const left = end - Date.now();
      if (left < 3000) return null;
      try {
        const answer = await ask(env, prompt, { wait: left, tokens, heat });
        return { value: read(answer), author: answer.author };
      } catch (e) {
        console.warn('Duelo', e?.message || e);
        if (e?.kind === 'cupo') this.dry = new Date().toISOString().slice(0, 10);
        if (e?.kind !== 'texto') break;
      }
    }
    return null;
  }

  async narrate(id, n) {
    const room = this.live.get(id);
    if (!room) return;
    const { duel } = room, entry = n === null ? null : duel.log.find(e => e.n === n);
    let done = null;
    try { done = await this.write(room, entry, n); } catch (e) { console.error('Duelo', e?.stack || e); }
    // El duelo pudo avanzar o acabar mientras la IA escribía.
    const fresh = this.live.get(id);
    if (!fresh) return;
    const target = n === null ? fresh.intro : fresh.duel.log.find(e => e.n === n);
    if (!target || target.text) return;
    this.told(fresh, done, target);
  }

  // Le pide a la IA el texto de un momento. Devuelve null si toca usar el de reserva.
  async write(room, entry, n) {
    const { duel } = room;
    if (!this.budget(room)) return null;
    const before = n === null ? '' : duel.log.filter(e => e.n < n && e.text).slice(-2).map(e => e.text).join('\n') || room.intro.text || '';
    const user = ['LOS DOS HÉROES\n' + duel.sides.map(s => '- ' + sheet(s)).join('\n'), 'LUGAR: ' + duel.place + '.',
      before && 'ASÍ VA LA PELEA HASTA AHORA\n' + before,
      n === null ? 'HECHOS\nLos dos llegan al lugar y se ponen frente a frente. Todavía nadie ataca.\n\nCuenta ese momento: cómo llega cada uno y cómo se miran antes de empezar.' : 'HECHOS DE ESTE MOMENTO\n' + W.duelFacts(duel, entry) + '\n\nCuenta solo este momento.'].filter(Boolean).join('\n\n');
    return this.ask({ system: TURN_RULES, user }, readTurn, { wait: 22_000, tokens: 260, heat: .85 });
  }

  // Guarda el texto (o el de reserva) y abre el turno siguiente.
  told(room, done, target = room.duel.log.at(-1) || room.intro) {
    const now = this.host.now();
    if (room.intro && !room.intro.text && target !== room.intro) Object.assign(room.intro, { text: W.duelText(room.duel, { n: 0 }), author: '' });
    if (!target.text) Object.assign(target, done ? { text: done.value, author: done.author } : { text: W.duelText(room.duel, target === room.intro ? { n: 0 } : target), author: '' });
    if (room.phase !== 'narra') { this.save(room); if (room.phase === 'fin') this.keep(room); return; }
    if (room.duel.over) return this.finish(room, now);
    if (this.arrive(room, now)) return;
    room.phase = 'elige'; room.deadline = now + W.duelRules.choose * SEC;
    this.save(room);
  }

  finish(room, now) {
    const { duel } = room;
    for (const entry of duel.log) if (!entry.text) Object.assign(entry, { text: W.duelText(duel, entry), author: '' });
    if (!room.intro.text) Object.assign(room.intro, { text: W.duelText(duel, { n: 0 }), author: '' });
    room.phase = 'fin'; room.since = now; room.ended = now; room.deadline = null;
    if (['rinde', 'ausente'].includes(duel.over.why)) room.closing = W.duelEnd(duel).replace(/^./, c => c.toUpperCase());
    if (room.war?.egg) {
      let text = '';
      try { text = this.host.hunts.duelDone(room); } catch (e) { console.error('Duelo por el huevo', e?.stack || e); }
      if (text) { room.closing = [room.closing, text].filter(Boolean).join(' '); if (room.egg) duel.over.text = text; }
    } else if (room.war && duel.over.winner !== null) { const { name } = duel.sides[1 - duel.over.winner]; room.closing = (room.closing ? room.closing + ' ' : '') + name + ' queda inconsciente y ' + duel.sides[duel.over.winner].name + ' se ' + R.world.loLa(duel.sides[1 - duel.over.winner].hero) + ' lleva como rehén.'; }
    // Solo los duelos entre héroes llegan a las crónicas, y con al menos un turno peleado.
    if (room.kind !== 'npc' && duel.log.length) {
      room.tale = { title: '', body: W.duelSummary(duel), author: '', writing: true };
      this.keep(room);
      this.host.ctx.waitUntil(this.sumUp(room.id).catch(e => console.error('Crónica de duelo', e?.stack || e)));
    }
    this.save(room);
    if (room.war && !room.war.egg) this.host.wars.duelDone(room);
  }

  keep(room) {
    if (!room.tale) return;
    const { duel } = room;
    this.sql.exec('INSERT OR REPLACE INTO duel_tales (id, at, state) VALUES (?, ?, ?)', room.id, room.ended, JSON.stringify({ id: room.id, at: room.ended, mode: room.mode, place: duel.place, turns: duel.log.length,
      sides: duel.sides.map(s => ({ hero: s.hero, name: s.name, house: s.house, hp: s.hp, level: s.level })), over: duel.over, closing: room.closing, tale: room.tale, intro: room.intro, log: duel.log.map(e => ({ n: e.n, text: e.text, hp: e.sides.map(s => s.hp) })) }));
    this.sql.exec('DELETE FROM duel_tales WHERE id NOT IN (SELECT id FROM duel_tales ORDER BY at DESC LIMIT 200)');
  }

  async sumUp(id) {
    const room = this.live.get(id);
    let done = null;
    if (room && this.budget(room)) {
      const { duel } = room, facts = duel.log.map(e => e.beats.map(b => W.duelSentence(duel, e, b)).join(' ')).join('\n');
      const user = ['LOS DOS HÉROES\n' + duel.sides.map(s => '- ' + sheet(s)).join('\n'), 'LUGAR: ' + duel.place + '.', 'LO QUE PASÓ, EN ORDEN\n' + facts, 'CÓMO ACABÓ: ' + W.duelEnd(duel), 'Escribe la crónica de este duelo.'].join('\n\n');
      done = await this.ask({ system: TALE_RULES, user }, readDuelTale, { wait: 60_000, tokens: 700, heat: .85 });
    }
    const found = [...this.sql.exec('SELECT state FROM duel_tales WHERE id = ?', id)][0];
    if (!found) return;
    const state = JSON.parse(found.state);
    state.tale = done ? { ...done.value, author: done.author } : { ...state.tale, writing: false };
    this.sql.exec('UPDATE duel_tales SET state = ? WHERE id = ?', JSON.stringify(state), id);
    const fresh = this.live.get(id);
    if (fresh) { fresh.tale = state.tale; this.save(fresh); }
  }

  // ---------- Lo que ve cada uno ----------
  mark(room, who, now) {
    if (!this.seen.has(room.id)) this.seen.set(room.id, new Map());
    if (who) this.seen.get(room.id).set(who, now);
  }
  watching(room, now) { return [...(this.seen.get(room.id) || [])].filter(([who, at]) => !room.players.includes(who) && now - at < GONE).length; }
  pulse(room, now) {
    const seen = this.seen.get(room.id);
    return { left: ['elige', 'rodeado'].includes(room.phase) ? Math.max(0, room.deadline - now) : null, watching: this.watching(room, now), gone: room.players.map(p => !!p && now - (seen?.get(p) || room.since) > GONE) };
  }
  view(room, index, now) {
    const base = { id: room.id, rev: room.rev, kind: room.kind, mode: room.mode, phase: room.phase, you: index, ...this.pulse(room, now), ...(room.war ? { war: { id: room.war.war, castle: room.war.castle, until: room.war.until }, ...(room.war.egg ? { egg: { calls: (room.calls || []).map(c => c.by), due: room.calls?.length ? Math.max(1, room.calls[0].due - room.duel.turn) : null, trap: room.trap || null, how: room.egg?.how || null, ...(index >= 0 ? { block: room.duel ? this.callBlock(room, index) : 'Espera a que empiece.' } : {}) } } : {}), auto: room.auto, heroes: room.players.map(p => this.host.rows.get(p)?.hero) } : {}) };
    if (room.phase === 'espera') return { ...base, code: room.code, host: room.host };
    const { duel } = room, me = index >= 0 ? duel.sides[index] : null;
    return { ...base, place: duel.place, turn: duel.turn, over: duel.over, closing: room.closing, tale: room.tale || null, intro: room.intro,
      // La elección del rival nunca sale del servidor: solo si ya eligió.
      sides: duel.sides.map(s => ({ hero: s.hero, npc: s.npc || null, name: s.name, house: s.house, hp: s.hp, level: s.level, weapon: s.weapon, armor: s.armor, fx: s.fx, wait: s.wait, ready: !!s.pick, missed: s.missed })),
      log: duel.log.map(({ beats, ...entry }) => entry),
      ...(me ? { pick: me.pick, blocks: Object.fromEntries(Object.keys(W.duelMoves).map(move => [move, W.duelBlock(duel, index, move)]).filter(([, why]) => why)) } : {}) };
  }
}
