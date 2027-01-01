// Pelea de bestias, en la guerra y en el menú de duelos: salas en vivo con varias monturas por bando, turnos con reloj y narración.
// Las reglas están en rules.js y la guerra guarda el reto. Aquí se lleva el tiempo, se esconden las jugadas y se pide el texto a la IA.
import * as R from './rules.js';
import { readTurn, readDuelTale } from './duelos.js';

const W = R.world;
const SEC = 1000, MIN = 60 * SEC, DAY = 1440 * MIN;
const NARRATE = 30 * SEC;        // si el texto no llega en este tiempo, se usa el de reserva
const PATIENCE = 10 * MIN;       // después de esto se puede empezar sin el otro bando
const LOBBY = 20 * MIN;          // una sala de duelo vacía se cierra
const GONE = 12 * SEC;
const LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const random = () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;

const TURN_RULES = `Eres el cronista de una pelea entre bestias de guerra, cada una con su jinete, en un mundo medieval de dragones y castillos. Te llegan los hechos de un momento, ya decididos. Tú los cuentas en español.

CÓMO NARRAS
- En tercera persona y en pasado. Detalles que se puedan ver u oír: las alas, el peso, el aliento, el polvo, las riendas.
- Un solo párrafo de 2 a 5 frases, entre 40 y 95 palabras.
- Cuenta lo que pasó en el mismo orden, y que se entienda qué hizo cada bestia y cómo le fue.
- Nombra a las bestias por su nombre. El jinete solo guía: no pelea ni recibe golpes.
- Continúa desde donde quedó la pelea, sin repetir frases anteriores. Nada cursi y sin diálogo.

LO QUE NO PUEDES HACER
- Cambiar quién acierta, quién falla o cómo queda cada una. No añadas golpes, caídas ni bestias que no estén en los hechos.
- Matar a nadie: la que cae queda herida y su jinete la saca de allí. Sin detalles sangrientos.
- Dar cifras, o hablar de turnos, dados, puntos, vida, habilidades, niveles o jugadores.

FORMATO: solo el párrafo, sin título ni comentarios.`;

const TALE_RULES = `Eres el cronista de un juego de rol medieval. Recibes los hechos de una pelea entre bestias de guerra que ya terminó y escribes su crónica corta en español.

- Narrador omnisciente, en tercera persona y en pasado. Detalles concretos, que se puedan ver o tocar.
- Entre 130 y 200 palabras, en 2 o 3 párrafos: cómo empezó, el momento que cambió la pelea y cómo acabó.
- No cambies el resultado ni añadas muertes, bestias o personas que no estén en los hechos. La que cae queda herida, no muere. Sin detalles sangrientos.
- Sin cifras, y sin hablar de turnos, dados, puntos, vida, habilidades o jugadores.
- Nada cursi: sin discursos sobre el honor, el destino o la gloria, y sin moraleja.

FORMATO: en la primera línea, un título de 3 a 7 palabras, sin comillas ni punto. Después una línea en blanco y el texto.`;

const crew = d => ['a', 'd'].map(side => (d.duel ? (side === 'a' ? 'UNA' : 'LA OTRA') : side === 'a' ? 'ATACAN' : 'DEFIENDEN') + '\n' + d.fighters.filter(f => f.side === side).map(f => '- ' + f.name + ', ' + f.species.toLowerCase() + (f.fly ? ', vuela' : '') + '. La monta ' + f.rider + (f.house ? ', de la Casa ' + f.house : ', un jinete de práctica') + '. Su poder: ' + W.beastPower(f).hint).join('\n')).join('\n\n');

export class Beasts {
  constructor(host) {
    this.host = host;
    this.sql = host.sql;
    this.live = new Map();
    this.seen = new Map();
    this.sql.exec('CREATE TABLE IF NOT EXISTS beast_rooms (id TEXT PRIMARY KEY, state TEXT NOT NULL)');
    for (const { id, state } of this.sql.exec('SELECT id, state FROM beast_rooms')) this.live.set(id, JSON.parse(state));
  }
  save(room) { room.rev++; this.live.set(room.id, room); this.sql.exec('INSERT OR REPLACE INTO beast_rooms (id, state) VALUES (?, ?)', room.id, JSON.stringify(room)); }
  drop(room) { this.live.delete(room.id); this.seen.delete(room.id); this.sql.exec('DELETE FROM beast_rooms WHERE id = ?', room.id); }
  hero(player) { return this.host.rows.get(player)?.hero || null; }
  mark(room, who, now) { if (!this.seen.has(room.id)) this.seen.set(room.id, new Map()); if (who) this.seen.get(room.id).set(who, now); }
  // Quien tiene una bestia en la pelea, por su héroe.
  // En un duelo, los dos puestos son fijos.
  spot(room, player) { if (room.players) return room.players.indexOf(player); const hero = this.hero(player); return hero ? room.fight.fighters.findIndex(f => f.hero === hero) : -1; }

