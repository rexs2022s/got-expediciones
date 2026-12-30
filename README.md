# GOT Expediciones — versión en línea

Página del juego y servidor en Cloudflare. Se entra con Discord. El oro es el **efectivo** de UnbelievaBoat, y las tropas, el asedio y los barcos se leen de su inventario.

## Qué hay en cada carpeta

| Carpeta o archivo | Para qué sirve |
|---|---|
| `public/index.html` | La página del juego (edición en línea). |
| `src/index.js` | El servidor: cuentas, partidas, Discord y UnbelievaBoat. |
| `src/rules.js` | Las reglas del juego, copiadas de la página. No se edita a mano. |
| `src/cronista.js` | La IA que escribe las crónicas: cómo narra, qué no puede hacer y los ejemplos de estilo. |
| `src/unb.js` | La conexión con UnbelievaBoat y los nombres de los objetos de la tienda. |
| `wrangler.jsonc` | La configuración de Cloudflare (ID de la aplicación y del servidor de Discord). |
| `tools/` | Los scripts que preparan `public/index.html` y `src/rules.js` desde una página nueva. |

## Puesta en marcha (una sola vez)

### 1. Subir los archivos a GitHub
1. Abre el repositorio **got-expediciones**.
2. Pulsa **uploading an existing file** (o **Add file → Upload files**).
3. Arrastra **todo el contenido** de esta carpeta: `public`, `src`, `tools`, `wrangler.jsonc`, `package.json`, `README.md` y `.gitignore`. Arrastra el contenido, no la carpeta que lo contiene.
4. Pulsa **Commit changes**.

### 2. Crear el Worker en Cloudflare
1. En Cloudflare entra a **Workers & Pages** y pulsa **Create application**.
2. Elige **Import a repository** (o **Continue with GitHub**). Autoriza a Cloudflare a ver el repositorio **got-expediciones**.
3. Elige **got-expediciones**. No cambies nada: el comando de despliegue es `npx wrangler deploy`.
4. Pulsa **Save and Deploy** (o **Deploy**) y espera a que termine.
5. Copia la dirección que te da. Será algo así: `https://got-expediciones.TU-NOMBRE.workers.dev`

### 3. Guardar las claves secretas en Cloudflare
En el Worker **got-expediciones** ve a **Settings → Variables and Secrets → Add**. Crea dos, ambas de tipo **Secret**:

| Nombre | Valor |
|---|---|
| `DISCORD_CLIENT_SECRET` | En discord.com/developers → GOT Expediciones → **OAuth2** → **Reset Secret** → copiar. |
| `UNB_TOKEN` | La clave de unbelievaboat.com/applications (la nueva, después de *Regenerate*). |
| `CLAVE_HEROES` | La contraseña del staff para «Crear héroe», quitar fotos y ver los rituales. |
| `AVISOS_WEBHOOK` | Opcional. La dirección de un webhook de Discord: la página avisa en ese canal cuando alguien hace el ritual de Moraathis. |

Guarda (**Deploy**). Estas claves no se escriben en ningún archivo ni se mandan por chat.

### 4. Decirle a Discord a dónde volver
En discord.com/developers → GOT Expediciones → **OAuth2** → **Redirects** → **Add Redirect**, pega:

```
https://got-expediciones.TU-NOMBRE.workers.dev/auth/callback
```

(la misma dirección del paso 2, con `/auth/callback` al final) y pulsa **Save Changes**.

### 5. Probar
Abre la dirección, pulsa **Entrar con Discord**, acepta y elige tu héroe. El oro que muestra la página tiene que ser tu efectivo de UnbelievaBoat.

## Cómo funciona

