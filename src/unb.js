// Cliente mínimo de la API de UnbelievaBoat (https://unbelievaboat.com/api/v1).
// La clave va en el secreto UNB_TOKEN; nunca se envía al navegador.

const BASE = 'https://unbelievaboat.com/api/v1';
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

// Nombres con que aparecen en la tienda de UnbelievaBoat las unidades que se llevan a una incursión.
// Se comparan sin tildes, mayúsculas ni emojis. Se puede cambiar con la variable UNB_ITEMS (JSON).
export const unitItems = {
  arqueros: ['Arqueros'],
  infanteria: ['Infantería'],
  caballeria: ['Caballería'],
  suministros: ['Suministros', 'Suministros para tropas'],
  barril: ['Barril de fuego valyrio'],
  catapulta: ['Catapulta'],
  escorpion: ['Escorpión'],
  ariete: ['Ariete de guerra'],
  trebuquete: ['Trebuquete', 'Trebuquete de asedio'],
  barco: ['Barco normal'],
  galeon: ['Galeón de guerra'],
  destructor: ['Destructor'],
  // Reclutas: lo que se gana en la página llega al inventario de Discord, y al revés.
  'Centauro': ['Centauro'],
  'Sátiro guerrero': ['Fauno', 'Sátiro', 'Sátiro guerrero'],
  'Minotauro': ['Minotauro'],
  'Orco': ['Orco'],
  'Gigante norteño': ['Gigante', 'Gigante norteño'],
  'Hijo del Bosque': ['Hijo del Bosque', 'Hijos del Bosque'],
  'Hombre atigrado': ['Hombre atigrado', 'Hombres atigrados', 'Hombre atigrado de Sothoryos'],
  'Jinete de unicornio': ['Jinete de unicornio', 'Jinetes de unicornio', 'Jinete de unicornio skagosi', 'Unicornio'],
  'Jinete de lagarto león': ['Jinete de lagarto león', 'Jinetes de lagarto león', 'Jinete de lagarto león de Sothoryos', 'Lagarto león'],
  'Elefantauro': ['Elefantauro', 'Elefantauros'],
  'Ogro': ['Ogro', 'Ogros'],
  'Zorgon': ['Zorgon', 'Zorgones', 'Zorgons', 'Hombre lagarto', 'Hombres lagarto', 'Hombre lagarto de fosa'],
  'Kenku': ['Kenku', 'Kenkus', 'Hombre cuervo', 'Hombres cuervo', 'Hombre cuervo essosi', 'Hombre cuervo (Kenku)'],
  'Cancer aculeatus': ['Cancer aculeatus', 'Cancer', 'Cangrejo', 'Cangrejos', 'Cangrejo gigante', 'Cangrejo acorazado'],
  'Sirenas': ['Sirena', 'Sirenas'],
  'Los Profundos': ['Profundo', 'Profundos', 'Los Profundos'],
};

export const plainName = text => String(text || '')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

export class UnbError extends Error {
  constructor(message, status) { super(message); this.status = status; }
  // 429, 5xx o sin respuesta: vale la pena reintentar más tarde.
  get temporary() { return !this.status || this.status === 429 || this.status >= 500; }
}

export class Unb {
  constructor(env) {
    this.token = env.UNB_TOKEN;
    this.guild = env.DISCORD_GUILD_ID;
    this.base = (env.UNB_API || BASE).replace(/\/+$/, '');
    let custom = null;
    try { custom = env.UNB_ITEMS ? JSON.parse(env.UNB_ITEMS) : null; } catch { custom = null; }
    const names = { ...unitItems, ...(custom || {}) };
    this.names = Object.fromEntries(Object.entries(names).map(([unit, list]) =>
      [unit, (Array.isArray(list) ? list : [list]).map(plainName)]));
  }

  async call(method, path, { body, query } = {}) {
    const url = new URL(this.base + '/guilds/' + this.guild + path);
    for (const [key, value] of Object.entries(query || {})) url.searchParams.set(key, String(value));
    for (let attempt = 0; ; attempt++) {
      let res;
      try {
        res = await fetch(url, {
          method,
          headers: { Authorization: this.token, Accept: 'application/json', ...(body ? { 'Content-Type': 'application/json' } : {}) },
          body: body ? JSON.stringify(body) : undefined,
          signal: AbortSignal.timeout(8000),
        });
      } catch (e) {
        throw new UnbError('UnbelievaBoat no respondió: ' + (e?.message || e), 0);
      }
      if (res.status === 429 && attempt < 2) {
        // UnbelievaBoat manda retry-after en milisegundos.
        await wait(Math.min(3000, Math.max(250, Number(res.headers.get('retry-after')) || 1000)));
        continue;
      }
      const text = await res.text();
      let data = null;
      try { data = text ? JSON.parse(text) : null; } catch { data = null; }
      if (!res.ok) throw new UnbError('UnbelievaBoat ' + res.status + ': ' + (data?.message || text.slice(0, 200)), res.status);
      return data;
    }
  }

  // Efectivo del jugador. UnbelievaBoat puede devolver "Infinity" como texto.
  async cash(user) {
    const data = await this.call('GET', '/users/' + user);
    const value = Number(data?.cash);
    return Number.isFinite(value) ? Math.trunc(value) : Number.MAX_SAFE_INTEGER;
  }

  addCash(user, amount, reason) {
    return this.call('PATCH', '/users/' + user, { body: { cash: amount, reason: String(reason || '').slice(0, 200) } });
  }

  async inventory(user) {
    const items = [];
    for (let page = 1; page <= 10; page++) {
      const data = await this.call('GET', '/users/' + user + '/inventory', { query: { limit: 100, page } });
      items.push(...(data?.items || []));
      if (!data?.total_pages || page >= data.total_pages) break;
    }
    return items;
  }

  addItem(user, itemId, quantity) {
    return this.call('POST', '/users/' + user + '/inventory', { body: { item_id: String(itemId), quantity, options: { ignore_max_quantity: true } } });
  }

  async store() {
    const items = [];
    for (let page = 1; page <= 10; page++) {
      const data = await this.call('GET', '/items', { query: { limit: 100, page } });
      items.push(...(data?.items || []));
      if (!data?.total_pages || page >= data.total_pages) break;
    }
    return items;
  }

  removeItem(user, itemId, quantity) {
    return this.call('DELETE', '/users/' + user + '/inventory/' + itemId, { query: { quantity } });
  }

  // Cuántas unidades de cada tipo tiene el jugador y con qué objeto de UnbelievaBoat se corresponden.
  armory(items) {
    const counts = {}, ids = {};
    for (const unit of Object.keys(this.names)) counts[unit] = 0;
    for (const item of items) {
      const name = plainName(item.name);
      for (const [unit, names] of Object.entries(this.names)) {
        if (!names.includes(name)) continue;
        counts[unit] += Math.max(0, Math.trunc(Number(item.quantity) || 0));
        ids[unit] ||= String(item.item_id ?? item.id);
      }
    }
    return { counts, ids };
  }
}