  // ---------- Desde la guerra ----------
  open(link, fight, now) {
    const room = { id: link.fight, war: link.war, castle: link.castle, fight, here: {}, phase: 'espera', made: now, since: now, deadline: null, intro: { text: null, author: '' }, closing: null, tale: null, done: false, rev: 0 };
    for (const f of fight.fighters) f.auto = true;   // hasta que entre su jinete
    this.save(room);
    return room;
  }
  enter(link, build, player, now) {
    let room = this.live.get(link.fight);
    if (!room) room = this.open(link, build(), now);
    const i = this.spot(room, player);
    R.ensurePlayer(i >= 0, 'No tienes una bestia en esa pelea.');
    room.here[room.fight.fighters[i].hero] = true;
    Object.assign(room.fight.fighters[i], { auto: false, missed: 0 });
    this.mark(room, player, now);
    if (room.phase === 'espera' && room.fight.fighters.every(f => room.here[f.hero] || link.ai.includes(f.hero))) this.start(room, now); else this.save(room);
    return room.id;
  }
  start(room, now) { room.phase = 'narra'; room.since = now; this.save(room); this.tell(room, null); }
  // Acabó el plazo y no queda nadie: pelean solas hasta el final.
  alone(link, build, now) {
    const room = this.live.get(link.fight) || this.open(link, build(), now);
    if (room.phase === 'fin') return room;
    this.finishAlone(room, now);
    return room;
  }
  finishAlone(room, now) { W.beastAlone(room.fight, random); this.finish(room, now); }
  playing(room, now) { const seen = this.seen.get(room.id); return room.phase !== 'espera' && [...(seen || [])].some(([who, at]) => now - at < MIN && this.spot(room, who) >= 0); }

  // ---------- Duelo de bestias ----------
  mineOf(player) { return player ? [...this.live.values()].find(room => room.players?.includes(player) && room.phase !== 'fin') || null : null; }
  duel(kind, mode, player, first, now) {
    const room = { id: crypto.randomUUID(), kind, mode, players: [player, null], code: null, war: null, castle: null, fight: { ...W.newBeastFight({ fighters: [first], place: W.beastDuelPlaces[Math.floor(random() * W.beastDuelPlaces.length)] }), duel: true }, here: {}, phase: 'espera', made: now, since: now, deadline: null, intro: { text: null, author: '' }, closing: null, tale: null, done: true, rev: 0 };
    room.here[first.hero] = true;
    return room;
  }
  setup(input, player, now, fail) {
    const row = player && this.host.rows.get(player), mine = this.mineOf(player), show = room => { this.mark(room, player, now); return { body: { now, fight: this.view(room, room.players.indexOf(player), now) } }; };
    if (!row?.hero) return fail(player ? 'Elige primero a tu héroe.' : R.sessionMessage, player ? 400 : 401);
    if (input.op === 'cancelar') {
      if (!mine || mine.phase !== 'espera') return fail('El duelo ya empezó.', 409);
      this.drop(mine);
      return { body: { now, gone: true } };
    }
    if (input.op === 'unirse') {
      const code = String(input.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8), room = [...this.live.values()].find(r => r.code && r.code === code && r.phase === 'espera');
      if (!room) return fail('No hay ninguna sala abierta con ese código.', 404);
      if (room.players[0] === player) return show(room);
      if (mine) return fail('Ya tienes un duelo de bestias en marcha.', 409);
      // Primero se mira el modo de la sala; con una bestia elegida, entra.
      if (input.pick === undefined) return { body: { now, found: { code, mode: room.mode, rider: room.fight.fighters[0].rider, beast: room.fight.fighters[0].species } } };
      const foe = W.beastDuelist(row, room.mode, input.pick, 'd');
      if (!foe) return fail('Elige con qué bestia peleas.');
      if (this.host.rows.get(room.players[0])?.hero !== room.fight.fighters[0].hero || foe.hero === room.fight.fighters[0].hero) { this.drop(room); return fail('Esa sala ya no sirve.', 404); }
      room.players[1] = player; room.code = null; room.fight.fighters.push(foe); room.here[foe.hero] = true;
      this.mark(room, room.players[0], now); this.mark(room, player, now);
      this.start(room, now);
      return show(room);
    }
    if (mine) return fail('Ya tienes un duelo de bestias en marcha.', 409);
    if (input.op === 'npc') {
      const { level } = input, me = W.beastDuelist(row, 'parejo', input.pick, 'a');
      if (!Number.isInteger(level) || level < 1 || level > W.beastNpcs.length) return fail('Elige el nivel del rival.');
      if (!me) return fail('Elige con qué bestia peleas.');
      const room = this.duel('npc', 'parejo', player, me, now);
      room.fight.fighters.push(W.beastNpc(level, W.beastDuelKinds[Math.floor(random() * W.beastDuelKinds.length)]));
      this.mark(room, player, now);
      this.start(room, now);
      return show(room);
    }
    if (typeof input.mode !== 'string' || !Object.hasOwn(W.duelModes, input.mode)) return fail('Elige el modo del duelo.');
    const me = W.beastDuelist(row, input.mode, input.pick, 'a');
    if (!me) return fail('Elige con qué bestia peleas.');
    const room = this.duel('lobby', input.mode, player, me, now);
    do room.code = Array.from({ length: 5 }, () => LETTERS[Math.floor(random() * LETTERS.length)]).join(''); while ([...this.live.values(), ...this.host.duels.live.values()].some(r => r.code === room.code));
    this.save(room);
    return show(room);
  }

