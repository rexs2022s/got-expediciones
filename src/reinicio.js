// El reinicio. Una sola vez, al subir esta versión, cada cuenta vuelve al punto de partida.
// Se queda: el héroe con su experiencia y sus rupturas, el arma y la armadura que le tocan, todas las bestias (en nivel 1),
// los objetos de la tienda, los huevos, las alianzas, los matrimonios, las defensas escritas, los caminos y los cuervos.
// Lo demás se borra, también las expediciones, torneos y bodas a medias y las recompensas sin recoger: nadie empieza con ventaja.
// Antes se guarda una copia de cada cuenta en la tabla «copias».
import * as R from './rules.js';

const W = R.world;
const count = list => (list || []).reduce((n, e) => n + (R.recruitNames.includes(e.species) ? e.count || 0 : 1), 0);

// El Cuerno ancestral se retira: el que había se consiguió con trampa. Los demás objetos de la tienda se quedan.
const TAKEN = 'mistico-shop-horn';
const some = list => Object.values(list || {}).some(n => n > 0);
const kept = bag => ({ gold: 0, beasts: { ...(bag?.beasts || {}) }, materials: {}, gear: {}, items: Object.fromEntries(Object.entries(bag?.items || {}).filter(([id, n]) => n > 0 && id !== TAKEN)) });
export const hadTaken = row => [row.game?.bag, ...Object.values(row.game?.coffers || {})].some(bag => bag?.items?.[TAKEN] > 0);
const fresh = (beast, now) => ({ id: beast.id, species: beast.species, name: beast.name, level: 1, xp: 0, stats: {}, clock: now, ...(beast.signature ? { signature: true } : {}) });

// La cuenta ya limpia.
export function cleanGame(row, now = Date.now()) {
  const old = row.game || {};
  if (!row.hero) return { ...R.newJourney(), ...(old.ravens ? { ravens: old.ravens } : {}) };
  const keep = {};
  for (const key of ['breaks', 'eggs', 'given', 'pacts', 'spouse', 'offers', 'routes', 'ravens', 'ravenLog', 'ritual', 'oneDragon', 'skyDone']) if (old[key] !== undefined) keep[key] = old[key];
  if (keep.offers) keep.offers = keep.offers.filter(offer => !(offer.kind === 'boda' && offer.status === 'boda'));
  // Los reclutas que estaban de guarnición, de viaje o en la guerra vuelven a casa.
  const away = (old.moves || []).flatMap(move => move.recruits || []), stable = W.stableOf(row.hero, old);
  const recruits = W.joinRecruits([...stable.filter(e => R.recruitNames.includes(e.species)), ...away.map(g => ({ id: crypto.randomUUID(), species: g.species, count: g.count }))].filter(e => e.count > 0).map(e => ({ id: e.id, species: e.species, count: e.count, xp: 0 })));
  const mounts = stable.filter(e => !R.recruitNames.includes(e.species)).map(e => fresh(e, now));
  const gear = W.starterGear(row.hero), plans = Object.fromEntries(Object.entries(old.plans || {}).filter(([spot]) => W.castleById(spot)));
  const coffers = Object.fromEntries(Object.entries(old.coffers || {}).map(([house, bag]) => [house, kept(bag)]).filter(([, bag]) => some(bag.beasts) || some(bag.items)));
  const game = {
    ...R.newJourney(), ...keep, xp: old.xp || 0, breaks: old.breaks || [],
    bag: { ...kept(old.bag), gear: Object.fromEntries(Object.values(gear).map(item => [item, 1])) },
    equipped: { ...gear },
    starter: { arma: W.lateArms.includes(row.hero) ? 'pseudo' : 'epica', armadura: true },
    stable: [...mounts, ...recruits],
    civic: { last: now, own: now, claimedAt: now, ...(old.civic?.family ? { family: now } : {}) },
    // Al abrir el juego, la página entrega en Discord los reclutas que dice aquí.
    recruitsLinked: [], recruitsPage: true,
    ...(Object.keys(plans).length ? { plans } : {}), ...(Object.keys(coffers).length ? { coffers } : {}),
    ...(old.gifts?.length ? { gifts: old.gifts.map(gift => ({ ...gift, level: 1, xp: 0, stats: {} })) } : {}),
  };
  return W.ravenTo(game, 'El reino empieza de nuevo. Conservas tu nivel, tus bestias en nivel 1 y el arma y la armadura que te tocan.');
}

export function cleanAll(rows, now = Date.now()) {
  return rows.map(row => ({ ...row, revision: row.revision + 1, game: cleanGame(row, now) }));
}

export const beastsOf = row => count(row.game?.stable) + (row.game?.moves || []).reduce((n, m) => n + count(m.recruits), 0);
