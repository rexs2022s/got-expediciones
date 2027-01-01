// Eventos del mapa: el duelo por un huevo de dragón, la traición de llamar a los soldados y la crónica de la caza.
// Las reglas están en rules.js y la sala del duelo en duelos.js. Aquí se juntan las dos cosas.
import * as R from './rules.js';
import { CronistaError } from './cronista.js';

const W = R.world;
const SCRIBE = `Escribes la crónica de una cacería de dragón para el archivo de Poniente, como un maestre que oyó a quienes volvieron.

REGLAS
- De 150 a 260 palabras en dos o tres párrafos, en español sencillo y en pasado.
- Usa solo los hechos que recibes. No inventes nombres, muertes de héroes, cantidades ni acuerdos. Quien cae inconsciente no muere: queda como rehén.
- Si alguien llamó a sus soldados en medio del duelo, cuéntalo como lo que fue: una traición, y di quién la hizo.
- No nombres dados, tiradas, puntos ni rondas.
- Sin detalles sangrientos. Nunca hay niños heridos ni violencia sexual.

FORMATO
TITULO: de tres a siete palabras
(una línea en blanco)
el texto`;

function readTale({ text, cut }) {
  const body = String(text || '').replace(/<think>[\s\S]*?<\/think>/g, '').replace(/\r|\*\*|__|`/g, '').trim(), found = body.match(/^(?:T[IÍ]TULO\s*:\s*)?([^\n]{4,90})\n+([\s\S]{260,3200})$/i);
  if (!found || cut) throw new CronistaError('La crónica no siguió el formato.', 'texto');
  return { title: found[1].replace(/^["«]|["».]$/g, '').trim(), body: found[2].trim() };
}

export class Hunts {
  constructor(host) { this.host = host; }
  get rows() { return this.host.roster(); }
  copy() { return this.rows.map(row => structuredClone(row)); }
  commit(changes) { if (changes.length) this.host.commit(changes, 'evento'); }
  link(h) { return { war: h.id, duel: h.egg.fight.id, castle: h.spot, until: h.egg.fight.until, place: 'la tierra quemada junto al nido del dragón, entre cenizas', egg: true }; }
  pair(h) { return [h.egg.fight.a, h.egg.fight.b].map(hero => this.rows.find(row => row.hero === hero)?.id); }
  hunt(id) { return W.huntsOf(this.rows).find(({ h }) => h.id === id)?.h || null; }
  // Si ese lado del duelo trajo tropas que pueda llamar.
  armed(room, index) { const h = this.hunt(room.war.war), hero = h && [h.egg?.fight?.a, h.egg?.fight?.b][index]; return !!hero && W.canCall(this.rows, h, hero); }

  settle() {
    const now = Date.now(), { duels } = this.host;
    for (const { h } of W.huntsOf(this.rows)) {
      const fight = h.egg?.fight;
      if (!fight) continue;
      try {
        let room = duels.warRoom(fight.id);
        if (room && room.phase !== 'fin') { duels.tick(room, now); room = duels.warRoom(fight.id); }
        if (room?.phase === 'fin') { this.duelDone(room); continue; }
        const players = this.pair(h);
        // Si uno de los dos ya no juega, el huevo es del otro.
        if (players.some(id => !id)) { this.commit(W.eggDuelEnd(this.copy(), { hunt: h.id, fight: fight.id, how: 'duelo', side: players[0] ? 0 : 1 }).changes); continue; }
        if (now >= fight.until && !(room?.duel && duels.playing(room, now))) duels.warAlone(this.link(h), players, now);
      } catch (e) { console.error('Duelo por el huevo', e?.stack || e); }
    }
  }
  // El duelo terminó, o llegaron los soldados. Devuelve cómo acabó, en palabras.
  duelDone(room) {
    if (!room.war?.egg || room.war.done) return '';
    const { changes, text } = W.eggDuelEnd(this.copy(), { hunt: room.war.war, fight: room.war.duel, how: room.egg?.how || 'duelo', side: room.egg ? room.egg.side : room.duel.over.winner });
    this.commit(changes);
    room.war.done = true;
    if (room.phase === 'fin') this.host.duels.save(room);
    this.follow();
    return text;
  }
  enter(input, player) {
    return this.host.serial(async () => {
      this.host.wars.tick(); this.settle();
      const h = typeof input.hunt === 'string' && this.hunt(input.hunt), players = h?.egg?.fight ? this.pair(h) : [], old = [...this.host.duels.live.values()].find(r => r.war?.egg && r.war.war === input.hunt && r.players.includes(player));
      if (old?.phase === 'fin' && !players.includes(player)) return { body: { now: Date.now(), room: old.id } };
      R.ensurePlayer(players.includes(player), 'Ese duelo ya terminó.');
      return { body: { now: Date.now(), room: this.host.duels.warEnter(this.link(h), players, [false, false], player, Date.now()) } };
    });
  }

  // Cuando la caza termina con el dragón muerto, queda escrita para cada casa que estuvo.
  follow() {
    const { sql, env, ctx } = this.host;
    for (const { h } of W.huntsOf(this.rows)) {
      if (h.stage !== 'fin' || h.result !== 'caido' || (this.done ||= new Set()).has(h.id)) continue;
      this.done.add(h.id);
      if ([...sql.exec('SELECT id FROM chronicles WHERE raid = ? LIMIT 1', h.id)].length) continue;
      const place = W.spotName(h.spot), owner = h.owner && R.findHero(h.owner), line = owner ? owner.name + ' se quedó con el huevo' : 'Cayó el dragón y no había huevo', plain = h.lines.join(' ').slice(0, 2400);
      const seats = h.egg?.seats || Object.fromEntries(h.in.map(hero => [W.heroHouseOf(hero), hero]));
      const ids = Object.entries(seats).map(([house, hero], ord) => {
        const id = crypto.randomUUID();
        sql.exec('INSERT OR IGNORE INTO chronicles (id, raid, hero, house, kind, at, secret, ord, tale, title, body, next) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL)', id, h.id, hero, house, 'evento', h.ended - ord, 0, ord, JSON.stringify({ place, won: owner ? W.heroHouseOf(h.owner) === house : true, line, plain }), 'El dragón de ' + place, plain);
        return id;
      });
      if (!(env.ANTHROPIC_API_KEY || env.AI)) continue;
      ctx.waitUntil((async () => {
        const user = ['LA CAZA: un dragón salvaje cerca de ' + place + '.', 'HÉROES QUE ESTUVIERON: ' + h.in.map(x => R.findHero(x).name + ', de la Casa ' + W.heroHouseOf(x)).join('; ') + '.', 'LO QUE PASÓ, EN ORDEN\n' + h.lines.slice(0, 40).map(x => '- ' + x).join('\n'), 'CÓMO ACABÓ: ' + line + '.', 'Escribe la crónica.'].join('\n\n');
        const done = await this.host.raids.ask({ system: SCRIBE, user }, readTale, { wait: 60_000, tokens: 900, heat: .8 });
        if (done) for (const id of ids) sql.exec('UPDATE chronicles SET title = ?, body = ?, author = ? WHERE id = ?', done.value.title, done.value.body, done.author, id);
      })().catch(e => console.error('Crónica de evento', e?.stack || e)));
    }
  }
}