  // ---------- Peticiones ----------
  list(now) {
    return [...this.live.values()].filter(room => room.kind !== 'npc' && ['narra', 'elige'].includes(room.phase)).map(room => ({ id: room.id, kind: 'bestias', mode: room.mode || null, turn: room.fight.turn, watching: this.watching(room, now), place: room.fight.place,
      fighters: room.fight.fighters.map(f => ({ name: f.name, species: f.species, hero: f.hero, side: f.side, hp: Math.ceil(f.hp), out: f.out })) }));
  }
  handle(input, player, viewer) {
    const now = this.host.now(), fail = (error, status = 400) => ({ status, body: { error } });
    for (const room of [...this.live.values()]) this.tick(room, now);
    if (input.op === 'mio') return { body: { now, mine: this.mineOf(player)?.id || null } };
    if (['crear', 'npc', 'unirse', 'cancelar'].includes(input.op)) return this.setup(input, player, now, fail);
    const room = typeof input.id === 'string' && this.live.get(input.id);
    if (!room) return fail('Esa pelea ya terminó.', 404);
    const index = player ? this.spot(room, player) : -1, show = () => { this.mark(room, index < 0 ? viewer : player, now); return { body: { now, fight: this.view(room, index, now) } }; };
    if (input.op === 'ver') {
      if (index < 0 && (room.phase === 'espera' || room.kind === 'npc')) return fail('La pelea todavía no empieza.', 403);
      this.mark(room, index < 0 ? viewer : player, now);
      return { body: input.rev === room.rev ? { now, same: true, ...this.pulse(room, now) } : { now, fight: this.view(room, index, now) } };
    }
    if (index < 0) return fail('No tienes una bestia en esa pelea.', 403);
    if (input.op === 'rendir') {
      if (!room.players || !['narra', 'elige'].includes(room.phase)) return fail('La pelea ya terminó.', 409);
      room.fight.over = { winner: index ? 'a' : 'd', why: 'rinde' };
      this.finish(room, now);
      return show();
    }
    if (input.op === 'empezar') {
      if (room.players) return fail('La pelea empieza cuando entre tu rival.', 409);
      if (room.phase !== 'espera') return show();
      if (!this.ready(room, now)) return fail('Espera a que entre alguien del otro bando.', 409);
      this.start(room, now);
      return show();
    }
    if (input.op === 'elegir') {
      const f = room.fight.fighters[index];
      if (f.out) return fail('Tu bestia ya no está en la pelea.', 409);
      if (room.phase !== 'elige' || input.turn !== room.fight.turn) return fail('Ese turno ya pasó.', 409);
      if (f.pick) return fail('Ya elegiste en este turno.', 409);
      const move = input.move, needs = typeof move === 'string' && W.needsAim(f, move), aim = needs ? input.aim : null;
      if (needs && !Number.isInteger(aim)) return fail('Elige a qué rival.');
      const block = W.beastBlock(room.fight, index, move, aim);
      if (block) return fail(block);
      Object.assign(f, { pick: move, aim, missed: 0, auto: false });
      if (room.fight.fighters.every(x => x.out || x.pick || x.auto)) this.resolve(room, now); else this.save(room);
      return show();
    }
    return fail('No entiendo esa petición.');
  }
  // Se puede empezar si en cada bando hay alguien dentro, o si ya esperaron bastante.
  ready(room, now) { return now - room.made > PATIENCE || ['a', 'd'].every(side => room.fight.fighters.some(f => f.side === side && room.here[f.hero])); }