- **Entrada.** Solo entran los miembros del servidor de Discord `1577878947142836296`. La cuenta se crea sola la primera vez y queda unida a ese Discord.
- **Oro.** La página lee el efectivo de UnbelievaBoat. Lo que se gana se suma al efectivo y lo que se gasta (tienda, reputación…) se resta.
- **Tropas.** Al salir, la página comprueba que tengas en el inventario de UnbelievaBoat lo que llevas. Al volver, descuenta las bajas sola.
- **Si UnbelievaBoat no responde.** El movimiento queda en cola y se reintenta cada minuto. No se pierde.
- **Guerra.** La declara el líder de una casa desde el mapa (25,000 de oro). La página pone las reglas y tira los dados; la IA solo valora cada idea de −3 a +3 y cuenta lo que pasa. Si la IA falla, la guerra sigue con textos fijos. Las bajas se descuentan solas del inventario de UnbelievaBoat.
- **Duelos en la batalla y rehenes.** El reto se guarda con la guerra y la pelea usa la sala de duelos. Si alguien falta, la IA pelea por él. Quien cae queda como rehén hasta que el héroe que lo tiene pulse Liberar en Mi gestión; no hay plazo. El rescate se paga en Discord. Quien narra la guerra también puede liberarlo, incluso cuando ya acabó: entra con el código de esa guerra.
- **Saltar el viaje.** El supervisor salta los viajes en la guerra y en el saqueo. En el saqueo se detienen igual si se cruzan con un vigía, un campamento o una flota.
- **Escuadrones.** Quien ataca tiene un campamento en el reino rival, donde su ejército llega sin pelear. En la pestaña «Mis escuadrones» lo deja junto o lo reparte en hasta 5 (`squads` en `warRules`), con tropas, bestias y su héroe, y manda cada uno a un sitio. En una batalla cada escuadrón lleva su propia orden.
- **Tropas mágicas.** Son los reclutables: hasta 300 por jugador (`limit` en `recruitRules`). Si alguien compra más en Discord, las que sobran esperan en su inventario hasta que haya sitio. Para que las nuevas lleguen a Discord, crea en la tienda de UnbelievaBoat: Hijo del Bosque, Hombre atigrado, Jinete de unicornio y Jinete de lagarto león. Mientras no existan, se quedan guardadas en la página.
- **Clima y eventos.** Salen de la fecha, así que todos ven lo mismo y no gastan base de datos. Solo afectan a la guerra.
- **Nombres en la tienda de UnbelievaBoat.** Tienen que llamarse así (da igual mayúsculas, tildes o emojis): Arqueros, Infantería, Caballería, Suministros, Barril de fuego valyrio, Catapulta, Escorpión, Ariete de guerra, Trebuquete, Barco normal, Galeón de guerra y Destructor. Si alguno se llama distinto, cambia la lista `unitItems` en `src/unb.js`.

## Crónicas con IA

Al terminar una misión, un jefe, un torneo o un saqueo, cada héroe recibe su relato en la sección **Crónicas**. El juego decide el resultado y la IA solo lo narra.

- **Gratis (por defecto).** Escribe Gemma 4 desde Cloudflare Workers AI. No necesita clave: basta con la línea `"ai"` de `wrangler.jsonc`. El juego se queda en 160 crónicas al día para no pasar del cupo gratis.
- **Con Claude (opcional).** Crea en Cloudflare, en **Settings → Variables and Secrets**, un **Secret** llamado `ANTHROPIC_API_KEY` con una clave de platform.claude.com. Desde ese momento escribe Claude, y Gemma queda de reserva.
- **Cambiar el estilo.** Los textos `RULES`, `TALK` y `SCENES` de `src/cronista.js`.
- **Ver cómo va.** Con la sesión abierta, entra a `/api/cronicas?estado=1`: dice qué IA escribe, cuántas lleva hoy y el último error.

## Actualizar el juego

Cada cambio que subas a GitHub se publica solo en Cloudflare en uno o dos minutos.

Si cambia la página del juego, hay que regenerar dos archivos a partir de la nueva:

```
python3 tools/build_page.py NUEVA-PAGINA.html public/index.html
python3 tools/build_rules.py public/index.html src/rules.js
```

Después se suben `public/index.html` y `src/rules.js`.

## Límites del plan gratis de Cloudflare

Permite 100.000 peticiones al día al servidor (abrir la página no cuenta). Alcanza de sobra para un servidor de rol. Si algún día se queda corto, el plan de pago (Workers Paid) cuesta 5 USD al mes.

## Pendiente (segunda parte)

El panel de Dioses (staff), al que entrarán quienes tengan el rol de staff en Discord. Hasta entonces el staff juega como cualquier jugador y las reglas son las de la página.
