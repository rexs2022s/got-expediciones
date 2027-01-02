// Cierre antes del reinicio. Una sola vez, al subir esta versión: terminan todas las expediciones y torneos
// para que cada jugador recoja su recompensa, y las salidas quedan cerradas.
// Las guerras, los saqueos, los viajes y las defensas de aldeas no se tocan.
import * as R from './rules.js';

const W = R.world, HOUR = 3600_000;
// Se dejan terminadas desde hace unas horas: así nada las alcanza por el camino.
const MARGIN = 6 * HOUR;

export function closeTrips(rows, now = Date.now()) {
  const edits = new Map(), wins = new Set(), groups = new Map();
  const edit = row => {
    if (!edits.has(row.id)) edits.set(row.id, { ...row, revision: row.revision + 1, game: { ...row.game } });
    return edits.get(row.id);
  };
  const tell = (copy, text) => {
    copy.game.ravens = [...(copy.game.ravens || []), { id: crypto.randomUUID(), at: now, text, from: null, read: false }].slice(-40);
  };
  for (const row of rows) {
    const raid = row.hero && row.game?.raid;
    if (!raid?.id || raid.captive || !(raid.kind === undefined || raid.kind === null || ['tournament', 'ambush'].includes(raid.kind))) continue;
    if (!groups.has(raid.id)) groups.set(raid.id, []);
    groups.get(raid.id).push(row);
  }
  for (const [id, crew] of groups) {
    const raid = crew[0].game.raid;
    // Partidas que aún esperaban gente: no llegaron a salir.
    if (raid.waiting) {
      for (const row of crew) {
        const copy = edit(row);
        copy.game.raid = null;
        tell(copy, 'Tu partida a ' + raid.destination + ' no llegó a salir: las salidas se cerraron hasta el reinicio. No perdiste nada.');
      }
      continue;
    }
    // Ya iban de vuelta sin premio, o eran asaltantes que no alcanzaron a nadie: llegan a casa ahora.
    const met = raid.kind === 'ambush' && !raid.late && (raid.sealed || now >= raid.date + (raid.power?.trip?.way || 0) * HOUR);
    if (raid.turned || (raid.kind === 'ambush' && !met)) {
      for (const row of crew) edit(row).game.raid = { ...row.game.raid, paused: false, turned: { ...(raid.turned || { at: now, by: 'orden' }), home: Math.min(raid.turned?.home ?? now, now) } };
      continue;
    }
    if (!raid.kind && (W.bossById(raid.mission) || !raid.power)) continue;
    const end = raid.kind === 'tournament' ? W.tournamentEnd(raid) : Math.max(...crew.map(row => W.raidHome(row.game.raid, row.hero)));
    const back = end > now ? end - now + MARGIN : 0;
    for (const row of crew) {
      const copy = edit(row);
      copy.game.raid = { ...row.game.raid, paused: false, date: row.game.raid.date - back };
      tell(copy, (raid.kind === 'tournament' ? 'El torneo de ' + raid.destination : raid.kind === 'ambush' ? 'Tu asalto' : 'Tu expedición a ' + raid.destination) +
        ' ya terminó. Recoge el resultado antes del reinicio: las salidas están cerradas.');
    }
    if (raid.kind !== 'ambush' && !raid.result) wins.add(id);
  }
  return { changes: [...edits.values()], wins: [...wins] };
}