  // ---------- Tiempo ----------
  tick(room, now) {
    if (room.players && room.phase === 'espera') { if (now - room.made > LOBBY || now - (this.seen.get(room.id)?.get(room.players[0]) || room.since) > 5 * MIN) this.drop(room); return; }
    if (room.phase === 'espera') { if (now - room.made > 3 * DAY) this.drop(room); return; }
    if (room.phase === 'fin') { if (now - room.since > (room.done ? 15 * MIN : DAY)) this.drop(room); return; }
    if (room.phase === 'narra') { if (now - room.since > NARRATE) this.told(room, null); return; }
    if (now < room.deadline + 1500) return;
    for (const f of room.fight.fighters) if (!f.out && !f.pick && !f.auto && ++f.missed >= W.beastRules.misses) f.auto = true;
    // En un duelo sin nadie jugando no gana nadie: se cierra.
    if (room.fight.fighters.every(f => f.out || f.auto)) return room.players ? this.drop(room) : this.finishAlone(room, now);
    this.resolve(room, now);
  }
  resolve(room, now) {
    const d = room.fight, aim = room.war && this.host.wars.aimOf(room);
    if (d.castle && aim) d.castle.aim = aim;
    d.fighters.forEach((f, i) => { if (!f.out && !f.pick) { const got = W.beastPick(d, i, random); f.pick = got.move; f.aim = got.aim; } });
    const entry = W.beastTurn(d, random);
    room.phase = 'narra'; room.since = now; room.deadline = null;
    this.save(room);
    this.tell(room, entry.n);
  }

  // ---------- Narración ----------
  tell(room, n) { this.host.ctx.waitUntil(this.narrate(room.id, n).catch(e => console.error('Bestias', e?.stack || e))); }
  async narrate(id, n) {
    const room = this.live.get(id);
    if (!room) return;
    let done = null;
    try { done = await this.write(room, n); } catch (e) { console.error('Bestias', e?.stack || e); }
    const fresh = this.live.get(id), target = fresh && (n === null ? fresh.intro : fresh.fight.log.find(e => e.n === n));
    if (target && !target.text) this.told(fresh, done, target);
  }
  async write(room, n) {
    const { duels } = this.host, d = room.fight;
    if (!duels.budget({ kind: room.kind === 'npc' ? 'npc' : 'bestias' })) return null;
    const entry = n === null ? null : d.log.find(e => e.n === n), before = n === null ? '' : d.log.filter(e => e.n < n && e.text).slice(-2).map(e => e.text).join('\n') || room.intro.text || '';
    const user = [crew(d), 'LUGAR: ' + d.place + '.', before && 'ASÍ VA LA PELEA HASTA AHORA\n' + before,
      n === null ? 'HECHOS\nLas bestias se ven por primera vez. Todavía ninguna ataca.\n\nCuenta ese momento.' : 'HECHOS DE ESTE MOMENTO\n' + W.beastFacts(d, entry).map(x => '- ' + x).join('\n') + '\n- Así quedan: ' + entry.acts.filter(a => !a.out).map(a => d.fighters[a.i].name + ', ' + W.beastHealth(a.hp)).join('; ') + '.\n\nCuenta solo este momento.'].filter(Boolean).join('\n\n');
    return duels.ask({ system: TURN_RULES, user }, readTurn, { wait: 22_000, tokens: 320, heat: .85 });
  }
  told(room, done, target = room.fight.log.at(-1) || room.intro) {
    const now = this.host.now(), d = room.fight, plain = t => t === room.intro ? W.beastText(d, null) : W.beastText(d, t);
    if (!room.intro.text && target !== room.intro) Object.assign(room.intro, { text: plain(room.intro), author: '' });
    if (!target.text) Object.assign(target, done ? { text: done.value, author: done.author } : { text: plain(target), author: '' });
    if (room.phase !== 'narra') { this.save(room); if (room.phase === 'fin') this.keep(room); return; }
    if (d.over) return this.finish(room, now);
    room.phase = 'elige'; room.deadline = now + W.beastRules.choose * SEC;
    this.save(room);
  }
  finish(room, now) {
    const d = room.fight;
    for (const e of d.log) if (!e.text) Object.assign(e, { text: W.beastText(d, e), author: '' });
    if (!room.intro.text) Object.assign(room.intro, { text: W.beastText(d, null), author: '' });
    Object.assign(room, { phase: 'fin', since: now, ended: now, deadline: null, closing: W.beastEnd(d), tale: room.kind === 'npc' ? null : { title: '', body: W.beastEnd(d) + ' ' + d.log.slice(-2).map(e => W.beastText(d, e)).join(' '), author: '', writing: true } });
    if (!room.tale) return this.save(room);
    this.keep(room);
    this.save(room);
    this.host.ctx.waitUntil(this.sumUp(room.id).catch(e => console.error('Crónica de bestias', e?.stack || e)));
    if (room.war) this.host.wars.beastsDone(room);
  }
  keep(room) {
    if (!room.tale) return;
    const d = room.fight;
    this.sql.exec('INSERT OR REPLACE INTO duel_tales (id, at, state) VALUES (?, ?, ?)', room.id, room.ended, JSON.stringify({ id: room.id, at: room.ended, kind: 'bestias', ...(room.players ? { duel: room.mode } : {}), place: d.place, turns: d.log.length, over: d.over, closing: room.closing, tale: room.tale, intro: room.intro,
      fighters: d.fighters.map(({ id, name, species, hero, rider, house, side, level, hp, out }) => ({ id, name, species, hero, rider, house, side, level, hp: Math.ceil(hp), out })), log: d.log.map(e => ({ n: e.n, text: e.text })) }));
    this.sql.exec('DELETE FROM duel_tales WHERE id NOT IN (SELECT id FROM duel_tales ORDER BY at DESC LIMIT 200)');
  }
  async sumUp(id) {
    const room = this.live.get(id), { duels } = this.host;
    let done = null;
    if (room && duels.budget({ kind: 'bestias' })) {
      const d = room.fight, user = [crew(d), 'LUGAR: ' + d.place + '.', 'LO QUE PASÓ, EN ORDEN\n' + d.log.map(e => W.beastFacts(d, e).join(' ')).join('\n').slice(-6000), 'CÓMO ACABÓ: ' + room.closing, 'Escribe la crónica de esta pelea.'].join('\n\n');
      done = await duels.ask({ system: TALE_RULES, user }, readDuelTale, { wait: 60_000, tokens: 700, heat: .85 });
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
  watching(room, now) { return [...(this.seen.get(room.id) || [])].filter(([who, at]) => this.spot(room, who) < 0 && now - at < GONE).length; }
  pulse(room, now) { return { left: room.phase === 'elige' ? Math.max(0, room.deadline - now) : null, watching: this.watching(room, now), ready: room.phase === 'espera' && this.ready(room, now) }; }
  view(room, index, now) {
    const d = room.fight, me = index >= 0 ? d.fighters[index] : null, can = me && !me.out && room.phase === 'elige', holds = me && d.castle?.side === me.side;
    return { id: room.id, rev: room.rev, ...(room.players ? { duel: true, kind: room.kind, mode: room.mode, code: index >= 0 ? room.code : null, gone: room.players.map(p => !!p && now - (this.seen.get(room.id)?.get(p) || room.since) > GONE) } : {}), war: room.war, castle: room.castle, phase: room.phase, you: index, place: d.place, turn: d.turn, over: d.over, closing: room.closing, tale: room.tale, intro: room.intro, ...this.pulse(room, now),
      // La jugada de los demás nunca sale del servidor: solo si ya eligieron.
      fighters: d.fighters.map(f => ({ id: f.id, hero: f.hero, rider: f.rider, house: f.house, side: f.side, name: f.name, species: f.species, level: f.level, ...(f === me ? { stats: f.stats } : {}), fly: f.fly, hp: Math.ceil(f.hp), far: f.far, high: f.high, run: f.run, wait: f.wait, fx: f.fx, out: f.out, auto: f.auto, ...(f.npc ? { npc: f.npc } : {}), here: !!room.here[f.hero], chosen: !!f.pick })),
      bolts: d.castle ? { side: d.castle.side, name: d.castle.name, on: W.castleGroups(d.castle) > 0, broken: d.castle.broken, ...(holds ? { left: d.castle.bolts, groups: W.castleGroups(d.castle), aim: (room.war && this.host.wars.aimOf(room)) || d.castle.aim } : {}) } : null,
      log: d.log.slice(-40).map(({ beats, ...e }) => e),
      ...(me ? { pick: me.pick ? { move: me.pick, aim: me.aim } : null } : {}),
      ...(can ? { moves: Object.fromEntries(Object.keys(W.beastMoves).map(move => [move, { block: W.beastBlock(d, index, move), aims: W.needsAim(me, move) ? W.beastAims(d, index, move) : null }])) } : {}) };
  }
}
