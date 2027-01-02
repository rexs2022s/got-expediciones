// Generado por tools/build_rules.py desde public/index.html. No editar a mano.
// Expediciones y torneos que terminan con victoria antes del reinicio. La lista la pone el servidor.
let giftRaids=new Set();
const setGift=ids=>{giftRaids=new Set(ids);};

'use strict';
// Las mismas reglas se aplican en el servidor y en la edición sin conexión.
class PlayerError extends Error {}
function ensurePlayer(ok, message) {
  if (!ok) throw new PlayerError(message);
}
function credentials(input) {
  const name = typeof input.name === 'string' ? input.name.trim().normalize('NFKC') : '';
  ensurePlayer(/^[\p{L}\p{N}][\p{L}\p{M}\p{N}_. -]{2,23}$/u.test(name),
    'Elige un usuario de 3 a 24 caracteres. Empieza con una letra o un número.');
  const password = input.password;
  ensurePlayer(typeof password === 'string' && password.length >= 8 && password.length <= 128 && !!password.trim(),
    'Usa una contraseña de 8 a 128 caracteres.');
  if (input.action === 'register') ensurePlayer(password === input.confirm, 'Las contraseñas no coinciden.');
  ensurePlayer(input.action !== 'register' || name.toLowerCase() !== 'dioses','Dioses es una cuenta reservada para el staff.');
  return {name, handle: name.toLowerCase().replace(/\s+/g,' '), password};
}

function createWorld(settings={}) {
// Héroes: datos de cada ficha. La experiencia y los puntos repartidos van aparte, en «progress».
const heroes = [
  {"id": "arion-belaerys", "name": "Arion Belaerys", "epithet": "La Estrella Negra", "info": [["Edad", "27 años"], ["Género", "Masculino"], ["Casa", "Belaerys"], ["Clase", "Guerrero"], ["Nacionalidad", "Feudo Franco de Valyria"], ["Residencia", "Velthar, el Palacio Negro"], ["Cargo", "Lord de la Casa Belaerys y comandante de los Guardianes de Obsidiana"], ["Bestias", "Noxarys, dragón negro (todavía una cría)"]], "attrs": {"fuerza": 12, "destreza": 18, "constitucion": 8, "inteligencia": 16, "sabiduria": 10, "carisma": 14}, "about": ["Pelo plateado y desordenado, ojos morados de mirada pesada y un tatuaje en la mejilla izquierda que muchos confunden con una cicatriz. Es calmado, pero su calma es control: observa a todos antes de hablar y está convencido de que hasta los reyes, cuando se pierden, siguen a las estrellas. Tomó el mando de su casa a los 19 años, cuando un incendio mató a sus padres, y nunca creyó que fuera un accidente. Acabó con la costumbre de explotar esclavos y los convirtió en soldados libres, los Guardianes de Obsidiana. Ama a su familia, no confía en nadie y su rivalidad con la Casa Haeryon no deja de crecer."], "strong": "su reacción es extraordinaria y casi siempre llega antes que el otro.", "weak": "es más ligero que los grandes guerreros, y quien aguante su primer contragolpe lo lleva a un terreno que no conoce tanto.", "skill": ["El camino nace donde piso", "Deja que el otro dé el primer golpe. Lo lee mientras viene, lo esquiva y golpea a la vez, en un solo movimiento, buscando terminar la pelea ahí mismo. No separa la defensa del ataque: cuando el rival entiende que falló, ya tiene el acero encima. Su riesgo es que no hay margen: si lee mal ese golpe, lo recibe de lleno."], "gear": [["Devorador de Estrellas (Star Eater)", "estoque largo de mano y media, de acero valyrio negro con vetas moradas. Perfora placas y malla, y sus garfios atrapan armas enemigas."], ["Destruye Caminos (Pathbreaker)", "daga larga y curva de acero valyrio negro, con vetas rojas y guarda en media luna."], ["Armadura", "completa, en forma de escamas de dragón, con yelmo de dragón, guanteletes con garras, estrella negra de ocho puntas y capa morada. Material por definir, sujeto a aprobación del staff."]], "fight": ["Relajado y burlón. Usa Star Eater solo, a dos manos, o combinado con la daga, que entra mientras el estoque desvía. Si el rival no ataca, toma la iniciativa sin problema y lo presiona hasta obligarlo a responder. Mezcla todo con codos, rodillas, llaves y derribos."], "best": "destreza", "worst": "constitucion", "house": "Belaerys", "cls": "Guerrero", "focus": "74% 12%", "image": "", "w": 900, "h": 1200},
  {"id": "vhaella-belaerys", "name": "Vhaella Belaerys", "epithet": "La Estrella Errante", "info": [["Edad", "19 años"], ["Género", "Femenino"], ["Casa", "Belaerys"], ["Clase", "Explorador"], ["Nacionalidad", "Feudo Franco de Valyria"], ["Residencia", "Velthar, el Palacio Negro"], ["Cargo", "Noble y representante diplomática de su casa"], ["Bestias", "Saelith, dragón gris de rayas oscuras"]], "attrs": {"fuerza": 8, "destreza": 16, "constitucion": 10, "inteligencia": 14, "sabiduria": 12, "carisma": 18}, "about": ["Hermana menor de Arion y casi su opuesto. Es curiosa, espontánea y algo impulsiva. Le fascinan las historias antiguas, las lenguas y los relatos de viajeros, y colecciona piedras, monedas y pequeños recuerdos de cada lugar. Perdió a sus padres siendo niña y creció bajo la protección de su hermano, a quien adora y con quien discute cada vez que intenta decidir por ella. Para Arion el poder se impone; para ella consiste en lograr que otros quieran caminar a tu lado. No disfruta de las intrigas, pero las reconoce enseguida."], "strong": "es conversadora, sabe escuchar y prefiere ganar con palabras.", "weak": "si la atrapa alguien más grande, no tiene cómo frenarlo.", "skill": ["No todas las estrellas se quedan quietas", "Es muy difícil de atrapar. Si alguien se le acerca, se escabulle, toma distancia y dispara en movimiento. Necesita espacio: acorralada o rodeada, pierde su mejor defensa."], "gear": [["Arco", "ligero, de madera oscura. Es su arma principal, con la puntería que ganó cazando."], ["Espada larga", "de acero valyrio, con marcas y gemas de amatista en el pomo."], ["Daga de plata", "hoja estrecha y algo curva, con pequeñas estrellas en la empuñadura."], ["En duelo", "arco y daga de plata."], ["Armadura", "cuero oscuro ligero con detalles de plata y capa corta de viaje."]], "fight": ["Siempre en movimiento. Dispara de lejos y evita quedarse fija en un sitio. A veces entra en una pelea antes de medirla."], "best": "carisma", "worst": "fuerza", "house": "Belaerys", "cls": "Explorador", "focus": "50% 10%", "image": "", "w": 900, "h": 1055},
  {"id": "vaelor-belaerys", "name": "Vaelor Belaerys", "epithet": "", "info": [["Edad", "18 años"], ["Género", "Masculino"], ["Casa", "Belaerys"], ["Clase", "Guerrero"], ["Nacionalidad", "Feudo Franco de Valyria"], ["Residencia", "Velthar"], ["Cargo", "Noble de las casas Belaerys y Celtigar"], ["Bestias", "Ninguna"]], "attrs": {"fuerza": 12, "destreza": 17, "constitucion": 11, "inteligencia": 14, "sabiduria": 15, "carisma": 9}, "about": ["Noble de las casas Belaerys y Celtigar. Es atlético y rápido, entrenado como cualquier noble de una casa de señores dragón. Siempre ha sido \"el primo de Arion\": creció en segundo plano, mirando lo que los demás no miran."], "strong": "es atlético y rápido, entrenado como cualquier noble de una casa de señores dragón.", "weak": "siempre ha sido \"el primo de Arion\". Todavía no tiene nombre propio y le cuesta que lo tomen en serio.", "skill": ["A la sombra de la Estrella", "Vaelor creció en segundo plano, mirando lo que los demás no miran. En combate busca el lado que el rival descuida: cuando está ocupado con otro, Vaelor ya está en su flanco. Pelea mucho mejor junto a los suyos, sobre todo al lado de Arion o Vhaella. Solo y frente a alguien que no le quita la vista de encima, pierde su mejor arma."], "gear": [["Espada larga", "de acero, con la guarda de plata en forma de pinzas, por los Celtigar."], ["Daga", "corta y recta, para entrar por el costado."], ["Armadura", "media armadura negra con filos morados, detalles de plata y el dragón de dos cabezas de los Belaerys en el pecho."]], "fight": ["Paciente y sin buscar protagonismo. Se mueve alrededor de la pelea, espera a que el rival se fije en otro y entra por donde no lo esperan."], "best": "destreza", "worst": "carisma", "house": "Belaerys", "cls": "Guerrero", "focus": "56% 14%", "image": "", "w": 900, "h": 985},
  {"id": "samael-i-targaryen", "name": "Samael I Targaryen", "epithet": "The Dark Dragon", "info": [["Edad", "26 años"], ["Género", "Masculino"], ["Casa", "Targaryen"], ["Clase", "Guerrero"], ["Nacionalidad", "Feudo Franco de Valyria"], ["Residencia", "Rocadragón y Dracarys"], ["Cargo", "Lord y príncipe dragón de la Casa Targaryen"], ["Bestias", "Ñuvir, basilisco; Ghiraxes, cría de dragón"]], "attrs": {"fuerza": 18, "destreza": 12, "constitucion": 16, "inteligencia": 14, "sabiduria": 8, "carisma": 10}, "about": ["Rubio platino, de ojos violeta claro y con una cicatriz en el lado derecho del rostro. Parece calmado, pero es cruel, cínico y burlón. Su padre lo sometió a un entrenamiento muy duro que le forjó el carácter, y destacó tan joven en la milicia valyria que recibió el mando de su propia división sin montar un dragón. Heredó la casa cuando sus padres se perdieron en el mar al volver de Rocadragón. Pudo haber sido artista: dibuja, ama la música y siente una admiración culpable por los rhoynar. Para él, la guerra es un lienzo."], "strong": "mide 1,92 m, pesa 96 kg y fue formado desde joven para la milicia.", "weak": "es arrogante y errático, y su ambición lo empuja a arriesgar de más.", "skill": ["Romper el lienzo", "Golpea la guardia y no el cuerpo. Su fuerza le rompe la postura al rival y lo deja descubierto por un instante. Pone todo su peso en ese golpe, así que si lo esquivan queda abierto."], "gear": [["Fuego Oscuro", "la espada principal de los Targaryen. Todavía se acostumbra a ella."], ["Hermana Oscura", "la espada que usó durante diez años y la que mejor domina."], ["Prȳjarys", "mangual con cuchillas, pensado para aplastar armaduras."], ["Kōz", "daga de acero valyrio, regalo de su madre, para la corta distancia."], ["Dōron", "escudo diseñado por él mismo, que también usa para golpear."], ["En duelo", "por definir cuáles lleva, máximo dos."], ["Armadura", "completa y negra, con rubíes, oro rojo y telas carmesí bordadas. Material por definir, sujeto a aprobación del staff."]], "fight": ["Presiona sin descanso, castiga la guardia del rival hasta rompérsela y se burla de él antes de rematarlo. Cambia de plan según el arma que lleve."], "best": "fuerza", "worst": "sabiduria", "house": "Targaryen", "cls": "Guerrero", "focus": "55% 8%", "image": "", "w": 736, "h": 973},
  {"id": "jaenara-targaryen", "name": "Jaenara Targaryen", "epithet": "", "info": [["Edad", "30 años"], ["Género", "Femenino"], ["Casa", "Targaryen"], ["Clase", "Pícaro"], ["Nacionalidad", "Feudo Franco de Valyria"], ["Residencia", "Rocadragón y Dracarys"], ["Cargo", "Lady de la Casa Targaryen"], ["Bestias", "Ninguna. Guarda un huevo que nunca eclosionó"]], "attrs": {"fuerza": 8, "destreza": 14, "constitucion": 12, "inteligencia": 10, "sabiduria": 18, "carisma": 16}, "about": ["Hermana mayor de Samael, de cabello rubio platinado y ojos índigo. Fue la primogénita consentida de su casa, y también la más exigida. A los 14 años intentó hacer eclosionar el huevo de dragón que le regaló su padre; solo consiguió quemaduras en las piernas, que muestra únicamente a quien le tiene confianza. Todavía esconde ese huevo en sus aposentos para que nadie se burle. Le gustan los banquetes, los caballos, el frío y las historias de otros dioses. Desde la muerte de sus padres es la memoria y el temple de los Targaryen, mientras Samael pone la ambición."], "strong": "ha vivido más que los suyos y sostiene la casa cuando todo tiembla.", "weak": "no puede frenar a un guerrero pesado si la alcanza.", "skill": ["Temple de la mayor", "No pierde la calma. Ve el error, propio o de los suyos, y lo corrige antes de que cueste caro. Para ayudar a alguien tiene que estar cerca y que la escuche."], "gear": [["Daga", "de acero valyrio, siempre escondida entre la ropa."], ["Arco", "el mismo con el que le enseñó a disparar a Samael."], ["Armadura", "ligera, con corpiño de cuero en escamas color granate, bajo la capa de pieles."]], "fight": ["Con la cabeza, nunca por orgullo. Se queda atrás, dispara y dirige a los suyos. La daga es solo para quien llegue demasiado cerca."], "best": "sabiduria", "worst": "fuerza", "house": "Targaryen", "cls": "Pícaro", "focus": "50% 20%", "image": "", "w": 552, "h": 736},
  {"id": "maelor-velaryon", "name": "Maelor Velaryon", "epithet": "El Azote del Mar", "info": [["Edad", "21 años"], ["Género", "Masculino"], ["Casa", "Velaryon"], ["Clase", "Guerrero"], ["Nacionalidad", "Feudo Franco de Valyria"], ["Residencia", "Driftmark de Valyria"], ["Cargo", "Lord de Driftmark y comerciante, vasallo de los Targaryen"], ["Bestias", "Ninguna"]], "attrs": {"fuerza": 18, "destreza": 8, "constitucion": 16, "inteligencia": 12, "sabiduria": 10, "carisma": 14}, "about": ["Robusto, de cabello plateado y ojos morados, con una cicatriz en el cuello y un arete de oro con zafiro. Es primo de Samael y un navegante nato: conoce de memoria rutas, puertos y costas, y se guía por las estrellas. Perdió a sus padres en una tormenta, pero se rumorea que su padre sigue vivo como esclavo, y que Maelor usa su comercio para buscarlo. Es amable, orgulloso y ambicioso, y casi siempre sonríe. Prefiere convencer con palabras, pero cuando alguien ensucia el nombre de su familia responde con el hacha, como descubrió Ather Kaelorax."], "strong": "con el hacha busca terminar la pelea de un solo golpe.", "weak": "esa misma hacha lo vuelve lento para moverse y esquivar.", "skill": ["Resaca", "Retrocede como el mar antes de la ola. Cuando el rival se confía y avanza, lo recibe con todo el peso del hacha. Con un rival paciente que no muerde el anzuelo, no le sirve."], "gear": [["Destroyer of the Brave", "hacha de doble filo, a dos manos. Lenta, pero devastadora."], ["Broadsword", "de acero valyrio. La usa cuando necesita velocidad y agilidad."], ["Flanged Mace", "maza con aletas, ideal contra armaduras pesadas."], ["En duelo", "hacha y broadsword."], ["Armadura", "The Older, completa, heredada por cada cabeza de la Casa Velaryon, con el caballito de mar en el peto. Material por definir, sujeto a aprobación del staff."]], "fight": ["Siempre da la cara. Aguanta, hace que el otro avance de más y lo castiga con el hacha. Si el rival es muy rápido, cambia a la espada."], "best": "fuerza", "worst": "destreza", "house": "Velaryon", "cls": "Guerrero", "focus": "50% 20%", "image": "", "w": 735, "h": 919},
  {"id": "perzyx-blackfyre", "name": "Perzyx Blackfyre", "epithet": "Fuego Oscuro", "info": [["Edad", "19 años"], ["Género", "Masculino"], ["Casa", "Blackfyre"], ["Clase", "Guerrero"], ["Nacionalidad", "Feudo Franco de Valyria"], ["Residencia", "Zōbrieza"], ["Cargo", "Lord de la Casa Blackfyre y señor dragón"], ["Bestias", "Zōbrie, dragón de escamas negras"]], "attrs": {"fuerza": 14, "destreza": 16, "constitucion": 13, "inteligencia": 15, "sabiduria": 11, "carisma": 9}, "about": ["Cabello plateado con mechones negros y ojos violeta con motas doradas. Su expresión es tranquila, pero esconde una voluntad difícil de doblegar. Perdió a sus padres a los ocho años, en un viaje que nunca se aclaró, y creció entre las disputas por el mando de su casa. Se preparó solo, con los libros del castillo, hasta asumir el señorío a los 18. Cree en ideales de libertad que mantiene en secreto, porque no encajan en Valyria, y le fascina la magia de sangre. Confía en muy pocos, y la primera de todos es Zōbrie. Su meta es volver a unir a los suyos."], "strong": "domina la espada y no deja de pulir su técnica.", "weak": "le cuesta abrirse, todavía aprende a liderar y su familia sigue dividida.", "skill": ["Lo aprendí de ti", "Aprende peleando. Entiende la técnica que le muestran y la repite contra su dueño. No puede imitar lo que depende de armas, animales o venenos que no tiene."], "gear": [["Dārilarion", "espada de acero valyrio de la Casa Blackfyre. La usa a una o dos manos."], ["Armadura", "completa, de acero negro con filos plateados, dragones grabados y capa azabache."]], "fight": ["Tranquilo y atento. Empieza defendiendo, mira cómo pelea el otro y ajusta su estilo. Mientras más le enseñan, más peligroso se vuelve."], "best": "destreza", "worst": "carisma", "house": "Blackfyre", "cls": "Guerrero", "focus": "52% 0%", "image": "", "w": 900, "h": 960},
  {"id": "ovidia-stark", "name": "Ovidia Stark", "epithet": "La Reina Roja", "info": [["Edad", "22 años"], ["Género", "Femenino"], ["Casa", "Stark"], ["Clase", "Bárbaro"], ["Nacionalidad", "Norteña"], ["Residencia", "Invernalia"], ["Cargo", "Reina en el Norte, señora de Invernalia"], ["Bestias", "Un grifo"]], "attrs": {"fuerza": 13, "destreza": 14, "constitucion": 16, "inteligencia": 12, "sabiduria": 15, "carisma": 8}, "about": ["Reina en el Norte y señora de Invernalia. Aguanta el dolor, el hambre y el frío de una forma que no parece humana: sobrevivió dos lunas sola en el bosque con el vientre abierto. Gobierna por miedo."], "strong": "aguanta el dolor, el hambre y el frío de una forma que no parece humana.", "weak": "gobierna por miedo y nadie la sigue por cariño: el día que el miedo se rompa, no le queda nada que la sostenga.", "skill": ["Olor a miedo", "Escucha el miedo en la respiración y en los pasos del rival. Cuando lo detecta, deja de medir y va directa a la garganta con el cuchillo de vidriagón. Contra alguien que no le teme, porque está sereno, enloquecido o se ríe de ella, pierde esa abertura y tiene que ganar a la manera larga."], "gear": [["Espada bastarda", "de hierro negro, sin adornos. Pesada y brutal, para cortar tendones y derribar."], ["Cuchillos de vidriagón", "curvos, para degollar en silencio."], ["En duelo", "la espada bastarda y un cuchillo de vidriagón."], ["Armadura", "cuero negro endurecido y malla oxidada, con pieles de bestia sobre los hombros y la sangre seca que no deja lavar."]], "fight": ["Sin elegancia ni prisa. Desgasta al rival, lo lastima donde duele y espera a que tenga miedo. Cuando lo huele, lo termina."], "best": "constitucion", "worst": "carisma", "house": "Stark", "cls": "Bárbaro", "focus": "50% 30%", "image": "", "w": 762, "h": 906},
  {"id": "vaegon-bolton", "name": "Vaegon Bolton", "epithet": "El Vampiro de Dreadfort", "info": [["Edad", "22 años"], ["Género", "Masculino"], ["Casa", "Bolton"], ["Clase", "Guerrero"], ["Nacionalidad", "Norteño"], ["Residencia", "Dreadfort (Fuerte Terror)"], ["Cargo", "Rey de las Tierras Rojas"], ["Bestias", "Ninguna"]], "attrs": {"fuerza": 15, "destreza": 17, "constitucion": 14, "inteligencia": 13, "sabiduria": 11, "carisma": 8}, "about": ["Alto, pálido, de pelo negro y ojos grises. Viste de oscuro, con capa roja y cadenas sujetas a las muñequeras. Es hijo de Wymar Bolton y Alys Celtigar, y gobierna las Tierras Rojas con solo 22 años. Le gusta el olor de la sangre, y tiene una facilidad inquietante para matar. Es hábil con la espada, experto con los cuchillos y bueno con el arco y en el cuerpo a cuerpo. Sus primos Darían y Rek'sai viven bajo su techo."], "strong": "es ágil, preciso y letal con espada o cuchillo.", "weak": "lo obedecen por miedo, no por lealtad, y le cuesta ganarse a quien no le teme.", "skill": ["El olor de la sangre", "Desde que hiere a su rival, no le da respiro y lo persigue con la daga. Se concentra tanto en su presa que descuida lo que pasa a su alrededor."], "gear": [["Skinharvest", "espada de acero valyrio. Es su arma principal."], ["Skinner", "espada bastarda, para cuando necesita más alcance y peso."], ["Dos dagas", "de hoja fina, para rematar."], ["En duelo", "Skinharvest y una daga."], ["Armadura", "ligera: jubón oscuro, arnés de cuero, capa roja y muñequeras reforzadas con cadenas."]], "fight": ["Rápido y paciente. Busca la primera herida, aunque sea pequeña, y desde ahí no suelta a su presa."], "best": "destreza", "worst": "carisma", "house": "Bolton", "cls": "Guerrero", "focus": "50% 40%", "image": "", "w": 585, "h": 780},
  {"id": "rek-sai-bolton", "name": "Rek'sai Bolton", "epithet": "", "info": [["Edad", "18 años"], ["Género", "Masculino"], ["Casa", "Bolton"], ["Clase", "Bárbaro"], ["Nacionalidad", "Norteño"], ["Residencia", "Dreadfort (Fuerte Terror)"], ["Cargo", "Ninguno por el momento"], ["Bestias", "Ninguna"]], "attrs": {"fuerza": 14, "destreza": 18, "constitucion": 16, "inteligencia": 12, "sabiduria": 8, "carisma": 10}, "about": ["Delgado, de pelo negro, de ojos azul y verde y con una cicatriz en la frente que le dejó un oso joven. De niño siempre buscaba excusas para salir de la fortaleza. En una taberna oyó hablar de Miasma, una espada maldita oculta más allá del Muro, y se obsesionó. A los 16 años fue a buscarla con un grupo de hombres y la encontró en una cueva. Desde que la empuñó escucha voces que alimentan sus peores impulsos. Nadie sabe bien qué piensa, y lo único que parece importarle es esa espada. Su padre murió diciendo que el hombre que tenía delante ya no era su hijo."], "strong": "es veloz, buen escalador y excelente con su espada.", "weak": "ya no distingue bien entre lo que piensa él y lo que le piden las voces.", "skill": ["Dejar que hablen", "Herido y con Miasma en la mano, deja de resistirse a las voces y pelea con un frenesí salvaje. No se cubre, no retrocede y no distingue bien a quién tiene delante."], "gear": [["Miasma", "espada antigua de hoja estrecha y curva, de acero valyrio muy oscuro, con marcas rojizas y una piedra que parece un ojo."], ["Armadura", "ligera, de cuero endurecido con refuerzos de hierro trabajados por él mismo, y capa de piel."]], "fight": ["Empieza callado y difícil de leer, moviéndose rápido y cortando al pasar. Trepa y usa el terreno. Cuando lo hieren, deja de cuidarse y solo ataca."], "best": "destreza", "worst": "sabiduria", "house": "Bolton", "cls": "Bárbaro", "focus": "60% 15%", "image": "", "w": 300, "h": 400},
  {"id": "darian-bolton", "name": "Darían Bolton", "epithet": "La Flor de Dreadfort", "info": [["Edad", "18 años"], ["Género", "Femenino"], ["Casa", "Bolton"], ["Clase", "Pícaro"], ["Nacionalidad", "Norteña"], ["Residencia", "Dreadfort (Fuerte Terror)"], ["Cargo", "Dama de la Casa Bolton y bordadora"], ["Bestias", "Ninguna"]], "attrs": {"fuerza": 8, "destreza": 14, "constitucion": 10, "inteligencia": 12, "sabiduria": 16, "carisma": 18}, "about": ["Pequeña, de pelo negro, ojos azul hielo y un lunar en la mejilla. Nació en el frío del Norte y desde el principio sorprendió por su calma y su dulzura, en una casa conocida por todo lo contrario. Ama las flores, tanto vivas como secas, y siempre lleva algunas encima, por eso huele a ellas. Borda sus propias prendas en rojo sangre y rosado, los colores de los Bolton, y las luce con una sonrisa inocente. Ese contraste es justo lo que pone nerviosa a la gente. Es hija de Rickon Bolton y Alisse Frey, y prima de Vaegon y Rek'sai."], "strong": "su dulzura desarma a cualquiera antes de que empiece la pelea.", "weak": "mide 1,53 m y nunca ha sido entrenada para la guerra.", "skill": ["¿Quién le teme a una flor?", "Su dulzura hace dudar a cualquiera, y ella usa esa duda para escapar o atacar. Con quien ya sabe de lo que es capaz, no funciona."], "gear": [["Espina", "daga pequeña y muy fina que esconde entre las flores (propuesta, porque su ficha dice que aún no tiene arma)."], ["Armadura", "ninguna pesada. Un corpiño de cuero endurecido bajo el vestido bordado."]], "fight": ["Evita la pelea todo lo que puede. Sonríe, gana tiempo y busca la salida. Si no la hay, espera a tenerte cerca y usa la daga con la mano firme de una bordadora."], "best": "carisma", "worst": "fuerza", "house": "Bolton", "cls": "Pícaro", "focus": "50% 10%", "image": "", "w": 344, "h": 458},
  {"id": "brandon-i-tully", "name": "Brandon I Tully", "epithet": "El Despiadado", "info": [["Edad", "46 años"], ["Género", "Masculino"], ["Casa", "Tully"], ["Clase", "Explorador"], ["Nacionalidad", "Rivereño"], ["Residencia", "Aguasdulces"], ["Cargo", "Rey de las Tierras de los Ríos e Islas, señor del Tridente"], ["Bestias", "Ninguna"]], "attrs": {"fuerza": 13, "destreza": 10, "constitucion": 15, "inteligencia": 11, "sabiduria": 17, "carisma": 12}, "about": ["Pelirrojo, de ojos café y complexión fornida, es el mayor de todos los personajes. Se educó en Fuerte Terror, donde aprendió a rastrear a cualquier animal o persona hasta agotarlo. Gobierna manteniendo el equilibrio entre el miedo y el respeto: es despiadado cuando necesita información, pero tiene un sentido del deber inquebrantable. Es viudo de Mary Blackwood y padre de Celia, su única hija. Es hijo de Jason Tully, \"Barbarroja\", y de Alysanne Reed, \"La Soñadora\". Le gusta el cerdo asado y odia el calor de Dorne."], "strong": "lee huellas, terreno y personas, y tiene más experiencia que cualquiera.", "weak": "ya no es el más rápido, y un rival joven y ágil lo puede superar al principio.", "skill": ["Cazador por desgaste", "Cansa a su presa y solo ataca de verdad cuando la ve agotada. Mientras más dura la pelea, más peligroso es. Sufre contra quien termina rápido."], "gear": [["Pagana", "espada bastarda, a dos manos para imponer distancia o a una cuando saca el cuchillo."], ["Cuchillo de caza", "corto y resistente, para terminar lo que empezó la espada."], ["Armadura", "cota de malla y cuero endurecido en rojo y azul, con la trucha plateada de los Tully."]], "fight": ["Sin prisa. Se cubre, mide, hace retroceder al rival y deja que gaste sus fuerzas. Cuando lo ve respirar mal, ataca."], "best": "sabiduria", "worst": "destreza", "house": "Tully", "cls": "Explorador", "focus": "60% 0%", "image": "", "w": 309, "h": 412},
  {"id": "ellyn-tully", "name": "Ellyn Tully", "epithet": "La Hija de los Ríos", "info": [["Edad", "25 años"], ["Género", "Femenino"], ["Casa", "Tully"], ["Clase", "Explorador"], ["Nacionalidad", "Rivereña"], ["Residencia", "Aguasdulces"], ["Cargo", "Dama y tutora de la princesa Celia"], ["Bestias", "Ninguna"]], "attrs": {"fuerza": 10, "destreza": 18, "constitucion": 8, "inteligencia": 14, "sabiduria": 12, "carisma": 16}, "about": ["Pelirroja, de ojos azul profundo y sonrisa pícara. Es extrovertida, encantadora y muy buena anfitriona, aunque por dentro es terca, orgullosa y lleva muy mal que la contradigan. De joven era mala en casi todas sus lecciones, menos en los idiomas, y todavía finge no oír cuando alguien se lo recuerda. Creció pensando que debía esforzarse el doble para que la vieran igual que a los hombres de su familia. Sueña con visitar Yi Ti y adora su poesía. Cuando Celia quedó huérfana de madre, la tomó a su cuidado por voluntad propia."], "strong": "es una arquera excepcional, con pulso de cazadora.", "weak": "nunca ha vivido una guerra, y si la alcanzan no aguanta muchos golpes.", "skill": ["El doble de esfuerzo", "No acepta fallar. Corrige el pulso y su segunda flecha sale mejor que la primera. Pero si vuelve a fallar, el orgullo la desconcentra."], "gear": [["Arco", "su arma principal, la que domina de verdad."], ["Daga", "fina y elegante, para quien logre acercarse."], ["Armadura", "cuero ligero en rojo y azul, con broches de plata en forma de trucha y una capa de corte extranjero."]], "fight": ["Con calma y de lejos, como en una cacería. Elige el momento, dispara y cambia de lugar. De cerca busca salir, no ganar."], "best": "destreza", "worst": "constitucion", "house": "Tully", "cls": "Explorador", "focus": "60% 0%", "image": "", "w": 400, "h": 486},
  {"id": "celia-tully", "name": "Celia Tully", "epithet": "Su Alteza, la princesa Celia", "info": [["Edad", "18 años"], ["Género", "Femenino"], ["Casa", "Tully"], ["Clase", "Explorador"], ["Nacionalidad", "Rivereña"], ["Residencia", "Aguasdulces"], ["Cargo", "Princesa de los Ríos"], ["Bestias", "Ninguna"]], "attrs": {"fuerza": 10, "destreza": 17, "constitucion": 12, "inteligencia": 15, "sabiduria": 8, "carisma": 16}, "about": ["Pelirroja, de cabello largo y ondulado y ojos verdes. Es la única hija del rey Brandon y de Mary Blackwood, que murió poco después de darla a luz, en un parto en el que solo se pudo salvar a una de las dos. Creció en Aguasdulces, querida por su padre y educada por Ellyn. Conoce la historia y la genealogía de las casas nobles, conversa con facilidad y lleva con orgullo la sangre de los Tully y los Blackwood. Aunque nunca conoció a su madre, su nombre forma parte de quien es."], "strong": "es excelente con el arco.", "weak": "creció protegida y le falta experiencia para reconocer el peligro a tiempo.", "skill": ["Ni un paso más", "Clava la flecha justo delante del que avanza y lo frena en seco. Protege más de lo que hiere, y de cerca no tiene cómo defenderse."], "gear": [["Arco y flechas", "su única arma. La maneja con precisión y elegancia."], ["Armadura", "cuero ligero en rojo y azul, con la trucha de los Tully y un pequeño árbol de cuervos bordado en la capa, por su madre."]], "fight": ["Desde atrás y cerca de alguien que la proteja. Mantiene la distancia, cubre a los suyos y se retira si la línea se rompe."], "best": "destreza", "worst": "sabiduria", "house": "Tully", "cls": "Explorador", "focus": "50% 20%", "image": "", "w": 234, "h": 312},
  {"id": "dragna-hoare", "name": "Dragna Hoare", "epithet": "La Perla Negra", "info": [["Edad", "20 años"], ["Género", "Femenino"], ["Casa", "Hoare"], ["Clase", "Guerrero"], ["Nacionalidad", "Isleña"], ["Residencia", "Harrenhal"], ["Cargo", "Reina de Harrenhal y señora de la Casa Hoare"], ["Bestias", "Ninguna"]], "attrs": {"fuerza": 15, "destreza": 13, "constitucion": 14, "inteligencia": 12, "sabiduria": 8, "carisma": 16}, "about": ["Alta y atlética, de cabello castaño oscuro y ojos azul pálido, con una cicatriz en forma de X en la espalda. Fue la hija que su padre, el rey Harwyn, nunca quiso, porque él solo esperaba un varón. Perdió a su madre a los 13 años y vio pasar a dos madrastras por el castillo. Dalton, el hombre al que amaba, intentó matarla mientras dormía por orden de la última de ellas; Dragna lo mató con su hacha y volvió para acusarla. Fue regente por su hermano pequeño, Torwyn, al que crio como a un hijo y que murió de una gripe. Hoy reina sola, y solo es leal a sí misma."], "strong": "se hace respetar rápido, y sus hombres pelean mejor cuando ella está delante.", "weak": "cuando quiere a alguien, no ve la traición hasta tenerla encima.", "skill": ["Por la espalda, nunca más", "Nadie la sorprende sin pagarlo. Si la atacan a traición, se gira y responde con el hacha. No siempre evita la herida, pero siempre la cobra."], "gear": [["Hacha corta", "rápida y brutal a corta distancia, la misma con la que acabó con Dalton."], ["Escudo redondo", "al estilo isleño, también para empujar y golpear."], ["Espada larga", "para cuando necesita más alcance."], ["En duelo", "hacha y escudo."], ["Armadura", "cota de malla corta sobre cuero negro, con hombreras de hierro."]], "fight": ["De frente y con el escudo arriba. Presiona, empuja y nunca le da la espalda a nadie."], "best": "carisma", "worst": "sabiduria", "house": "Hoare", "cls": "Guerrero", "focus": "50% 10%", "image": "", "w": 310, "h": 414},
  {"id": "garrell-greyjoy", "name": "Garrell Greyjoy", "epithet": "El Moribundo", "info": [["Edad", "24 años aprox."], ["Género", "Masculino"], ["Casa", "Greyjoy"], ["Clase", "Bárbaro"], ["Nacionalidad", "Isleño"], ["Residencia", "Pyke"], ["Cargo", "Comandante de gran parte de las fuerzas de las islas"], ["Bestias", "Ninguna. Sueña con un dragón marino"]], "attrs": {"fuerza": 16, "destreza": 14, "constitucion": 18, "inteligencia": 8, "sabiduria": 10, "carisma": 12}, "about": ["Trigueño, de pelo negro y ojos café oscuro, con una cicatriz en un lado del cuello. Viene de una rama Greyjoy que aspira a ser señora de todas las islas y que depende de sus hermanos y de alianzas con casas pequeñas, en un lugar donde los amigos confiables son raros. No es el más listo: casi pierde el brazo jugando a la danza de los dedos con su hermano. Está convencido de que sus enemigos merecen un castigo, simplemente por no quererlo."], "strong": "ya intentaron matarlo mientras dormía y sigue aquí.", "weak": "no planea, no mide y casi pierde un brazo por un juego.", "skill": ["Todavía no", "Se niega a caer. Cuando cualquiera estaría acabado, él se levanta y sigue atacando. Ya no se defiende, así que el siguiente golpe sí lo tumba."], "gear": [["Hacha de abordaje", "a una mano. Simple, pesada y sin nombre."], ["Hacha arrojadiza", "la de la danza de los dedos. La lanza al empezar o cuando el rival se aleja."], ["Armadura", "cuero endurecido en negro y café, con algunas placas de hierro y el kraken en el pecho."]], "fight": ["Sin plan. Corre hacia el enemigo, grita, golpea y recibe golpes. Lo peligroso es cuando crees que ya le ganaste."], "best": "constitucion", "worst": "inteligencia", "house": "Greyjoy", "cls": "Bárbaro", "focus": "50% 15%", "image": "", "w": 375, "h": 500},
  {"id": "august-arryn", "name": "August Arryn", "epithet": "El Halcón del Valle", "info": [["Edad", "21 años"], ["Género", "Masculino"], ["Casa", "Arryn"], ["Clase", "Paladín"], ["Nacionalidad", "Valle de Arryn"], ["Residencia", "Nido de Águilas"], ["Cargo", "Rey del Valle y señor de la Casa Arryn"], ["Bestias", "Halcones de cetrería. El suyo se llama Napolitano"]], "attrs": {"fuerza": 12, "destreza": 17, "constitucion": 9, "inteligencia": 13, "sabiduria": 12, "carisma": 15}, "about": ["Atlético, de pelo y ojos negros y con ojeras que nunca se le quitan. Llegó al poder con solo 17 años. Ha perdido a su padre, Augusto, y a su hermano mayor, Edric. Todavía tiene a su madre, Lady Alys, y a su hermana menor, Lynnese. Es un excelente espadachín y buen jinete, pero también un negociador diplomático que prefiere hablar antes que pelear. En los ratos libres camina, o sale con su halcón Napolitano. Viste túnicas nobles y capas azules y grises."], "strong": "domina la espada con técnica y velocidad.", "weak": "descansa poco, sus ojeras lo delatan y se agota antes que los demás.", "skill": ["Caída del halcón", "A su señal, Napolitano se lanza a la cara del rival y August entra con la espada. Necesita cielo abierto y buen tiempo."], "gear": [["Espada larga", "bien equilibrada. Es la que de verdad domina."], ["Daga", "para desviar y para la corta distancia."], ["Arco", "para abrir el combate desde lejos."], ["En duelo", "espada larga y daga."], ["Armadura", "media armadura de acero plateado sobre cota de malla, con capa azul y el halcón y la luna de los Arryn."]], "fight": ["Limpio y rápido. Entra, golpea y sale. Busca terminar pronto, porque una pelea larga no le conviene."], "best": "destreza", "worst": "constitucion", "house": "Arryn", "cls": "Paladín", "focus": "45% 0%", "image": "", "w": 900, "h": 1200},
  {"id": "rylandd-reyne", "name": "Rylandd Reyne", "epithet": "El León Carmesí", "info": [["Edad", "28 años"], ["Género", "Masculino"], ["Casa", "Reyne"], ["Clase", "Paladín"], ["Nacionalidad", "Reino de la Roca"], ["Residencia", "Castamere"], ["Cargo", "Rey del Reino de la Roca"], ["Bestias", "Ventisca, grifo"]], "attrs": {"fuerza": 16, "destreza": 8, "constitucion": 14, "inteligencia": 13, "sabiduria": 10, "carisma": 17}, "about": ["Robusto, rubio ceniza y de ojos azul grisáceo. Es cálido y de risa fácil con los suyos, pero implacable y rencoroso: nunca olvida una traición. Creció entre las minas y los bosques de Castamere, y de los dientes de sable aprendió la fuerza y la paciencia. Convencido de que los Lannister estaban arruinando el reino, encabezó una guerra civil y los destronó. Les quitó Lannisport y casi todas sus minas, pero les perdonó la vida. Es buen estratega, diplomático y administrador. Su madre era Lannister, así que Nartex y Arlet son sus primos."], "strong": "casi todo el Oeste se levantó en armas detrás de él.", "weak": "pelea firme, pero un rival muy rápido le puede ganar la espalda.", "skill": ["Paciencia de depredador", "Se cubre tras el escudo, estudia a su presa y espera. Cuando por fin ataca, lo hace una sola vez y con todo. Sin el escudo pierde esa calma."], "gear": [["Red Rain", "espada de acero valyrio de la Casa Reyne. La usa para terminar las peleas."], ["Escudo", "con el león rampante rojo. Es la base de su forma de pelear."], ["Lanza", "para cargar o pelear montado sobre Ventisca."], ["En duelo", "Red Rain y escudo."], ["Armadura", "completa, de acero blanco plateado y carmesí, con hombreras de cabeza de león y yelmo de león rugiente con melena roja."]], "fight": ["Como los grandes depredadores que admira. Aguanta detrás del escudo, deja que el otro se canse y ataca en el momento justo."], "best": "carisma", "worst": "destreza", "house": "Reyne", "cls": "Paladín", "focus": "60% 5%", "image": "", "w": 864, "h": 1156},
  {"id": "margaret-reyne", "name": "Margaret Reyne", "epithet": "La Leona de Sangre", "info": [["Edad", "23 años"], ["Género", "Femenino"], ["Casa", "Reyne"], ["Clase", "Pícaro"], ["Nacionalidad", "Reino de la Roca"], ["Residencia", "Castamere"], ["Cargo", "Dama de la Casa Reyne"], ["Bestias", "Una lechuza blanca con rayas rojas y un cachorro de león"]], "attrs": {"fuerza": 9, "destreza": 18, "constitucion": 11, "inteligencia": 15, "sabiduria": 8, "carisma": 17}, "about": ["Delgada, rubia, de piel clara y ojos azul claro. Viste siempre de rojo oscuro y nunca se deja ver sin un tocado en la cabeza. Es hija de Rayan Reyne y Selese Lannister, y hermana menor del rey Rylandd. Nació y creció en Castamere. Desde niña tuvo un aire vanidoso, pero también mucha curiosidad, que la llevó hacia las armas silenciosas. A los 10 años se coló en el patio de entrenamiento y la descubrieron; desde ese día supo que lo suyo eran los ataques sigilosos. Es engreída y orgullosa, le fascinan los venenos y suele conseguir lo que quiere sobornando a quienes la rodean."], "strong": "se mueve sin ruido y clava la daga donde nadie la espera.", "weak": "su orgullo la ciega. Si la provocan o la humillan, deja el sigilo y ataca de frente.", "skill": ["Todo tiene un precio", "Antes del combate, compra a alguien cercano al rival, como un escudero o quien le sirve el vino, para que le afloje una correa o le eche algo en la copa. Así el rival empieza en desventaja. Necesita tiempo y oro, no sirve en una pelea improvisada, y si descubren al sobornado, el rival queda advertido."], "gear": [["Daga", "la única que tiene, aunque podría tener todas las que quisiera."], ["Venenos", "su verdadera arma. Unta la daga antes de cada pelea."], ["Armadura", "ninguna pesada. Un jubón de cuero acolchado en rojo oscuro, con el león de los Reyne bordado, y su tocado de siempre."]], "fight": ["Prefiere que la pelea esté ganada antes de empezar. Se mueve en silencio, evita el choque de aceros y busca un solo corte con la daga envenenada; después se aparta y espera. Si la humillan, olvida el sigilo y ataca de frente, y ahí es cuando pierde."], "best": "destreza", "worst": "sabiduria", "house": "Reyne", "cls": "Pícaro", "focus": "50% 14%", "image": "", "w": 863, "h": 1152},
  {"id": "nartex-lannister", "name": "Nartex Lannister", "epithet": "El León Tuerto", "info": [["Edad", "22 años"], ["Género", "Masculino"], ["Casa", "Lannister"], ["Clase", "Pícaro"], ["Nacionalidad", "Reino de la Roca"], ["Residencia", "Roca Casterly"], ["Cargo", "Comandante de las huestes Lannister"], ["Bestias", "Ninguna"]], "attrs": {"fuerza": 12, "destreza": 14, "constitucion": 11, "inteligencia": 17, "sabiduria": 8, "carisma": 16}, "about": ["Alto, delgado y rubio dorado, con un parche de cuero en el ojo izquierdo y quemaduras que le bajan hasta el cuello. Creció aguantando la presión y los castigos de su padre, y protegió de ellos a su hermano Arlet. Hace tres años sitió Roble Viejo por orden del rey Reyne y volvió sin un ojo. En el Oeste los bardos lo cantan como un héroe que entró entre las llamas para salvar a sus hombres; fuera de ahí circula otra versión mucho menos honrosa. Desde entonces no prueba el vino ni duerme cerca del fuego. Colecciona secretos ajenos y teme que alguien conozca el suyo."], "strong": "planea, manipula y sabe qué le duele a cada quien.", "weak": "se cree intocable, se confía, y así perdió el ojo.", "skill": ["Cerco", "Trata a su rival como a un castillo sitiado. Le cierra las salidas una por una hasta dejarlo donde quiere. Necesita tiempo, y le falta valor cuando el plan se le cae."], "gear": [["Espada larga", "su arma principal."], ["Colmillo", "daga de acero valyrio. La guarda para cuando el rival ya no tiene salida."], ["Armadura", "media armadura negra con detalles de oro, manto carmesí y el león en el pecho."]], "fight": ["Habla mucho, provoca y hace retroceder al otro hasta donde le conviene. No ve por la izquierda y el fuego lo altera. Si la pelea se complica, busca la forma de irse."], "best": "inteligencia", "worst": "sabiduria", "house": "Lannister", "cls": "Pícaro", "focus": "50% 12%", "image": "", "w": 801, "h": 1200},
  {"id": "arlet-lannister", "name": "Arlet Lannister", "epithet": "El Canalla de Roca Casterly", "info": [["Edad", "21 años"], ["Género", "Masculino"], ["Casa", "Lannister"], ["Clase", "Explorador"], ["Nacionalidad", "Reino de la Roca"], ["Residencia", "Roca Casterly"], ["Cargo", "Capitán de exploración y cazador"], ["Bestias", "Ninguna"]], "attrs": {"fuerza": 14, "destreza": 16, "constitucion": 13, "inteligencia": 12, "sabiduria": 8, "carisma": 15}, "about": ["Atlético, de ojos pardos y pelo castaño con mechas rubias, casi siempre con guantes negros. De niño huía al bosque para no repetir mil veces la misma guardia, mientras su hermano Nartex cargaba con todo el peso de la casa. Esa culpa lo acompaña, y ha jurado mover cielo, mar y tierra para enaltecer su nombre. Le encantan las apuestas, las justas y el público, y escribe poesía en secreto. Anda siempre con gente humilde, por lo que lo llaman \"Príncipe del pueblo\". No soporta a los soberbios ni a los malos bebedores, y siente rechazo por los valyrios."], "strong": "maneja casi cualquier arma y nunca se queda quieto.", "weak": "lee el bosque como nadie, pero no a la gente, y se fía de quien no debe.", "skill": ["Doble o nada", "Apuesta la pelea a un solo movimiento arriesgado que nadie espera. Cuando le sale, es brillante; cuando no, queda totalmente expuesto."], "gear": [["Espada bastarda", "a una o dos manos, siempre en movimiento."], ["Cuchilla", "corta y pesada, de cazador."], ["Arco de cacería", "para hostigar desde lejos."], ["En duelo", "espada bastarda y cuchilla."], ["Armadura", "ligera, de cuero y malla bajo el jubón carmesí, con el león dorado en el pecho."]], "fight": ["Hostiga. Entra, golpea, sale y vuelve por otro lado, sin dejar pensar al rival. Si hay público, arriesga más."], "best": "destreza", "worst": "sabiduria", "house": "Lannister", "cls": "Explorador", "focus": "50% 5%", "image": "", "w": 864, "h": 1152},
  {"id": "bennar-royce", "name": "Bennar Royce", "epithet": "Piel de Fiera", "info": [["Edad", "28 años"], ["Género", "Masculino"], ["Casa", "Royce"], ["Clase", "Bárbaro"], ["Nacionalidad", "Valle de Arryn"], ["Residencia", "Piedra de las Runas"], ["Cargo", "Lord de Piedra de las Runas, vasallo de la Casa Arryn"], ["Bestias", "Ninguna"]], "attrs": {"fuerza": 16, "destreza": 9, "constitucion": 17, "inteligencia": 12, "sabiduria": 13, "carisma": 11}, "about": ["Señor de Piedra de las Runas y vasallo de la Casa Arryn. Corre con la armadura puesta para endurecer el cuerpo, y lo logró. Entrena a sus hombres agarrándolos y llevándolos al suelo, y viste las pieles de sus propias cacerías. Cojea de la pierna izquierda desde que forcejeó con un ciervo."], "strong": "endureció el cuerpo corriendo con la armadura puesta y aguanta lo que le tiren.", "weak": "cojea de la pierna izquierda y le cuesta seguir a un rival rápido.", "skill": ["Abrazo de oso", "Acorta la distancia, agarra a su rival y lo lleva al suelo. Una vez abajo, las armas largas no sirven y manda su fuerza. Primero tiene que alcanzarlo, y con su pierna mala, a un rival ágil que no se deja tocar no lo atrapa."], "gear": [["Lamentación", "espada ancestral de acero valyrio, comprada por un antiguo Rey de Bronce. La usa a una mano, para tener la otra libre y agarrar."], ["Arco de caza", "para empezar la pelea desde lejos."], ["En duelo", "Lamentación en una mano y la otra libre."], ["Armadura", "de bronce grabado con runas antiguas, como la de los Reyes de Bronce, bajo una capa de pieles de sus cacerías."]], "fight": ["Como un oso. Avanza sin prisa, aguanta lo que le tiren, se pega al rival y lo derriba. Si la pelea termina en el suelo, ya ganó."], "best": "constitucion", "worst": "destreza", "house": "Royce", "cls": "Bárbaro", "focus": "42% 18%", "image": "", "w": 900, "h": 1200},
  {"id": "jared-serrett", "name": "Jared Serrett", "epithet": "El Pavo Tuerto", "info": [["Edad", "30 años"], ["Género", "Masculino"], ["Casa", "Serrett"], ["Clase", "Pícaro"], ["Nacionalidad", "Reino de la Roca"], ["Residencia", "Colina de Plata"], ["Cargo", "Comerciante y administrador de su casa"], ["Bestias", "Una bandada de pavos reales y un gato naranja"]], "attrs": {"fuerza": 8, "destreza": 14, "constitucion": 10, "inteligencia": 18, "sabiduria": 12, "carisma": 16}, "about": ["Delgado, de ojos ámbar y pelo entre castaño y rubio. Como segundo hermano no iba a heredar, así que encontró su lugar en los negocios y se encargó de aumentar la fortuna familiar. A los 18 años perdió el ojo izquierdo en una justa y lo reemplazó por una esfera de lapislázuli. Cree que su rostro quedó peor de lo que está, y por eso usa máscara y exagera sus modales. Es estoico y excéntrico a la vez, adora la magia aunque no la tenga, y cuando se ríe de verdad suena como un pavo real."], "strong": "números, tratos y registros son su verdadero campo de batalla.", "weak": "es delgado y no está hecho para intercambiar golpes.", "skill": ["Buena inversión", "Deja un hueco en su guardia a propósito para que el rival ataque donde él quiere. Esquiva y cobra. Si calcula mal, el golpe se lo lleva él."], "gear": [["Lanza", "de caballería si va montado, o una más corta a pie."], ["Escudo", "con el pavo real de los Serrett. Cubre el lado izquierdo, donde no ve."], ["Arco", "para mantener la distancia."], ["En duelo", "lanza y escudo."], ["Armadura", "ligera, de cuero y malla en verde con detalles de plata, y la máscara que casi nunca se quita."]], "fight": ["Con modales exagerados y sin perder la calma. Esquiva, mantiene la distancia y deja que el otro crea que va ganando."], "best": "inteligencia", "worst": "fuerza", "house": "Serrett", "cls": "Pícaro", "focus": "40% 20%", "image": "", "w": 706, "h": 1000},
  {"id": "gareth-gardener", "name": "Gareth Gardener", "epithet": "El Roble de Altojardín", "info": [["Edad", "24 años"], ["Género", "Masculino"], ["Casa", "Gardener"], ["Clase", "Paladín"], ["Nacionalidad", "Dominio"], ["Residencia", "Altojardín"], ["Cargo", "Rey del Dominio y señor de Altojardín"], ["Bestias", "Alaverde, grifo"]], "attrs": {"fuerza": 14, "destreza": 8, "constitucion": 18, "inteligencia": 12, "sabiduria": 10, "carisma": 16}, "about": ["Atlético, de pelo castaño claro y ojos avellana, con una pequeña cicatriz en la frente. Perdió a su madre, Florence Redwyne, siendo niño. Cuando la enfermedad fue debilitando a su padre, el rey Gerold, Gareth asumió cada vez más responsabilidades, y sus diferencias terminaron en una rebelión. Gerold murió durante el conflicto y Gareth subió al trono. Es buen líder, estratega y diplomático, y entrena junto a sus soldados. Le gustan los jardines y las cosas sencillas, lejos de la corte, y conserva un recuerdo de su madre."], "strong": "aguanta, resiste y no cae, como el árbol de su apodo.", "weak": "pelea plantado en su sitio, y un rival rápido puede rodearlo.", "skill": ["Echar raíces", "Cuando se planta, nadie lo mueve, lo derriba ni le rompe la postura. Pero no puede perseguir a nadie, y las flechas lo encuentran quieto."], "gear": [["Verdantia", "espada de acero valyrio de los Gardener. La usa con técnica limpia, sin adornos."], ["Daga de acero", "para cuando el rival se pega demasiado."], ["Armadura", "completa, con detalles verdes y la mano verde de los Gardener en el pecho. Material por definir, sujeto a aprobación del staff."]], "fight": ["Firme y con paciencia. Se planta delante de los suyos, deja que el otro se estrelle contra su defensa y responde con golpes seguros."], "best": "constitucion", "worst": "destreza", "house": "Gardener", "cls": "Paladín", "focus": "46% 0%", "image": "", "w": 900, "h": 985},
  {"id": "ceryse-gardener", "name": "Ceryse Gardener", "epithet": "La Princesa de las Rosas", "info": [["Edad", "18 años"], ["Género", "Femenino"], ["Casa", "Gardener"], ["Clase", "Explorador"], ["Nacionalidad", "Dominio"], ["Residencia", "Altojardín"], ["Cargo", "Princesa del Dominio"], ["Bestias", "Su perro, regalo de Gareth"]], "attrs": {"fuerza": 9, "destreza": 8, "constitucion": 13, "inteligencia": 16, "sabiduria": 14, "carisma": 18}, "about": ["Hermana menor de Gareth, de pelo castaño claro y ojos avellana. Creció recibiendo toda clase de atenciones, y se nota: es caprichosa, presumida y no acepta un no por respuesta. Viste con telas lujosas, bordados y tocados elaborados, y le molesta cualquier imperfección. Es mala para casi todas las labores que le enseñan, sobre todo porque se aburre. Lleva a todas partes al perro que su hermano le regaló al cumplir los dieciséis. Perdió a su madre y, durante la rebelión, también a su padre."], "strong": "está acostumbrada a que la atiendan y sabe conseguir lo que quiere.", "weak": "es torpe con las manos y no tiene paciencia para aprender lo que le cuesta.", "skill": ["¡A él!", "A su orden, su perro muerde la capa o la bota del enemigo y no lo suelta mientras ella se aleja. Sin el perro, no sabe defenderse."], "gear": [["Zarza", "daga pequeña con rosas grabadas, regalo de Gareth (propuesta, porque su ficha no trae armas). Es más adorno que arma."], ["Armadura", "ninguna. Se negaría a ponerse algo que le arruine el vestido."]], "fight": ["No pelea. Da órdenes, se esconde detrás de alguien y confía en que su perro, los guardias o su hermano lo resuelvan."], "best": "carisma", "worst": "destreza", "house": "Gardener", "cls": "Explorador", "focus": "50% 30%", "image": "", "w": 540, "h": 720},
  {"id": "lucian-hightower", "name": "Lucian Hightower", "epithet": "La Luz Temprana", "info": [["Edad", "22 años"], ["Género", "Masculino"], ["Casa", "Hightower"], ["Clase", "Paladín"], ["Nacionalidad", "Dominio"], ["Residencia", "Antigua"], ["Cargo", "Lord autónomo de Antigua y del Faro del Sur"], ["Bestias", "Lucero, palafrén"]], "attrs": {"fuerza": 14, "destreza": 16, "constitucion": 14, "inteligencia": 10, "sabiduria": 12, "carisma": 12}, "about": ["Alto y espigado, de pelo marrón rojizo y ojos gris claro. Gobierna Antigua siendo muy joven. Es hijo de Denys Hightower y de Lady Cassana Gardener, así que tiene sangre de la casa real del Dominio. Destaca como espadachín, con un estilo fluido y defensivo, y monta muy bien. Sabe lo básico de historia, heráldica y comercio marítimo, lo suficiente para no quedar mal, aunque todavía está aprendiendo a ser lord. Viste de plateado con detalles verde oscuro."], "strong": "su esgrima es fluida y casi no deja huecos.", "weak": "solo conoce lo básico, y un rival astuto lo puede engañar con un buen plan.", "skill": ["Guardia del Faro", "Desvía en el último instante golpes que ya parecían certeros. Es defensa pura: le cuesta terreno y casi nunca toma la iniciativa."], "gear": [["Vigilancia", "espada larga de acero valyrio de la Casa Hightower. La usa con movimientos amplios y continuos."], ["Armadura", "completa, de acero plateado con detalles verde oscuro y la torre blanca coronada en llamas."]], "fight": ["Sereno y paciente. Deja que el otro ataque, desvía, gira y responde corto."], "best": "destreza", "worst": "inteligencia", "house": "Hightower", "cls": "Paladín", "focus": "50% 15%", "image": "", "w": 864, "h": 1152},
  {"id": "alice-hightower", "name": "Alice Hightower", "epithet": "La Devota", "info": [["Edad", "18 años"], ["Género", "Femenino"], ["Casa", "Hightower"], ["Clase", "Paladín"], ["Nacionalidad", "Dominense"], ["Residencia", "La Torre Alta, en Antigua"], ["Cargo", "Dama de la Casa Hightower"], ["Bestias", "Ninguna"]], "attrs": {"fuerza": 8, "destreza": 18, "constitucion": 11, "inteligencia": 16, "sabiduria": 15, "carisma": 10}, "about": ["Dama de la Casa Hightower, de la Torre Alta de Antigua. Corre muy rápido, esquiva con facilidad y sobre un caballo se transforma. En sueños es un caballero que cabalga hacia la batalla sin miedo; despierta, nunca ha levantado un arma."], "strong": "corre muy rápido, esquiva con facilidad y sobre un caballo se transforma.", "weak": "es menuda y frágil, y nunca ha levantado un arma despierta.", "skill": ["Como en el sueño", "Si lastiman a alguien que quiere, su cuerpo recuerda lo que hace en sueños: deja de temblar y se mueve como el caballero que cabalga hacia la batalla sin miedo. Dura solo un instante. Cuando vuelve en sí, se mira las manos, se paraliza y rompe a llorar."], "gear": [["Espada de entrenamiento", "corta, sin nombre ni adornos. No es suya: es la que toma sin pensarlo cuando el sueño la alcanza despierta (propuesta, porque su ficha dice que no tiene armas)."], ["Armadura", "ninguna. Vestido blanco con detalles verdes, y quizá un gambesón por encima, bordado por ella."]], "fight": ["No pelea. Corre, se esconde y casi nunca la encuentran, como en sus juegos de escondidas. Solo da un paso al frente si lastiman a alguien que quiere."], "best": "destreza", "worst": "fuerza", "house": "Hightower", "cls": "Paladín", "focus": "46% 12%", "image": "", "w": 735, "h": 790},
  {"id": "mace-hightower", "name": "Mace Hightower", "epithet": "El Vigía del Faro", "info": [["Edad", "21 años"], ["Género", "Masculino"], ["Casa", "Hightower"], ["Clase", "Pícaro"], ["Nacionalidad", "Dominense"], ["Residencia", "El Faro, en Antigua"], ["Cargo", "Maestro de espías de la Casa Hightower"], ["Bestias", "Ninguna"]], "attrs": {"fuerza": 11, "destreza": 14, "constitucion": 8, "inteligencia": 17, "sabiduria": 12, "carisma": 16}, "about": ["Maestro de espías de la Casa Hightower, en El Faro. Es grande, pero nunca ha aguantado una pelea de verdad: desde niño prefirió que otros pelearan por él. Lee incluso en las reuniones."], "strong": "sabe cosas que nadie más sabe y lee incluso en las reuniones.", "weak": "es grande, pero nunca ha aguantado una pelea de verdad.", "skill": ["El veneno más dulce", "No espera al combate para empezarlo. Antes de pelear, con una copa compartida, un brindis o una conversación amable, ya envenenó a su rival, que entra débil y sin saberlo. Necesita acercarse antes del duelo, y no sirve contra quien no acepta nada de sus manos ni en una pelea que estalla de sorpresa."], "gear": [["Arco", "largo, de tejo. Nunca ha perdido en arquería y es su verdadera arma."], ["Cuchillo", "corto y discreto, escondido en la manga, para quien logre acercarse."], ["En duelo", "el arco y el cuchillo de la manga."], ["Armadura", "ninguna visible. Jubón negro de corte dominense, reforzado por dentro con cuero."]], "fight": ["Lo menos posible. Mantiene la distancia, dispara y deja que el veneno haga el resto. Si lo alcanzan, miente, finge rendirse o negocia."], "best": "inteligencia", "worst": "constitucion", "house": "Hightower", "cls": "Pícaro", "focus": "45% 15%", "image": "", "w": 900, "h": 1073},
  {"id": "boros-durrandon", "name": "Boros Durrandon", "epithet": "La Tormenta Rugiente", "info": [["Edad", "32 años"], ["Género", "Masculino"], ["Casa", "Durrandon"], ["Clase", "Guerrero"], ["Nacionalidad", "Tierras de la Tormenta"], ["Residencia", "Bastión de Tormentas"], ["Cargo", "Rey de la Tormenta"], ["Bestias", "Vindskeri, grifo"]], "attrs": {"fuerza": 18, "destreza": 12, "constitucion": 16, "inteligencia": 8, "sabiduria": 10, "carisma": 14}, "about": ["Enorme, de hombros anchos, pelo negro y ojos azules. Es risueño, le gustan los torneos, los pasteles de manzana y beber disfrazado en las tabernas con sus hombres. Perdió a sus padres en la Bahía de los Naufragios siendo niño, y por eso todavía les tiene recelo a los barcos. Lo crio el maestre Samwell. Fue escudero a los 10 años y caballero a los 14, y a los 18 frenó una invasión dorniense, en la que mató en combate a Lord Doran Manwoody y a Lord Maron Blackmont. Desde entonces defiende su frontera y construye caminos para su pueblo."], "strong": "mide casi dos metros y pelea con hacha.", "weak": "los libros nunca fueron lo suyo; lo que sabe de la guerra lo aprendió peleando.", "skill": ["Después del rayo, el trueno", "Aguanta el golpe sin retroceder y responde con un hachazo capaz de derribar a un hombre. Siempre le cuesta una herida, y en un barco su viejo miedo le quita firmeza."], "gear": [["Storma brjótr", "hacha de guerra de acero valyrio, a dos manos, con golpes que rompen escudos y guardias."], ["Armadura", "cota de malla y placas oscuras sobre su gambesón negro y amarillo, con el ciervo coronado en el pecho."]], "fight": ["Como en los torneos: busca al rival más fuerte y lo reta de frente. Aguanta, acorta la distancia y termina con un solo golpe bien puesto."], "best": "fuerza", "worst": "inteligencia", "house": "Durrandon", "cls": "Guerrero", "focus": "62% 0%", "image": "", "w": 736, "h": 863},
  {"id": "isabella-durrandon", "name": "Isabella Durrandon", "epithet": "La Tormenta Indómita", "info": [["Edad", "23 años"], ["Género", "Femenino"], ["Casa", "Durrandon"], ["Clase", "Pícaro"], ["Nacionalidad", "Tierras de la Tormenta"], ["Residencia", "Bastión de Tormentas"], ["Cargo", "Princesa de las Tierras de la Tormenta y guerrera"], ["Bestias", "Ninguna por el momento"]], "attrs": {"fuerza": 8, "destreza": 17, "constitucion": 12, "inteligencia": 11, "sabiduria": 15, "carisma": 15}, "about": ["Delgada y ágil, de pelo castaño oscuro con mechones desteñidos y mirada penetrante. Sus padres murieron cuando ella acababa de nacer, así que solo los conoce por lo que otros le contaron. Es terca, orgullosa y de lengua afilada: no acepta órdenes sin cuestionarlas y detesta que la subestimen. Se escapa de las obligaciones de la corte para recorrer a caballo los alrededores del castillo. Discute mucho con su hermano Boros, pero lo quiere y lo respeta, y no permitiría que nadie le hiciera daño. Detrás de esa actitud es leal y más sensible de lo que deja ver."], "strong": "es ligera, ágil y rápida con la daga.", "weak": "no puede ganar un choque de frente contra alguien más grande.", "skill": ["Error tuyo", "Deja que la crean débil. Amaga con la espada corta, se mete en la guardia y clava la daga en el hueco de la armadura. Quien ya le conoce el truco no cae."], "gear": [["Espada corta", "la de sus entrenamientos, para desviar y amagar."], ["Daga", "de empuñadura oscura. Es la que de verdad hay que vigilar."], ["Armadura", "cuero negro reforzado con malla ligera, detalles dorados, botas de montar y capa oscura."]], "fight": ["No se queda quieta ni choca de frente. Provoca, esquiva, lee las intenciones del otro y entra cuando se confía."], "best": "destreza", "worst": "fuerza", "house": "Durrandon", "cls": "Pícaro", "focus": "50% 30%", "image": "", "w": 448, "h": 597},
  {"id": "tyene-nymeros-martell", "name": "Tyene Nymeros Martell", "epithet": "", "info": [["Edad", "20 años"], ["Género", "Femenino"], ["Casa", "Nymeros Martell"], ["Clase", "Explorador"], ["Nacionalidad", "Dorniense"], ["Residencia", "Lanza del Sol"], ["Cargo", "Princesa de Dorne y señora de Lanza del Sol"], ["Bestias", "Ninguna"]], "attrs": {"fuerza": 12, "destreza": 16, "constitucion": 14, "inteligencia": 15, "sabiduria": 8, "carisma": 13}, "about": ["Alta, de piel oscura, ojos color miel y pelo café oscuro. Es nieta de Nymeria y Mors Martell, y su padre llegó a Dorne siendo un niño, entre los rhoynar. Admira a su abuela, pero no deja de preguntarse por qué quemó los diez mil barcos, y sueña con recuperar las ciudades perdidas de su pueblo. Los venenos son su especialidad: conoce dosis y antídotos, y un accidente con uno le dio visiones que quiere volver a estudiar. Le encanta bailar. Está orgullosa de ser princesa, aunque a veces quisiera dejarlo todo, comprar un barco y salir a cazar bestias."], "strong": "entrena con lanza y espada desde niña, en pleno desierto.", "weak": "la curiosidad le gana, y prueba cosas peligrosas sin pensar en lo que puede pasar.", "skill": ["Pies de arena", "Su lanza lleva un veneno que adormece las piernas y deja al rival clavado en su sitio. Solo funciona si logra cortar piel."], "gear": [["Lanza de Nymeria", "herencia de su abuela. Larga, ligera y rápida."], ["Espada curva", "ancha, de acero, forjada cuando la nombraron princesa."], ["Armadura", "ligera, al estilo rhoynar, con discos de cobre cosidos sobre telas livianas."]], "fight": ["Como si bailara. Gira alrededor del rival, lo hiere desde lejos y, cuando las piernas no le responden, ataca donde no la alcanza."], "best": "destreza", "worst": "sabiduria", "house": "Martell", "cls": "Explorador", "focus": "50% 8%", "image": "", "w": 736, "h": 952},
  {"id": "danica-dayne-nymeros-martell", "name": "Danica Dayne Nymeros Martell", "epithet": "La Dama Felina", "info": [["Edad", "20 años"], ["Género", "Femenino"], ["Casa", "Nymeros Martell"], ["Clase", "Pícaro"], ["Nacionalidad", "Dorniense"], ["Residencia", "Lanza del Sol"], ["Cargo", "Dama de compañía de la princesa Tyene"], ["Bestias", "Ninguna"]], "attrs": {"fuerza": 9, "destreza": 17, "constitucion": 10, "inteligencia": 13, "sabiduria": 14, "carisma": 15}, "about": ["Dama de compañía de la princesa Tyene en Lanza del Sol. La llaman la Dama Felina porque juega con su rival como una gata con su presa."], "strong": "pelea como baila, con equilibrio, velocidad y movimientos difíciles de seguir.", "weak": "si un rival más grande la agarra o la obliga a forcejear, lleva las de perder.", "skill": ["Zarpazo", "Desde lejos le enreda el látigo en la muñeca o el tobillo, tira para sacarlo de su postura y, cuando lo tiene cerca y desequilibrado, entra con la daga. Necesita espacio para que el látigo trabaje. Si el rival es más fuerte y aguanta el tirón, puede arrastrarla a ella o quitarle el látigo."], "gear": [["Látigo y daga", "sus armas de combate de siempre. El látigo, de cuero trenzado, mantiene la distancia, enreda y desarma. La daga, fina y curva, remata cuando el rival está cerca."], ["Dos espadas", "su otra opción de combate, al estilo de los Dayne. Elige con cuál pelea antes del duelo."], ["Veneno y antídoto", "siempre los lleva encima. Con el veneno unta sus armas y el antídoto lo guarda para ella."], ["Arco", "de aurocorazón de las Islas del Verano. Lo usa para cazar y practicar."], ["Armadura", "ligera. Cuero negro con detalles plateados bajo sedas dornienses, pensado para moverse y bailar sin estorbo."]], "fight": ["Como una danza. Gira, se escurre, provoca y nunca se queda quieta. Mantiene al rival lejos con el látigo y solo se acerca cuando ya está a su merced."], "best": "destreza", "worst": "fuerza", "house": "Martell", "cls": "Pícaro", "focus": "52% 28%", "image": "", "w": 900, "h": 1072},
  {"id": "aella-dayne", "name": "Aella Dayne", "epithet": "", "info": [["Edad", "26 años"], ["Género", "Femenino"], ["Casa", "Dayne"], ["Clase", "Pícaro"], ["Nacionalidad", "Dorniense"], ["Residencia", "Campoestrella"], ["Cargo", "Señora de Campoestrella"], ["Bestias", "Rakko, serpiente de arena"]], "attrs": {"fuerza": 8, "destreza": 14, "constitucion": 11, "inteligencia": 18, "sabiduria": 14, "carisma": 13}, "about": ["Delgada, de pelo negro ligeramente rizado y ojos lilas. Fue la única hija de sus padres, muy deseada, y creció consentida entre septas y el maestre Alyn, que le enseñó a usar las hierbas. Con el tiempo descubrió que preparar venenos le gustaba todavía más. A los 21 años quedó al frente de Campoestrella, cuando una enfermedad mató a sus padres en un barco rumbo a Lys. Le encanta viajar, pero les teme a los barcos, y detesta el frío desde que enfermó camino a Invernalia. Su mascota es una serpiente de arena, y su prima Nymeria la acompaña como copera y consejera."], "strong": "conoce hierbas, remedios y venenos mejor que muchos maestres.", "weak": "no ganaría un choque directo contra casi nadie.", "skill": ["La mordida de Rakko", "Un corte de su daga basta para que su veneno debilite poco a poco al rival. Tiene que acercarse, y contra una armadura completa debe encontrar una junta."], "gear": [["Albor", "el legendario mandoble de los Dayne, forjado con el metal de una estrella caída. Lo custodia, pero no está entrenada para dominarlo."], ["Daga", "curva y ligera, untada con su veneno."], ["Armadura", "peto ligero de escamas bajo sedas dornienses en lila y blanco."]], "fight": ["No busca ganar por fuerza. Conversa, distrae, hace un corte pequeño y espera a que el veneno trabaje por ella."], "best": "inteligencia", "worst": "fuerza", "house": "Dayne", "cls": "Pícaro", "focus": "50% 20%", "image": "", "w": 249, "h": 332},
  {"id": "nymeria-dayne", "name": "Nymeria Dayne", "epithet": "", "info": [["Edad", "21 años"], ["Género", "Femenino"], ["Casa", "Dayne"], ["Clase", "Monje"], ["Nacionalidad", "Dorniense"], ["Residencia", "Campoestrella"], ["Cargo", "Copera y consejera de Aella Dayne"], ["Bestias", "Ninguna"]], "attrs": {"fuerza": 11, "destreza": 15, "constitucion": 12, "inteligencia": 14, "sabiduria": 17, "carisma": 9}, "about": ["De piel bronceada, con pecas, pelo negro rizado y ojos violeta que parecen cambiar de brillo según su ánimo. Su familia la envió a Campoestrella para servir, aconsejar y aprender de su prima Aella. Su mirada serena y observadora resulta demasiado seria para algunos, pero con la gente que quiere es muy distinta y le encanta hacerla reír. Conoce bien la historia de Poniente y de sus casas, y colabora en los asuntos políticos. Pinta, borda, caza con arco y maneja la espada ligera. Suele vestir de morado con joyas doradas."], "strong": "observa cada gesto y descubre lo que la gente va a hacer.", "weak": "es reservada y seria, y a quien no la conoce le cuesta confiar en ella.", "skill": ["Ya te vi", "Lee gestos y miradas, y sabe lo que harán antes de que lo hagan. Necesita ver bien a su rival; de noche o entre el humo, pelea a ciegas."], "gear": [["Espada ligera", "delgada y rápida, para cortes cortos y precisos."], ["Arco", "el que usa para cazar, para empezar el combate desde lejos."], ["Armadura", "ninguna. Ropa dorniense ligera en morado, con brazales de cuero y detalles dorados."]], "fight": ["Callada y con economía de movimientos. Observa primero, esquiva por poco y responde donde el otro dejó el hueco."], "best": "sabiduria", "worst": "carisma", "house": "Dayne", "cls": "Monje", "focus": "50% 0%", "image": "", "w": 900, "h": 1080}
];

// Una ruptura por cada diez niveles. El décimo punto se gana en el nivel 100.
const maxLevel = 100;
const breakLevels = Array.from({length: maxLevel / 10}, (_, i) => (i + 1) * 10);
const attributes = {
  fuerza: 'Fuerza', destreza: 'Destreza', constitucion: 'Constitución',
  inteligencia: 'Inteligencia', sabiduria: 'Sabiduría', carisma: 'Carisma'
};
const hitDie = {'Bárbaro': 12, 'Guerrero': 10, 'Paladín': 10, 'Explorador': 10, 'Monje': 8, 'Pícaro': 8};
// Experiencia total para llegar a cada nivel, y experiencia de una jornada completa en cada nivel.
const levelXp = [0, 300, 900, 2700, 6500, 14000, 23000, 34000, 48000, 64000, 85000, 100000, 120000, 140000, 165000, 195000, 225000, 265000, 305000, 355000];
const dayXp = [300, 600, 1200, 1700, 3500, 4000, 5000, 6000, 7500, 9000, 10500, 11500, 13500, 15000, 18000, 20000, 25000, 27000, 30000, 40000];
// Se mantienen los umbrales originales y el ritmo del tramo de 19 a 20.
while (levelXp.length < maxLevel) {
  levelXp.push(levelXp.at(-1) + 50000);
  dayXp.push(40000);
}
// Parte de la jornada que vale una incursión. Cambia estos números para que se suba más rápido o más lento.
// Nivel, días reales, poder pedido, oro por victoria y multiplicador de la probabilidad de bestia.
const difficulties = {
  facil: {name: 'Fácil', share: .25, level: 1, days: 1, power: 50, gold: 1500, odds: .25},
  media: {name: 'Medio', share: .5, level: 2, days: 2, power: 100, gold: 3000, odds: .6},
  normal: {name: 'Normal', share: .625, level: 3, days: 3, power: 200, gold: 6000, odds: 1},
  dificil: {name: 'Difícil', share: .75, level: 4, days: 4, power: 500, gold: 12000, odds: 1.5},
  mortal: {name: 'Mortal', share: 1, level: 5, days: 5, power: 1000, gold: 20000, odds: 2}
};
// Poder pedido en Normal según lo valiosos que son los premios de cada misión.
// Las demás dificultades lo multiplican: Fácil ÷2, Medio ÷1.5, Difícil ×1.5 y Mortal ×2.
// 100,000 de oro en tropas dan para pelear en Normal de igual a igual.
const missionPower = {muro:4200, norte:3600, valle:4200, rios:3000, oeste:3600, hierro:3000, dominio:3600, tormenta:4200,
  dorne:3600, skagos:3600, sothoryos:4800, moraathis:4200, paramo:4800, valyria:5400, dothraki:3600, 'mil-islas':4200, tembloroso:4800, ocaso:3000, angosto:3000, verano:3000,
  ...settings.missionPower};
const powerScale = {facil:1/2, media:1/1.5, normal:1, dificil:1.5, mortal:2};
// Los saqueadores son bandas pequeñas: piden la mitad (1,500 en Normal) y la defensa dura 3 horas.
const defensePower = settings.defensePower ?? 1500;
const defenseHours = settings.defenseHours ?? 3;
// Todas las expediciones piden un 15 % más y pagan un 20 % más. Donde salen grifos o dragones pagan otro 25 % y la referencia es Mortal:
// la más fácil de ellas pide 18,000, la más dura 25,000 y las demás quedan entre las dos.
// Cada casa distinta a la de quien dirige el grupo sube la dificultad un 10 %.
const questRules={need:1.15,pay:1.2,rare:1.25,rareMortal:[18000,25000],bonus:{facil:1000,media:2000,normal:3000,dificil:4000,mortal:5000},house:.1,bossPay:1.3,...settings.questRules};
const isRareQuest = target => zoneBeasts(target).some(name=>rareBeasts.includes(name));
const questPay = target => missionById(target?.id) ? questRules.pay*(isRareQuest(target)?questRules.rare:1) : 1;
const questXp = target => bossById(target?.id) ? questRules.bossPay : questPay(target);
const otherHouses = heroes => Math.max(0,new Set(heroes.map(heroHouseOf).filter(Boolean)).size-1);
const rareScale = target => {
  const bases=missions.filter(isRareQuest).map(m=>missionPower[m.id]), low=Math.min(...bases), high=Math.max(...bases), [from,to]=questRules.rareMortal, base=missionPower[target.id];
  return (from+(to-from)*(high>low?(base-low)/(high-low):0))/(powerScale.mortal*base);
};
const missionNeed = (target,difficulty,others=0) => {
  const scale=missionById(target?.id)?(isRareQuest(target)?rareScale(target):questRules.need)*(1+questRules.house*others):1;
  return Math.round((missionPower[target?.id] ?? (target?.defense ? defensePower : 1500))*(powerScale[difficulty] ?? powerScale.media)*scale/10)*10;
};
// El oro de una victoria: el poder que pide la expedición más un extra por dificultad.
const questGold = (target,difficulty,others=0) => Math.round((missionNeed(target,difficulty,others)+(questRules.bonus[difficulty]??0))*(1+thinGold(target)/100)/10)*10;
const goldRange = difficulty => {
  const values=missions.map(m=>questGold(m,difficulty));
  return [Math.min(...values),Math.max(...values)];
};
const powerRange = difficulty => {
  const values=missions.map(m=>missionNeed(m,difficulty));
  return [Math.min(...values),Math.max(...values)];
};
const defeatShare = .5;
const levelAt = xp => levelXp.filter(needed => needed <= xp).length;
const number = new Intl.NumberFormat('es-PA');
const hoursText = hours => {
  const minutes=Math.round(hours*60), whole=Math.floor(minutes/60), rest=minutes%60;
  return whole && rest ? whole+' h '+rest+' min' : whole ? (whole===1?'1 hora':whole+' horas') : rest+' min';
};
const daysText = days => days<1 ? hoursText(days*24)+' IRL' : days===1 ? '1 día IRL' : days+' días IRL';
const isAttribute = key => typeof key === 'string' && Object.hasOwn(attributes, key);
// Las antiguas mejoras manuales (spent) no son decisiones de ruptura.
// Conservamos la experiencia y dejamos que el jugador elija los hitos ya ganados.
function progressAt(saved) {
  const xp = Number.isFinite(saved.xp) ? Math.max(0, Math.round(saved.xp)) : 0;
  const level = levelAt(xp);
  const earned = Math.floor(level / 10);
  const breaks = Array.isArray(saved.breaks) ? saved.breaks.slice(0, earned).filter(isAttribute) : [];
  return {xp, level, breaks, pending: earned - breaks.length, milestone: breakLevels[breaks.length]};
}
function attributesAt(hero, {level, breaks}) {
  const attrs = {...hero.attrs};
  for (const key of Object.keys(attrs)) attrs[key] += level - 1;
  for (const key of breaks) attrs[key]++;
  return attrs;
}
function raidXp(level, difficulty, won) {
  const share = (difficulties[difficulty] || difficulties.media).share;
  return Math.round(dayXp[level - 1] * share * (won ? 1 : defeatShare));
}
const modifier = value => Math.floor((value - 10) / 2);
const signed = value => (value < 0 ? '−' : '+') + Math.abs(value);

// Coordenadas del atlas ilustrado (1536 x 1024). Cada punto es una sola misión.
const missions = [
  {id:'muro',type:'Rescate',name:'Más allá del Muro',region:'Poniente',x:223,y:147,art:0,
   title:'El cuerno en la ventisca',
   intro:'Una patrulla hizo sonar el cuerno dos veces y luego calló. Sigue las huellas de mamut hasta el paso helado y encuentra a los exploradores antes de que caiga la noche.',
   beasts:['Mamut','Gigante norteño','Hijo del Bosque','Lobo huargo','Ciervo gigante'],rare:'Vidriagón',amount:[3,5]},
  {id:'norte',type:'Rastreo y rescate',name:'El Norte',region:'Poniente',x:222,y:347,art:0,
   title:'El rastro del Bosque de Lobos',
   intro:'Una carreta yace volcada junto al río. Sigue el rastro de los lobos huargos hasta la costa y rescata a los viajeros antes de que los encuentre la banda de orcos que los persigue.',
   beasts:['Lobo huargo','Ciervo gigante','Orco']},
  {id:'valle',type:'Rescate',name:'Valle de Arryn',region:'Poniente',x:368,y:431,art:1,
   title:'El nido de las cumbres',
   intro:'Un grifo ha llevado a un vigía hasta su nido. Escala la pared al amanecer y baja con el cautivo antes de que la criatura regrese de cazar.',
   beasts:['Grifo','Dientes de sable','Orco']},
  {id:'rios',type:'Defensa',name:'Tierras de los Ríos',region:'Poniente',x:259,y:480,art:2,
   title:'El precio del vado',
   intro:'Un sátiro guerrero cobra el paso del río en piezas de oro. Atráelo a tierra firme y mantén libre el vado hasta que cruce la última carreta.',
   beasts:['Sátiro guerrero']},
  {id:'oeste',type:'Rescate',name:'Tierras del Oeste',region:'Poniente',x:184,y:570,art:4,
   title:'Los golpes bajo la mina',
   intro:'Los mineros atrapados golpean la roca para guiarte. Entra por la galería vieja y enfréntate al minotauro que custodia la salida.',
   beasts:['Grifo','Minotauro','Dientes de sable']},
  {id:'hierro',type:'Abordaje',ship:true,name:'Islas del Hierro',region:'Poniente',x:177,y:446,art:3,
   title:'La campana sumergida',
   intro:'Cada vez que suena la campana del pecio, los Profundos arrastran a otro isleño al agua. Aborda el casco durante la bajamar y corta la cadena.',
   beasts:['Los Profundos','Cancer aculeatus'],landing:true},
  {id:'dominio',type:'Defensa',name:'El Dominio',region:'Poniente',x:260,y:588,art:7,
   title:'La última siega',
   intro:'Arqueros centauros rodean los graneros y un sátiro avanza con una antorcha. Abre una salida entre los trigales y protege la cosecha.',
   beasts:['Centauro','Sátiro guerrero']},
  {id:'tormenta',type:'Reconquista',name:'Tierras de la Tormenta',region:'Poniente',x:388,y:574,art:3,
   title:'El faro de los náufragos',
   intro:'Las sirenas imitan la campana del puerto para atraer barcos al arrecife. Sube al faro, ahuyenta al grifo del tejado y vuelve a encender la hoguera.',
   beasts:['Grifo','Ciervo gigante','Sirenas']},
  {id:'dorne',type:'Reconquista',name:'Dorne',region:'Poniente',x:319,y:713,art:4,
   title:'El pozo de piedra roja',
   intro:'Una partida de orcos ha cerrado el único pozo del desfiladero. Sigue el cauce seco, burla al minotauro de la entrada y devuelve el agua a la caravana.',
   beasts:['Basilisco de arena','Escorpión gigante','Minotauro','Orco']},
  // Skagos es una isla salvaje: no tiene los asentamientos de los reinos. «late» deja igual los tiempos de los demás viajes.
  {id:'skagos',type:'Rescate',ship:true,wild:true,late:true,name:'Skagos',region:'Poniente',x:411,y:180,art:3,
   title:'Las hogueras falsas',
   intro:'Los skagosi encendieron hogueras en el acantilado y un barco de la Guardia encalló en las rocas. Desembarca de noche y saca a los marineros antes de que bajen los jinetes de unicornio.',
   beasts:['Jinete de unicornio','Lobo huargo'],rare:'Vidriagón',amount:[3,5],landing:true},
  {id:'paramo',type:'Recuperación',name:'Páramo Blanco',region:'Essos y más allá',x:294,y:58,art:5,
   title:'El corazón del glaciar',
   intro:'Un dragón de hielo duerme sobre las tiendas de una expedición perdida. Cruza las grietas, recupera el diario del capitán y escapa antes de que despierte.',
   beasts:['Dragón de hielo'],rare:'Hielo eterno'},
  {id:'valyria',type:'Búsqueda de tesoro',ship:true,name:'Valyria',region:'Essos y más allá',x:677,y:711,art:6,
   title:'Las forjas de la Perdición',
   intro:'Una fragua sigue encendida bajo las ruinas. Enfréntate a los drakes y busca los lingotes del último herrero antes de que el dragón valyrio cierre el paso.',
   beasts:['Dragón valyrio','Drake valyrio','Cocatriz valyria','Kirin valyrio','Basilisco','Zorgon'],rare:'Acero pseudo valyrio',amount:[3,7],landing:true},
  {id:'dothraki',type:'Persecución',name:'Mar Dothraki',region:'Essos y más allá',x:809,y:429,art:7,
   title:'La carrera contra el viento',
   intro:'Los centauros se llevaron la manada al amanecer. Corta su avance en la garganta del río y recupera los caballos antes de que alcancen la hierba alta.',
   beasts:['Centauro','Elefantauro','Ogro','Dientes de sable','Orco'],prize:{name:'Manada dothraki',note:'100 de caballería',tale:'100 caballos de guerra',odds:15,units:{caballeria:100}}},
  {id:'mil-islas',type:'Exploración',ship:true,name:'Mil Islas',region:'Essos y más allá',x:1051,y:227,art:3,
   title:'El templo de la marea baja',
   intro:'Durante una hora, la marea descubre una escalera tallada en el arrecife. Desciende al santuario de los Profundos y abre la cámara de las perlas antes de que entre el mar.',
   beasts:['Los Profundos','Sirenas','Kenku'],rare:'Perla negra',amount:[1,2],landing:true},
  {id:'sothoryos',type:'Exploración',ship:true,late:true,name:'Sothoryos',region:'Essos y más allá',x:930,y:905,art:9,
   title:'La ciudad que nadie habita',
   intro:'Una expedición volantina entró en las ruinas de Yeen y no volvió a salir. Abre camino por la selva, esquiva las flechas de los hombres atigrados y encuentra el diario antes de que los lagartos león huelan tu rastro.',
   beasts:['Hombre atigrado','Jinete de lagarto león','Basilisco'],prize:{name:'Ídolo de Yeen',note:'+50 % de oro',tale:'un ídolo de oro',odds:25,gold:50},landing:true},
  // Más allá de las Islas del Verano. Aquí se hace también el ritual para hablar con un muerto.
  {id:'moraathis',type:'Exploración',ship:true,late:true,name:'Moraathis',region:'Essos y más allá',x:318,y:951,art:10,
   title:'La isla de los condenados',
   intro:'En Moraathis los muertos caminan entre los vivos y nadie sabe decir quién es quién. Un barco volvió de allí sin tripulación y con las velas remendadas. Desembarca, cruza la aldea sin responder a quien te llame por tu nombre y llega al altar antes del alba.',
   beasts:['Kenku','Zorgon','Cancer aculeatus'],rare:'Perla negra',prize:{name:'Barco fantasma',note:'1 galeón de guerra',tale:'un galeón de guerra',odds:25,units:{galeon:1}},landing:true},
  {id:'tembloroso',type:'Rescate naval',ship:true,name:'Mar Tembloroso',region:'Mares',x:670,y:239,art:5,
   title:'Velas de escarcha',
   intro:'Un dragón de hielo ha congelado la flota en plena travesía. Rompe el cerco de témpanos y conduce a los supervivientes hasta aguas abiertas.',
   beasts:['Dragón de hielo','Los Profundos'],rare:'Hielo eterno',prize:{name:'Barco fantasma',note:'1 galeón de guerra',tale:'un galeón de guerra',odds:20,units:{galeon:1}}},
  {id:'ocaso',type:'Abordaje',ship:true,name:'Mar del Ocaso',region:'Mares',x:84,y:350,art:3,
   title:'El barco sin tripulación',
   intro:'Un galeón navega en círculos con todas las velas desplegadas. Abórdalo y libera el timón de las garras de los Profundos antes de que llegue al remolino.',
   beasts:['Los Profundos','Sirenas','Calamar ancla'],prize:{name:'Barco fantasma',note:'1 galeón de guerra',tale:'un galeón de guerra',odds:25,units:{galeon:1}}},
  {id:'angosto',type:'Escolta naval',ship:true,name:'Mar Angosto',region:'Mares',x:432,y:729,art:8,
   title:'Las voces de la niebla',
   intro:'Los remeros oyen a sus familiares llamarlos desde la niebla. Impide que salten al agua y guía la nave entre las rocas donde aguardan las sirenas.',
   beasts:['Sirenas','Los Profundos','Cancer aculeatus','Hipocampo'],prize:{name:'Carga de contrabando',note:'+50 % de oro',tale:'una carga de contrabando',odds:35,gold:50}},
  {id:'verano',type:'Búsqueda de tesoro',ship:true,name:'Mar del Verano',region:'Mares',x:570,y:868,art:8,
   title:'El arrecife de los espejos',
   intro:'El reflejo de una isla aparece donde ayer solo había mar. Sigue a las sirenas entre los corales y encuentra el cofre del mercader antes de que cambie la corriente.',
   beasts:['Sirenas','Los Profundos','Cancer aculeatus','Tortuga gigante'],prize:{name:'Cofre de perlas',note:'+50 % de oro',tale:'un cofre de perlas',odds:35,gold:50}}
];
const missionById = id => missions.find(m=>m.id===id);
const missionPoint = m => ({chart:'atlas',x:m.x,y:m.y});
// Probabilidad de cada bestia en nivel normal. Los demás niveles usan el multiplicador de la dificultad.
const beastOdds = {'Hijo del Bosque':14,'Hombre atigrado':14,'Jinete de unicornio':14,'Jinete de lagarto león':12,'Sátiro guerrero':18,'Orco':16,'Sirenas':15,'Los Profundos':15,'Centauro':14,'Ciervo gigante':12,'Lobo huargo':10,
  'Elefantauro':12,'Ogro':14,'Zorgon':14,'Kenku':16,'Cancer aculeatus':16,
  'Dientes de sable':9,'Minotauro':16,'Gigante norteño':10,'Mamut':8,'Basilisco':8,'Basilisco de arena':5,'Escorpión gigante':6,
  'Cocatriz valyria':8,'Kirin valyrio':24,'Drake valyrio':4,'Hipocampo':10,'Calamar ancla':6,'Tortuga gigante':5};
// Grifos y dragones tienen su propia escala, de fácil a mortal.
const rareOdds = {facil:.4,media:.9,normal:1.5,dificil:8.25,mortal:15};
const rareBeasts = ['Grifo','Dragón valyrio','Dragón de hielo'];
const zoneOdds = {norte:{'Lobo huargo':3}};
const materialOdds = settings.page?.materialOdds ?? 15;
// Reclutables como ejército: tienen al menos un asentamiento en cada reino de Poniente.
// Los gigantes son la excepción y solo viven más allá del Muro.
const recruits = ['Minotauro','Orco','Centauro','Sátiro guerrero'];
// Cuando sale una especie reclutable llegan de 1 a 5. En lo fácil casi nunca pasan de 2. En Mortal salen todas seguro, de 1 a 7.
const recruitCounts = {facil:[70,25,3,1.5,.5],media:[55,33,8,3,1],normal:[40,35,15,7,3],dificil:[25,30,22,14,9],mortal:[12,16,20,19,15,10,8],...settings.recruitCounts};
function recruitAmount(difficulty,luck){
  let left=luck*100;
  const counts=recruitCounts[difficulty]||recruitCounts.normal;
  for(const [i,share] of counts.entries())if((left-=share)<0)return i+1;
  return counts.length;
}
const isKingdom = m => m.region==='Poniente' && m.id!=='muro' && !m.wild;
const zoneBeasts = m => settings.zones?.[m.id]?.beasts || (isKingdom(m) ? [...new Set([...m.beasts,...recruits])] : m.beasts);
// Un destino con menos de 4 criaturas lo compensa: por cada una que falta, más oro y más probabilidad de su material.
// Los viajes por mar fuera de los reinos cuentan hasta 5 criaturas y pagan más por cada una que falta.
const thinRules={full:4,gold:10,material:10,seaFull:5,seaGold:15,...settings.thin};
const farSea = m => !!m.ship && !isKingdom(m);
const thinOf = m => missions.includes(m) ? Math.max(0,(farSea(m)?thinRules.seaFull:thinRules.full)-zoneBeasts(m).length) : 0;
const thinGold = m => thinOf(m)*(farSea(m)?thinRules.seaGold:thinRules.gold);
const materialChance = m => Math.min(100,materialOdds+thinRules.material*thinOf(m));
// Las expediciones dan un 50 % más de probabilidad de bestias que en la tabla base.
const lootRate = 1.5;
function beastChance(mission,beast,difficulty) {
  if(rareBeasts.includes(beast)) return rareOdds[difficulty];
  if(difficulty==='mortal' && isRecruit(beast)) return 100;
  return Math.round((zoneOdds[mission.id]?.[beast] ?? beastOdds[beast]) * difficulties[difficulty].odds * lootRate * 10)/10;
}
// Un mismo catálogo para las fichas, los precios de compra y el inventario.
const shopGroups = (() => {
  const groups = {
    comun:      {title:'Común', label:'comunes', chance:59, items:[]},
    raro:       {title:'Raro', label:'raros', chance:28, items:[]},
    epico:      {title:'Épico', label:'épicos', chance:10, items:[]},
    legendario: {title:'Legendario', label:'legendarios', chance:2, items:[]},
    mistico:    {title:'Místico', label:'místico', chance:1, items:[]}
  };
  function add(group, icon, name, effect, gold, priceType='Estimado') {
    const id = group + '-' + icon;
    groups[group].items.push({id, rarity:group, icon, name, effect, gold, priceType});
  }
  // Cada fila mantiene el orden del catálogo y los identificadores de las ofertas guardadas.
  // El sello se deja al mínimo para que la bonificación en Mortal supere su coste.
  for (const [group, extraGold, xp, bait, days, power, price] of [
    ['comun',       10,  25, 1.25, 1, 10, {seal:1000,  scroll:1700,  bait:1200,  travel:1900,  potion:1400,  banner:1500,  hull:1100}],
    ['raro',        15,  50, 1.5,  2, 20, {seal:2000,  scroll:3900,  bait:2700,  travel:4500,  potion:3200,  banner:3500,  hull:2200}],
    ['epico',      30, 100, 2,    3, 35, {seal:5000,  scroll:8250,  bait:6000,  travel:9000,  potion:7000,  banner:7750,  hull:5500}],
    ['legendario', 60, 200, 2.5,  4, 50, {seal:10000, scroll:16500, bait:12000, travel:18000, potion:14000, banner:15500, hull:11000}]
  ]) {
    add(group, 'shop-seal', 'Sello de mercader', '+' + extraGold + ' % de oro.', price.seal, 'Mínimo');
    add(group, 'scroll', 'Crónica de maestre', '+' + xp + ' % de experiencia.', price.scroll);
    add(group, 'paw', 'Cebo de caza', 'Multiplica por ' + bait + ' la probabilidad de conseguir bestias normales.', price.bait);
    add(group, 'shop-rations', 'Raciones de viaje', 'La ida y el regreso son un ' + 15*days + ' % más rápidos.', price.travel);
    add(group, 'shop-potion', 'Brebaje de combate', '+' + power + ' % al poder del héroe.', price.potion);
    add(group, 'banner', 'Estandarte de guerra', '+' + power + ' % al poder del ejército.', price.banner);
    add(group, 'shop-hull', 'Casco reforzado', '+' + power + ' % al poder naval en misiones con barco.', price.hull);
  }
  add('comun', 'book', 'Diario de campaña', 'Si pierdes, recibes toda la experiencia.', 1300);
  add('raro', 'shop-pick', 'Pico de minero', 'Eleva al 30 % la probabilidad de obtener vidriagón, hielo eterno o perla negra en su zona.', 4200);
  add('raro', 'shop-ship', 'Barco alquilado', 'Cuenta como el barco que exige la misión.', 3000);
  add('raro', 'helm', 'Escudero leal', 'Si el héroe cae, conserva su equipo.', 2500);
  add('raro', 'shop-retreat', 'Orden de retirada', 'Si el héroe o el ejército llega al 50 % de vida, se retiran automáticamente con lo conseguido.', 4000);
  add('epico', 'shop-scorpion', 'Escorpiones', '+30 % de daño. Contra grifos y dragones, +60 %.', 9500);
  add('epico', 'shop-ram', 'Espolón de hierro', '+30 % de daño en misiones con barco.', 6500);
  add('epico', 'shop-fire', 'Fuego valyrio', 'Quita 250 de vida a un jefe (500 de poder pedido). Máximo 2 por pelea.', 8750);
  add('epico', 'shop-map', 'Mapa de las forjas', 'Eleva al 25 % la probabilidad de conseguir acero en Valyria.', 5000, 'Fijo');
  add('epico', 'shop-claw', 'Reclamo de bestias', 'Multiplica por 5 la probabilidad de conseguir grifos o dragones.', 7500, 'Fijo');
  add('legendario', 'shop-map', 'Mapa de las forjas', 'Eleva al 50 % la probabilidad de conseguir acero en Valyria.', 10000, 'Fijo');
  add('legendario', 'shop-claw', 'Reclamo de bestias', 'Multiplica por 10 la probabilidad de conseguir grifos o dragones, hasta un 75 %.', 15000, 'Fijo');
  add('legendario', 'shop-revive', 'Beso de fuego', 'Si el héroe cae, se levanta con su equipo.', 19500);
  add('legendario', 'shop-heart', 'Trofeo del alfa', 'Si vencen a un jefe y a tu casa no le toca un corazón de alfa, consigues uno. Solo se gasta si hizo falta.', 25000, 'Fijo');
  add('mistico', 'shop-horn', 'Cuerno ancestral', 'Garantiza una bestia a tu elección en dificultad difícil o mortal.', 50000, 'Fijo');
  // Comida: se da desde el establo antes de salir y cuenta en la siguiente expedición de esa bestia.
  for (const [group, xp, price] of [['comun',25,1500],['raro',50,2800],['epico',75,4000],['legendario',100,6000]])
    add(group, 'shop-food', 'Comida de bestia mitológica', 'Tu bestia gana +' + xp + ' % de experiencia en su próxima expedición.', price);

  return groups;
})();
// La comida mística ya no se vende. Quien la tenga guardada todavía puede usarla.
const shopItems = [...Object.values(shopGroups).flatMap(group => group.items),
  {id:'mistico-shop-food',rarity:'mistico',icon:'shop-food',name:'Comida de bestia mitológica',effect:'Tu bestia gana +100 % de experiencia en su próxima expedición.',gold:30000,priceType:'Fijo',disabled:true,retired:true},
  // No entra en las ofertas del día: se vende siempre en la ficha del Wyrm.
  {id:'mistico-shop-oath',rarity:'mistico',icon:'heart',name:'Juramento del cazador',effect:'Si vencen al Wyrm y no te toca su corazón, consigues uno. Solo se gasta si hizo falta.',gold:50000,priceType:'En la ficha del Wyrm',exclusive:true},
  {id:'comun-shop-goat',rarity:'comun',icon:'shop-goat',name:'Semental cabrío sano',effect:'Ofrenda para el ritual de Moraathis. Se piden tres.',gold:1500,priceType:'En la ficha de Moraathis',exclusive:true}];
const riteRules={goat:'comun-shop-goat',goats:3,who:60,ask:500};
const shopItem = id => shopItems.find(item => item.id === id);

// Herrero valyrio: tres tiers de acero y lo que se hace con cada uno. «makes» va al inventario de la casa.
const steel = {pseudo:'Acero pseudo valyrio',normal:'Acero valyrio normal',supreme:'Acero valyrio supremo'};
const alphaHeart = 'Corazón de alfa';
const tiers = [
  {name:'Pseudo valyria',steel:steel.pseudo,about:'No es tan pura como la normal. Es acero valyrio sin procesar del todo, el que se consigue en las expediciones a Valyria.',recipes:[
    {id:'arma-1',makes:'Arma pseudo valyria',group:'gear',cost:{[steel.pseudo]:12}},
    {id:'armadura-1',makes:'Armadura pseudo valyria',group:'gear',cost:{[steel.pseudo]:24}}]},
  {name:'Normal',steel:steel.normal,about:'Acero valyrio ya procesado por el herrero.',recipes:[
    {id:'acero-2',makes:steel.normal,amount:2,group:'materials',cost:{[steel.pseudo]:12}},
    {id:'arma-2',makes:'Arma valyria',group:'gear',cost:{[steel.normal]:5}},
    {id:'armadura-2',makes:'Armadura valyria',group:'gear',cost:{[steel.normal]:10}}]},
  {name:'Suprema',steel:steel.supreme,about:'Acero valyrio fortalecido con magia de sangre. Sus armas y armaduras piden además un corazón de alfa.',recipes:[
    {id:'acero-3',makes:steel.supreme,amount:2,group:'materials',cost:{[steel.normal]:10}},
    {id:'arma-3',makes:'Arma suprema valyria',group:'gear',cost:{[steel.supreme]:3,[alphaHeart]:1}},
    {id:'armadura-3',makes:'Armadura suprema valyria',group:'gear',cost:{[steel.supreme]:5,[alphaHeart]:1}}]},
  {name:'Tesoros del mar',steel:'Perla negra',plain:true,about:'La perla sale en Mil Islas y el hielo en el Mar Tembloroso y el Páramo Blanco. En su terreno valen el doble.',recipes:[
    {id:'armadura-mar',makes:'Armadura de las mareas',group:'gear',note:'+50 % al héroe, +100 % en misiones de barco',cost:{'Perla negra':3}},
    {id:'arma-hielo',makes:'Arma de hielo eterno',group:'gear',note:'+50 % al héroe, +100 % contra jefes',cost:{'Hielo eterno':3}}]}
];
// La reliquia del Wyrm: una sola por victoria, en su propia ranura.
const relicName='Corazón del Wyrm';
const relicRules={hero:200,army:10};
const gearSlots=['arma','armadura','reliquia'];
// Lo que paga el mercader por el equipo de las expediciones: un 10 % del oro de su dificultad.
const sellPrices=[150,300,600,1200,2000];
const sellPrice=name=>sellPrices[Number(/ de calidad (\d)$/.exec(name||'')?.[1])-1]||0;
const emptyBag = () => ({gold:0,beasts:{},materials:{},gear:{},items:{}});
// El acero que se ganaba antes en Valyria es el de tier 1, sin procesar.
function openBag(bag) {
  const next={...emptyBag(),...bag}, {['Acero valyrio']:raw,...materials}=next.materials;
  if(raw) materials[steel.pseudo]=(materials[steel.pseudo]||0)+raw;
  return {...next,materials};
}
const gearNames = level => ['Arma de calidad '+level,'Armadura de calidad '+level];
// Cada bestia tiene su propia tirada, así que en una victoria puede salir más de una.
function victoryLoot(mission, difficulty, mods={}) {
  // Los jefes conservan las recompensas básicas de la incursión y el material de su ficha.
  if(bossById(mission.id)){
    const {gold=bossRules.gold,steel:bars=0}=bossById(mission.id);
    return {gold,gear:gearNames(difficulties[difficulty].level),beasts:[],material:bars?steel.normal:null,amount:bars};
  }
  const roll = () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
  // Cebo para las bestias normales; Reclamo para grifos y dragones; Cuerno: una bestia segura.
  const chanceOf=name=>{
    let chance=beastChance(mission,name,difficulty);
    if(mods.native && zoneBeasts(mission).includes(name))chance*=nativeOdds;
    if(flyingBeasts.includes(name)){
      if(mods.rare)chance*=mods.rare;
      if(mods.rareCap)chance=Math.min(chance,mods.rareCap);
    }else if(mods.bait)chance*=mods.bait;
    return chance;
  };
  const beasts=zoneBeasts(mission).filter(name=>name===mods.horn || roll()*100 < chanceOf(name))
    .flatMap(name=>isRecruit(name)?Array(recruitAmount(difficulty,roll())).fill(name):[name]);
  const [least,most]=mission.amount||[1,1];
  let odds=materialChance(mission)*(mods.material||1)*(mission.rare===steel.pseudo?mods.steel||1:1);
  if(mission.rare===steel.pseudo && mods.map)odds=Math.max(odds,mods.map);
  if(mods.pick && ['Vidriagón','Hielo eterno','Perla negra'].includes(mission.rare))odds=Math.max(odds,30);
  const material=mission.rare && roll()*100 < odds ? mission.rare : null;
  // Premio propio del destino: oro de más, un barco o caballos.
  const prize=mission.prize && roll()*100<mission.prize.odds?mission.prize:null;
  return {gold:Math.round((mods.pay ?? goldOf(mission,difficulty))*(1+(prize?.gold||0)/100)),gear:gearNames(difficulties[difficulty].level),beasts,material,
    ...(prize?{prize:prize.name+' · '+prize.note,...(prize.units?{units:prize.units}:{})}:{}),
    amount:material ? least+Math.floor(roll()*(most-least+1)) : 0};
}
function addLoot(bag,loot) {
  const next={...bag,gold:bag.gold+loot.gold,beasts:{...bag.beasts},materials:{...bag.materials},gear:{...bag.gear}};
  for(const name of loot.beasts) next.beasts[name]=(next.beasts[name]||0)+1;
  if(loot.material) next.materials[loot.material]=(next.materials[loot.material]||0)+loot.amount;
  for(const item of loot.gear) next.gear[item]=(next.gear[item]||0)+1;
  return next;
}
// Incluye también las casas que aún no tienen héroes en el catálogo.
const raidHouses = ["Stark", "Bolton", "Tully", "Arryn", "Royce", "Hoare", "Greyjoy", "Reyne", "Lannister", "Serrett", "Gardener", "Hightower", "Tarly", "Redwyne", "Durrandon", "Martell", "Dayne", "Targaryen", "Velaryon", "Blackfyre", "Belaerys"];
// Los objetos pertenecen a la casa. El saldo se conserva en la bolsa individual.

function houseStock(heroId, rows) {
  const house=findHero(heroId)?.house;
  if(!house) return null;
  const mates=rows.filter(row=>findHero(row.hero)?.house===house);
  const stock={house,heroes:mates.map(row=>row.hero),...emptyBag()};
  stock.gold=openBag(mates.find(r=>r.hero===heroId)?.game.bag).gold;
  const deposits=rows.map(r=>r.game.coffers?.[house]).filter(Boolean);
  for(const bag of [...mates.map(r=>openBag(r.game.bag)),...deposits]) {
    for(const group of ['beasts','materials','gear','items'])
      for(const [item,count] of Object.entries(bag[group]||{})) stock[group][item]=(stock[group][item]||0)+count;
  }
  stock.worn=houseWorn(rows,house);
  stock.wornBy=Object.fromEntries(mates.map(row=>[row.hero,row.game.equipped||{}]));
  stock.reserved={};
  for(const row of mates)if(row.game.raid)
    for(const id of row.game.raid.kits?.[row.hero]?.items||[])stock.reserved[id]=(stock.reserved[id]||0)+1;
  const oldDefense=mates.find(row=>row.game.raid?.kind==='defense' && !row.game.raid.kits);
  if(oldDefense)stock.villageUnits=oldDefense.game.raid.units;
  return stock;
}
// El herrero consume materiales compartidos. La tienda solo cobra al comprador.
function houseBags(rows, input) {
  const actor=rows.find(row=>row.id===input.player);
  ensurePlayer(actor, sessionMessage);
  ensurePlayer(input.revision===actor.revision, staleMessage);
  const house=findHero(actor.hero)?.house;
  ensurePlayer(house, 'Primero elige a tu héroe.');
  return [actor,...rows.filter(row=>row!==actor && findHero(row.hero)?.house===house)]
    .map(row=>({row,bag:openBag(row.game.bag),used:row===actor}))
    .concat(rows.filter(row=>row.game.coffers?.[house] && findHero(row.hero)?.house!==house)
      .map(row=>({row,bag:openBag(row.game.coffers[house]),deposit:house,used:false})));
}
function changedBags(mates) {
  return mates.filter(mate=>mate.used).map(({row,bag,deposit})=>({...row,revision:row.revision+1,
    game:deposit ? {...row.game,coffers:{...row.game.coffers,[deposit]:bag}} : {...row.game,bag}}));
}
function forge(rows, input) {
  const mates=houseBags(rows,input);
  ensurePlayer(!brokenFor(rows,rows.find(p=>p.id===input.player)?.hero,'establos'),'La herrería de tu castillo está dañada. Paga el arreglo en Mi gestión.');
  const recipe=tiers.flatMap(tier=>tier.recipes).find(item=>item.id===input.recipe);
  ensurePlayer(recipe, 'El herrero no conoce esa receta.');
  for(const [item,need] of Object.entries(recipe.cost)) {
    let left=need;
    for(const mate of mates) {
      const have=mate.bag.materials[item]||0, taken=Math.min(have,left);
      if(!taken) continue;
      mate.used=true;
      left-=taken;
      if(have>taken) mate.bag.materials[item]=have-taken; else delete mate.bag.materials[item];
    }
    ensurePlayer(!left, 'A la casa le faltan materiales para esto.');
  }
  const shelf=mates[0].bag[recipe.group]={...mates[0].bag[recipe.group]};
  shelf[recipe.makes]=(shelf[recipe.makes]||0)+(recipe.amount||1);
  return changedBags(mates);
}
// El día comercial de Lima pasa al siguiente a las 21:00 (02:00 UTC).
const marketDayMs=86400000, marketOffset=7200000;
const marketDay = now => Math.floor((now-marketOffset)/marketDayMs);
const marketActions = ['buyItem','rerollMarket'];

// Misma secuencia diaria en todos los dispositivos, sin depender de la primera visita.
function dailyRoll(day) {
  let seed=day;
  return () => {
    seed=(seed+0x6d2b79f5)|0;
    let t=Math.imul(seed^(seed>>>15),seed|1);
    t^=t+Math.imul(t^(t>>>7),t|61);
    return ((t^(t>>>14))>>>0)/4294967296;
  };
}
function personalRoll() {
  return crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
}

// Una tirada de rareza por puesto y otra para elegir un objeto de esa rareza.
// Si se agota una categoría (solo hay un cuerno), se sortea entre las que quedan.
function drawOffers(roll, previous=[]) {
  const unavailable=new Set(previous.map(id=>shopItem(id)?.name));
  const chosen=[];
  while(chosen.length<3) {
    const pool=Object.values(shopGroups).map(({chance,items})=>({
      chance, items:items.filter(item=>!item.disabled && !unavailable.has(item.name))
    })).filter(group=>group.chance>0 && group.items.length);
    ensurePlayer(pool.length,'La tienda necesita más objetos disponibles.');
    let chance=roll()*pool.reduce((sum,group)=>sum+group.chance,0);
    const group=pool.find(group=>(chance-=group.chance)<0) || pool.at(-1);
    const item=group.items[Math.floor(roll()*group.items.length)];
    chosen.push(item.id);
    unavailable.add(item.name);
  }
  return chosen;
}

// Cada jugador tiene su propia oferta del día. Los visitantes ven una de muestra.
function marketSeed(day,who='') {
  let seed=day;
  for(const c of String(who)) seed=Math.imul(seed^c.charCodeAt(0),16777619);
  return seed;
}
function marketFor(game, now=Date.now(), who='') {
  const day=marketDay(now);
  const saved=game?.market?.day===day ? game.market : null;
  const round=saved?.round || 0;
  const general=settings.offer?.day===day ? settings.offer.ids : null;
  const custom=saved && (round || !general) && saved.offers.every(id=>shopItem(id) && !shopItem(id).disabled) &&
    new Set(saved.offers.map(id=>shopItem(id).name)).size===3;
  const offers=custom ? saved.offers : general || drawOffers(dailyRoll(marketSeed(day,who)));
  return {now,day,shared:!custom && (!!general || !who),until:(day+1)*marketDayMs+marketOffset,round,offers,
    bought:saved?.bought || [],cost:(settings.baseCost ?? 500)*2**round};
}

function marketOrder(rows,input) {
  const mates=houseBags(rows,input);
  const {day,round,offers,bought,cost}=marketFor(mates[0].row.game,undefined,mates[0].row.id);
  ensurePlayer(input.day===day && input.round===round,
    'La tienda cambió. Revisa los objetos y sus precios antes de continuar.');
  const buying=input.action==='buyItem';
  ensurePlayer(buying || input.action==='rerollMarket','Acción de tienda desconocida.');
  const item=buying ? shopItem(input.item) : null;
  if(buying) {
    ensurePlayer(item && !item.disabled && (item.exclusive || offers.includes(item.id)),'Ese objeto no está en venta.');
    ensurePlayer(item.exclusive || !bought.includes(item.id),'Ya compraste este objeto. Espera a que vuelva a salir.');
  }
  // La ofrenda de Moraathis se compra por unidades. Lo demás, de uno en uno.
  const count=buying && item.id===riteRules.goat && Number.isInteger(input.count) && input.count>=1 && input.count<=riteRules.goats ? input.count : 1;
  const price=buying ? item.gold*count : cost;
  ensurePlayer(price===input.price && Number.isSafeInteger(price),'El precio ha cambiado. Recarga la página para ver el nuevo valor.');
  // Se trabaja sobre copias. Sin saldo suficiente no se escribe ninguna bolsa.
  ensurePlayer(mates[0].bag.gold>=price,'Tu héroe no tiene suficiente oro.');
  mates[0].bag.gold-=price;
  const changes=changedBags(mates);
  const game=changes[0].game;
  if(buying) {
    const shelf=game.bag.items;
    game.bag.items={...shelf,[item.id]:(shelf[item.id]||0)+count};
    if(!item.exclusive)game.market={day,round,offers,bought:[...bought,item.id]};
  } else {
    game.market={day,round:round+1,offers:drawOffers(personalRoll,offers),bought:[]};
  }
  return changes;
}
// Un héroe caído pierde el arma y la armadura que llevaba: las de mayor calidad que él ganó en expediciones.
function loseGear(bag) {
  const gear={...bag.gear}, lost=[];
  for(const part of [0,1]) {
    const item=[5,4,3,2,1].map(level=>gearNames(level)[part]).find(name=>gear[name]);
    if(!item) continue;
    lost.push(item);
    if(!--gear[item]) delete gear[item];
  }
  return {bag:{...bag,gear},lost};
}

// ===== Poder de la partida =====
// Todo se mide en humanos: 1 soldado = 1 de poder.
const dayMs=86400000;
const armyUnits={
  troops:[
    {id:'arqueros',name:'Arqueros',power:1,flying:1.5,note:'+50 % contra bestias voladoras.'},
    {id:'infanteria',name:'Infantería',power:1},
    {id:'caballeria',name:'Caballería',power:1.5,note:'En barco pelea a caballo si hay desembarco y caben los caballos. Si no, a pie: 1 cada uno.'},
    {id:'suministros',name:'Suministros',power:0,note:'1 por cada 10 soldados por día. Si faltan, el ejército pierde 25 %.'}],
  siege:[
    {id:'barril',name:'Barril de fuego valyrio',power:30,spent:true,note:'Se gasta en la misión.'},
    {id:'catapulta',name:'Catapulta',power:25},
    {id:'escorpion',name:'Escorpión',power:30,flying:2,boss:2,note:'×2 contra bestias voladoras y jefes.'},
    {id:'ariete',name:'Ariete de guerra',power:40,only:'Reconquista',note:'Solo cuenta en misiones de reconquista.'},
    {id:'trebuquete',name:'Trebuquete de asedio',power:45,noShip:true,note:'No cuenta en misiones con barco.'}],
  ships:[
    {id:'barco',name:'Barco normal',power:10,horses:75},
    {id:'galeon',name:'Galeón de guerra',power:20,horses:175},
    {id:'destructor',name:'Destructor',power:35,horses:275}]
};
// Cada caballo ocupa lo que dos soldados. Solo sirven donde la flota desembarca.
const horseRoom=(kit,fx)=>armyUnits.ships.reduce((sum,unit)=>sum+(kit.ships?.[unit.id]||0)*unit.horses,fx?.ship?armyUnits.ships[0].horses:0);
const flyingBeasts=['Grifo','Dragón valyrio','Dragón de hielo'];
// Reclutables: cuántos humanos vale una unidad en cada tier. La experiencia se cuenta por unidad.
const recruitTiers={'Orco':[8,13,18],'Minotauro':[10,15,20],'Zorgon':[10,15,20],'Ogro':[11,16,22],'Elefantauro':[13,18,25],'Gigante norteño':[15,20,30],
  'Hijo del Bosque':[3,5,7],'Sátiro guerrero':[5,8,12],'Kenku':[5,8,12],'Hombre atigrado':[8,12,17],
  'Jinete de unicornio':[4,6,9],'Centauro':[6,9,13],'Jinete de lagarto león':[8,12,17],
  'Sirenas':[5,8,12],'Los Profundos':[6,9,13],'Cancer aculeatus':[7,10,15]};
const recruitKinds={'Infantería':['Orco','Minotauro','Zorgon','Ogro','Elefantauro','Gigante norteño'],'Arqueros':['Hijo del Bosque','Sátiro guerrero','Kenku','Hombre atigrado'],'Caballería':['Jinete de unicornio','Centauro','Jinete de lagarto león'],'Mar':['Sirenas','Los Profundos','Cancer aculeatus']};
const recruitKind=species=>Object.keys(recruitKinds).find(kind=>recruitKinds[kind].includes(species));
// Cuántos viven en una aldea y cuántos de ellos aceptan alistarse.
const villageRecruits={'Sátiro guerrero':[30,10],'Centauro':[20,8],'Sirenas':[30,10],'Los Profundos':[20,8]};
// En misiones de barco las criaturas de mar valen el doble.
const seaRecruits=new Set(['Sirenas','Los Profundos','Cancer aculeatus']);
const recruitWorth=(species,tier,ship)=>recruitTiers[species][tier-1]*(ship && seaRecruits.has(species)?2:1);
const recruitRules={battle:3,boss:3,tier2:50,tier3:100,cap:100,limit:300,...settings.recruits};
const recruitTier=xp=>xp>=recruitRules.tier3?3:xp>=recruitRules.tier2?2:1;
// Los de la misma especie y nivel van en un solo grupo, con la media de su experiencia. Nadie baja de nivel.
const sameRank=(a,b)=>a.species===b.species && isRecruit(a.species) && recruitTier(a.xp||0)===recruitTier(b.xp||0);
const mixXp=(a,b)=>{const n=a.count+b.count;return n>0?Math.round((a.count*(a.xp||0)+b.count*(b.xp||0))/n*1000)/1000:a.xp||0;};
// «busy» dice si un grupo va en una expedición: esos se juntan al volver.
function joinRecruits(list,busy=()=>false){
  const out=[];
  for(const group of list){
    const same=isRecruit(group.species) && out.find(other=>sameRank(other,group) && !(busy(other.id) && busy(group.id)));
    if(!same){out.push({...group});continue;}
    same.xp=mixXp(same,group);same.count+=group.count;
    if(group.id && busy(group.id))same.id=group.id;
  }
  return out;
}
// Cuántos grupos sobran en un establo.
const looseRecruits=stable=>{const seen=new Set();let extra=0;for(const e of stable||[])if(isRecruit(e.species)){const key=e.species+recruitTier(e.xp||0);if(seen.has(key))extra++;seen.add(key);}return extra;};
const isRecruit=species=>Object.hasOwn(recruitTiers,species);
const recruitWords={'Hijo del Bosque':['hijo del Bosque','hijos del Bosque'],'Hombre atigrado':['hombre atigrado','hombres atigrados'],'Jinete de unicornio':['jinete de unicornio','jinetes de unicornio'],'Jinete de lagarto león':['jinete de lagarto león','jinetes de lagarto león'],'Sirenas':['sirena','sirenas'],'Los Profundos':['profundo','Profundos'],'Zorgon':['zorgon','zorgones'],'Kenku':['kenku','kenkus'],'Cancer aculeatus':['cangrejo','cangrejos']};
const recruitWord=(species,n)=>recruitWords[species]?.[n===1?0:1] ?? (n===1?species.toLowerCase():species.toLowerCase().split(' ').map(word=>word+'s').join(' '));
const recruitNames=Object.keys(recruitTiers);
// Bestias con niveles: tramo de cada tier, experiencia por nivel [inicial, aumento, tope] y días de espera por nivel.
const dragonTiers=[[1,10],[11,40],[41,60],[61,100],[101,125],[126,150]];
const dragonXp=[[10,1,19],[20,2,80],[82,2,120],[123,3,230],[235,5,480],[235,5,480]];
const flyerPoints=level=>level<=100?level:100+2*(level-100);
const beastKinds={
  dragon:{name:'Dragón',species:['Dragón','Dragón valyrio','Dragón de hielo'],stats:['Fuerza','Poder','Agilidad','Resistencia','Vitalidad'],
    tiers:dragonTiers,xp:dragonXp,days:[5,10,12,15,0,0],points:flyerPoints,power:[10,40,100,250,600,1500],battle:50,boss:700,ridden:true},
  grifo:{name:'Grifo',species:['Grifo'],stats:['Fuerza','Agilidad','Resistencia','Durabilidad','Tamaño'],
    tiers:dragonTiers,xp:dragonXp,days:[5,10,12,15,0,0],points:flyerPoints,power:[5,15,30,50,75,100],battle:50,boss:700,ridden:true},
  rompedora:{name:'Rompedora de formación',species:['Mamut','Drake valyrio'],stats:['Fuerza','Velocidad','Durabilidad','Tamaño'],
    tiers:[[1,30],[31,60],[61,90]],xp:[[15,1,45],[45,2,75],[75,3,165]],days:[7,7,7],points:level=>2*level,power:[80,160,250],noShip:true,battle:50,boss:700,ridden:true},
  infanteria:{name:'Bestia de infantería',species:['Dientes de sable','Lobo huargo','Basilisco'],stats:['Fuerza','Velocidad','Durabilidad','Tamaño'],
    tiers:[[1,20],[21,40]],xp:[[10,2,50],[52,3,112]],days:[5,5],points:level=>3*level,power:[20,40],battle:25,boss:200},
  // El basilisco de Dorne pega más que los demás.
  arena:{name:'Bestia del desierto',species:['Basilisco de arena'],stats:['Fuerza','Velocidad','Durabilidad','Tamaño'],
    tiers:[[1,20],[21,40]],xp:[[10,2,50],[52,3,112]],days:[5,5],points:level=>3*level,power:[35,70],battle:25,boss:200},
  // El escorpión sí deja que lo monten.
  escorpion:{name:'Montura del desierto',species:['Escorpión gigante'],stats:['Fuerza','Velocidad','Durabilidad','Tamaño'],
    tiers:[[1,20],[21,40]],xp:[[10,2,50],[52,3,112]],days:[5,5],points:level=>3*level,power:[35,70],battle:25,boss:200,ridden:true},
  carga:{name:'Animal de carga',species:['Ciervo gigante'],stats:['Fuerza','Velocidad','Durabilidad','Tamaño'],
    tiers:[[1,20],[21,40]],xp:[[10,2,50],[52,3,112]],days:[5,5],points:level=>2*level,power:[20,40],battle:25,boss:200,ridden:true},
  corredora:{name:'Montura rápida',species:['Cocatriz valyria'],stats:['Fuerza','Velocidad','Durabilidad','Tamaño'],
    tiers:[[1,20],[21,40]],xp:[[10,2,50],[52,3,112]],days:[5,5],points:level=>3*level,power:[25,50],battle:25,boss:200,ridden:true},
  elite:{name:'Montura de élite',species:['Kirin valyrio'],stats:['Fuerza','Velocidad','Durabilidad','Tamaño'],
    tiers:[[1,20],[21,40]],xp:[[10,2,50],[52,3,112]],days:[5,5],points:level=>3*level,power:[40,80],battle:25,boss:200,ridden:true},
  // Bestias de mar: el doble en misiones de barco.
  marina:{name:'Montura marina',species:['Hipocampo'],stats:['Fuerza','Velocidad','Durabilidad','Tamaño'],
    tiers:[[1,20],[21,40]],xp:[[10,2,50],[52,3,112]],days:[5,5],points:level=>3*level,power:[20,40],battle:25,boss:200,ridden:true,sea:2},
  coloso:{name:'Coloso marino',species:['Tortuga gigante'],stats:['Fuerza','Velocidad','Durabilidad','Tamaño'],
    tiers:[[1,30],[31,60],[61,90]],xp:[[15,1,45],[45,2,75],[75,3,165]],days:[7,7,7],points:level=>2*level,power:[60,120,180],battle:50,boss:700,ridden:true,sea:2},
  abisal:{name:'Bestia abisal',species:['Calamar ancla'],stats:['Fuerza','Velocidad','Durabilidad','Tamaño'],
    tiers:[[1,20],[21,40]],xp:[[10,2,50],[52,3,112]],days:[5,5],points:level=>3*level,power:[40,80],battle:25,boss:200,sea:2,onlySea:true}
};
for(const [key,kind] of Object.entries(beastKinds))if(settings.beastKinds?.[key]?.power)kind.power=settings.beastKinds[key].power;
const kindOf=species=>Object.values(beastKinds).find(kind=>kind.species.includes(species));
// Las montables solo salen si su jinete, el héroe, va con ellas. Las demás pueden ir con un capitán.
const isRidden=species=>!!kindOf(species)?.ridden;
// Poder de una bestia según vaya por tierra o en barco.
const beastWorth=(view,ship)=>ship?view.kind.noShip?0:view.power*(view.kind.sea||1):view.kind.onlySea?0:view.power;
const kitBeasts=kit=>[...new Set([kit?.mount,...(kit?.beasts||[])].filter(Boolean))];
// Bestias propias de las fichas. Empiezan en nivel 1 el día que se abrió el establo.
const signatureBeasts={'arion-belaerys':[['Noxarys','Dragón']],'vhaella-belaerys':[['Saelith','Dragón']],
  'samael-i-targaryen':[['Ghiraxes','Dragón'],['Ñuvir','Basilisco']],'perzyx-blackfyre':[['Zōbrie','Dragón']],
  'rylandd-reyne':[['Ventisca','Grifo']],'gareth-gardener':[['Alaverde','Grifo']],'boros-durrandon':[['Vindskeri','Grifo']]};
const goneBeasts=new Set(['boros-durrandon-1']);
const stableOpened=Date.UTC(2026,11,22,2);
const tierIndex=(kind,level)=>Math.max(0,kind.tiers.findIndex(([low,high])=>level>=low && level<=high));
const topLevel=kind=>kind.tiers.at(-1)[1];
function levelCost(kind,level){
  const tier=tierIndex(kind,level),[low]=kind.tiers[tier],[start,step,end]=kind.xp[tier];
  return Math.min(start+step*(level-low),end);
}
// Sube niveles por experiencia y por días de espera. Nunca baja ni pasa del máximo.
function growBeast(entry,now=Date.now(),rate=1){
  const kind=kindOf(entry.species);
  if(!kind)return entry;
  const next={...entry,stats:{...entry.stats}};
  next.level=Math.min(topLevel(kind),Math.max(1,Math.round(Number(next.level)||1)));
  next.xp=Math.max(0,Number(next.xp)||0);
  next.clock=Number.isFinite(next.clock)?next.clock:now;
  for(let guard=0;next.level<topLevel(kind) && guard<400;guard++){
    const cost=levelCost(kind,next.level);
    if(next.xp>=cost){next.xp-=cost;next.level++;continue;}
    const days=kind.days[tierIndex(kind,next.level+1)]/rate;
    if(days && now-next.clock>=days*dayMs){next.clock+=days*dayMs;next.level++;continue;}
    break;
  }
  if(next.level>=topLevel(kind))next.xp=0;
  if(next.level>=topLevel(kind) || !kind.days[tierIndex(kind,next.level+1)])next.clock=Math.max(next.clock,now);
  return next;
}
function beastView(entry,now=Date.now(),rate=1){
  if(isRecruit(entry.species)){
    const tier=recruitTier(entry.xp||0);
    return {...entry,xp:Math.floor(entry.xp||0),recruit:true,tier,power:recruitTiers[entry.species][tier-1],
      next:tier===1?recruitRules.tier2:tier===2?recruitRules.tier3:null};
  }
  const kind=kindOf(entry.species);
  const beast=growBeast(entry,now,rate), tier=tierIndex(kind,beast.level);
  const spent=Object.values(beast.stats||{}).reduce((sum,value)=>sum+value,0);
  const top=beast.level>=topLevel(kind);
  const days=top?0:kind.days[tierIndex(kind,beast.level+1)]/rate;
  return {...beast,kind,tier:tier+1,power:kind.power[tier],points:kind.points(beast.level)-spent,
    cost:top?null:levelCost(kind,beast.level),nextTime:days?beast.clock+days*dayMs:null,top};
}
function stableOf(heroId,game){
  const own=signatureOf(heroId);
  if(!Array.isArray(game?.stable))return own;
  return [...own.filter(beast=>!game.stable.some(entry=>entry.id===beast.id)),...game.stable.filter(entry=>!goneBeasts.has(entry.id))];
}
function signatureOf(heroId){
  return (signatureBeasts[heroId]||[]).map(([name,species],index)=>({id:heroId+'-'+index,species,name,level:1,xp:0,stats:{},clock:stableOpened,signature:true}));
}
// Equipo: la calidad 1 a 5 suma lo mismo; las piezas del herrero suman más.
const forgedPower={'pseudo valyria':7,'valyria':10,'suprema valyria':15,'de las mareas':7,'de hielo eterno':7};
function gearValue(name){
  if(typeof name!=='string')return 0;
  const quality=/de calidad (\d)$/.exec(name);
  if(quality)return Number(quality[1]);
  return forgedPower[/^(?:Arma|Armadura) (.+)$/.exec(name)?.[1]]||0;
}
// Cuánto sube cada pieza el poder del héroe. El arma y la armadura se suman.
const gearBoost={quality:[8,16,24,32,40],'pseudo valyria':50,'valyria':100,'suprema valyria':200,'de las mareas':50,'de hielo eterno':50,...settings.gearBoost};
// La armadura de las mareas dobla en barco y el arma de hielo eterno, contra jefes.
function gearPercent(name,traits){
  if(typeof name!=='string')return 0;
  if(name===relicName)return relicRules.hero;
  if(traits?.ship && name==='Armadura de las mareas')return 100;
  if(traits?.boss && name==='Arma de hielo eterno')return 100;
  const quality=/de calidad (\d)$/.exec(name);
  if(quality)return gearBoost.quality[Number(quality[1])-1]||0;
  return gearBoost[/^(?:Arma|Armadura) (.+)$/.exec(name)?.[1]]||0;
}
// Cada 5 de vidriagón y 7,500 de oro le suman un 10 % al arma que lleva puesta, hasta 5 veces. Si pierde el arma, pierde el filo.
const edgeRules={stone:'Vidriagón',need:5,gold:7500,step:10,max:5,...settings.edge};
const edgeOn=(game,item)=>Math.min(edgeRules.max,(item && game?.edge?.[item])||0), edgeOf=game=>edgeOn(game,game?.equipped?.arma);
const dullEdge=(game,item)=>{if(!game.edge?.[item])return;const edge={...game.edge};delete edge[item];if(Object.keys(edge).length)game.edge=edge;else delete game.edge;};
const wornPercent=(game,slot,traits)=>gearPercent(game?.equipped?.[slot],traits)+(slot==='arma'?edgeRules.step*edgeOf(game):0);
const gearSlot=name=>typeof name!=='string'?null:name===relicName?'reliquia':name.startsWith('Armadura ')?'armadura':name.startsWith('Arma ')?'arma':null;
// Todos los héroes valen 100 en el nivel 1 y suman 5 por cada nivel.
const heroPower={base:100,level:5,...settings.heroPower};
function heroBase(heroId,game){
  return findHero(heroId)?heroPower.base+heroPower.level*(levelAt(game?.xp||0)-1):0;
}
function houseWorn(rows,house,except=null){
  const worn={};
  for(const row of rows)if(row.id!==except && findHero(row.hero)?.house===house)
    for(const item of Object.values(row.game.equipped||{}))if(item)worn[item]=(worn[item]||0)+1;
  return worn;
}
// Objetos de tienda que se llevan a una misión. El efecto depende del tipo y la rareza.
const itemKind=id=>typeof id==='string'?id.slice(id.indexOf('-')+1):'';
const foodXp={comun:25,raro:50,epico:75,legendario:100,mistico:100};
const itemBoosts={comun:{gold:10,xp:25,bait:1.25,speed:15,power:10},raro:{gold:15,xp:50,bait:1.5,speed:30,power:20},
  epico:{gold:30,xp:100,bait:2,speed:45,power:35},legendario:{gold:60,xp:200,bait:2.5,speed:60,power:50}};
// Solo se muestran y aceptan objetos aplicables al destino.
function itemFits(id,target,difficulty){
  const kind=itemKind(id);
  if(target?.ambush)return ['scroll','book','shop-rations','shop-potion','banner','helm','shop-retreat','shop-revive','shop-scorpion'].includes(kind);
  const boss=bossById(target?.id), creatures=boss||target?.defense?[]:zoneBeasts(target)||[];
  if(['shop-hull','shop-ram','shop-ship'].includes(kind))return !!target?.ship;
  // El fuego valyrio no le hace nada a una bestia de fuego.
  if(kind==='shop-fire')return !!boss && !boss.fireproof;
  if(kind==='shop-heart')return !!boss?.hearts?.length;
  if(kind==='shop-oath')return !!boss?.relic;
  if(kind==='shop-food' || kind==='shop-goat')return false;
  if(kind==='shop-rations')return !boss && !target?.defense;
  if(kind==='shop-horn')return !!creatures.length && ['dificil','mortal'].includes(difficulty);
  if(kind==='shop-map')return target?.rare===steel.pseudo;
  if(kind==='shop-pick')return ['Vidriagón','Hielo eterno','Perla negra'].includes(target?.rare);
  if(kind==='paw')return creatures.some(c=>!rareBeasts.includes(c));
  if(kind==='shop-claw')return creatures.some(c=>rareBeasts.includes(c));
  return true;
}
function kitEffects(items=[]){
  const fx={gold:0,xp:0,bait:0,rare:0,rareCap:0,speed:0,hero:0,army:0,naval:0,scorpions:0,ram:0,fire:0,map:0,
    pick:false,ship:false,diary:false,squire:false,retreat:false,revive:false,horn:false};
  for(const id of items){
    const item=shopItem(id);
    if(!item)continue;
    const boost=itemBoosts[item.rarity]||{};
    switch(itemKind(id)){
      case 'shop-seal':fx.gold+=boost.gold;break;
      case 'scroll':fx.xp+=boost.xp;break;
      case 'paw':fx.bait=Math.max(fx.bait,boost.bait);break;
      case 'shop-rations':fx.speed=Math.max(fx.speed,boost.speed);break;
      case 'shop-potion':fx.hero+=boost.power;break;
      case 'banner':fx.army+=boost.power;break;
      case 'shop-hull':fx.naval+=boost.power;break;
      case 'book':fx.diary=true;break;
      case 'shop-pick':fx.pick=true;break;
      case 'shop-ship':fx.ship=true;break;
      case 'helm':fx.squire=true;break;
      case 'shop-retreat':fx.retreat=true;break;
      case 'shop-scorpion':fx.scorpions=30;break;
      case 'shop-ram':fx.ram=30;break;
      case 'shop-fire':fx.fire++;break;
      case 'shop-map':fx.map=Math.max(fx.map,item.rarity==='legendario'?50:25);break;
      case 'shop-claw':fx.rare=Math.max(fx.rare,item.rarity==='legendario'?10:5);if(item.rarity==='legendario')fx.rareCap=75;break;
      case 'shop-revive':fx.revive=true;break;
      case 'shop-horn':fx.horn=true;break;
    }
  }
  return fx;
}
const emptyKit=()=>({troops:{},siege:{},ships:{},mount:null,beasts:[],recruits:{},items:[],horn:null});
// ===== Asaltos =====
// Mientras un grupo regresa, otra casa puede salirle al paso. Solo hay un asalto por grupo.
const ambushRules={robbed:.25,repelled:.5,losses:{derrota:.5,retirada:.3,caida:.6,salvado:.5},...settings.ambush};
let roadLength=0;
const roadHours=(a,b)=>{
  roadLength ||= Math.max(...tournaments.flatMap(home=>missions.filter(site=>!site.late).map(site=>tripLength(home,site))));
  return Math.max(.25,4*tripLength(a,b)/roadLength);
};
const ambushTarget=prey=>({id:'saqueo',ambush:true,name:'Asalto a la Casa '+prey.house,region:missionById(prey.mission)?.region||'',beasts:[]});
const returning=(prey,now=Date.now())=>!!prey?.trip && now>=prey.date+(prey.trip.way+prey.trip.stay)*36e5 && now<prey.date+prey.trip.total*36e5;
// Busca el primer punto del camino al que las tropas llegan antes que el grupo. Sin ese punto, llegan tarde.
function ambushRoute(heroId,kit,prey,now=Date.now()){
  const base=heroOrigin(findHero(heroId)), home=seatOf(prey.realm)||heroOrigin(findHero(prey.leader)), site=missionById(prey.mission);
  const speed=Math.min(tripRules.maxSpeed,kitEffects(kit?.items).speed+passiveEffects(heroHouseOf(heroId),ambushTarget(prey)).speed+dragonSpeed(heroId,kit));
  const hours=place=>roadHours(base,place)*(1-speed/100);
  const leave=prey.date+(prey.trip.way+prey.trip.stay)*36e5, end=prey.date+prey.trip.total*36e5;
  for(let t=now;t<end;t+=6e4){
    const share=Math.min(1,Math.max(0,(t-leave)/(end-leave)));
    const spot={x:site.x+(home.x-site.x)*share,y:site.y+(home.y-site.y)*share}, way=hours(spot);
    if(now+way*36e5<=t){
      const near=[...missions,...tournaments].reduce((best,place)=>tripLength(place,spot)<tripLength(best,spot)?place:best).name;
      const meet=(t-now)/36e5, ready=Math.max(meet+way,(end-now)/36e5);
      return {late:false,near,way:meet,back:ready-meet,total:ready,stay:0,speed,left:(end-now)/36e5};
    }
  }
  const way=hours(home);
  return {late:true,near:home.name,way,back:way,total:2*way,stay:0,speed,left:Math.max(0,(end-now)/36e5)};
}
function preyOf(raid,id){
  const lead=roadMates(raid,id)[0], trip=tripFor(raid.power?.trip,id);
  return {mission:raid.mission,leader:lead,house:findHero(lead)?.house,date:raid.date,trip,realm:trip?.realm};
}
// El grupo asaltado pelea con lo que le quedó de la expedición.
function guardPower(members,snapshot,outcomes,rateOf){
  return Math.max(1,Math.round(members.reduce((sum,p)=>{
    const part=snapshot.parts?.[p.hero];
    if(!part)return sum;
    const raw=part.hero+part.mount+part.army+part.naval, scale=raw?part.total/raw:1;
    const left=(outcomes[p.hero]==='caida'?0:part.hero+part.mount)+part.army*(1-rateOf(p))+part.naval;
    return sum+left*scale*(1+(passivesOf(heroHouseOf(p.hero)).craft.guard||0)/100);
  },0)));
}
function startAmbush(rows,actor,input){
  const victim=rows.find(p=>p.game?.raid && !p.game.raid.kind && roadKey(p.game.raid,p.hero)===input.raid), prey=victim?.game.raid;
  ensurePlayer(prey && !prey.kind && !prey.waiting && prey.power?.trip && Date.now()<raidHome(prey,victim.hero),'Ese grupo ya no está en el camino de regreso.');
  ensurePlayer(!prey.turned,'Ese grupo dio media vuelta y no trae botín.');
  ensurePlayer(!prey.naval?.[input.raid],'A ese grupo ya lo atacaron en el mar.');
  ensurePlayer(returning(preyOf(prey,victim.hero)),'Ese grupo todavía no ha empezado a regresar.');
  ensurePlayer(!settings.page?.paused,'El staff ha pausado las salidas.');
  ensurePlayer(!actor.game.raid,'Tu héroe ya está en una partida.');
  ensurePlayer(input.hero===actor.hero,'Solo puedes enviar las tropas de tu héroe.');
  const house=heroHouseOf(actor.hero);
  ensurePlayer(!prey.heroes.some(id=>heroHouseOf(id)===house),'En ese grupo va gente de tu propia casa.');
  ensurePlayer(!prey.heroes.some(id=>areAllies(heroHouseOf(id),house)),'En ese grupo va una casa aliada. No la puedes asaltar.');
  ensurePlayer(!rows.some(p=>p.game?.raid?.kind==='ambush' && p.game.raid.target===input.raid && !p.game.raid.turned),'Otra casa ya salió a asaltar a ese grupo.');
  const info=preyOf(prey,victim.hero), target=ambushTarget(info);
  const {kit,equipped}=readKit(actor,input,target,prey.difficulty,rows);
  const now=Date.now(), route=ambushRoute(actor.hero,kit,info,now);
  const part=memberPower({...actor,game:{...actor.game,equipped}},kit,target,route.total/24);
  ensurePlayer(part.total>0,'Envía al menos algo de tropa.');
  const {late,left,near,...trip}=route;
  const raid={id:crypto.randomUUID(),kind:'ambush',date:now,target:input.raid,late,near,prey:{house:info.house,leader:info.leader,from:prey.destination},
    destination:target.name,difficulty:prey.difficulty,heroes:[actor.hero],leader:actor.hero,invited:[],waiting:false,house,houses:{[actor.hero]:house},
    kits:{[actor.hero]:kit},power:{total:part.total,parts:{[actor.hero]:part},days:trip.total/24,trip}};
  return {raid,receipt:null,equipped,tournamentsAt:tournamentLog(actor.game)};
}
function settleAmbush(rows,raid,actor,revolts,now=Date.now()){
  ensurePlayer(now>=raid.date+raid.power.days*dayMs,'Tus tropas todavía no han vuelto.');
  let book=rows, touched=new Map();
  const merge=changes=>{for(const row of changes)touched.set(row.id,row);book=book.map(row=>touched.get(row.id)||row);};
  if(!raid.late && !raid.sealed){
    // Si el grupo asaltado aún no ha visto su resultado, se resuelve ahora: ya llegó a casa.
    const victim=book.find(p=>p.game?.raid && !p.game.raid.kind && roadKey(p.game.raid,p.hero)===raid.target);
    if(victim){
      const prey=victim.game.raid, members=roadCrew(prey).map(id=>book.find(p=>p.hero===id)), mates=roadMates(prey,victim.hero);
      if(members.every(Boolean))merge(settleBattle(book,prey,members,{},false,revolts,now,members.filter(p=>mates.includes(p.hero))));
    }
  }
  const me=book.find(p=>p.id===actor.id), kit={...emptyKit(),...me.game.raid.kits[me.hero]}, sealed=me.game.raid.sealed;
  const fx=kitEffects(kit.items), pfx=passiveEffects(heroHouseOf(me.hero),ambushTarget({mission:null,house:raid.prey.house}));
  const roll=()=>crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;
  const won=!!sealed?.won;
  const outcome=!sealed?'tarde':won?'victoria':fx.retreat?'retirada':kit.captain || neverFalls(me.game.equipped)?'derrota':
    roll()*100<Math.max(5,fallChance(me.game.equipped)-pfx.fall)?(fx.revive?'salvado':'caida'):'derrota';
  const edits=new Map();
  const edit=row=>{
    if(!edits.has(row.id))edits.set(row.id,{...row,revision:row.revision+1,game:{...row.game,bag:openBag(row.game.bag)}});
    return edits.get(row.id);
  };
  const copy=edit(me), spoils=won?sealed.spoils:{gold:0,lots:[]};
  const xp=!sealed || kit.captain?0:Math.round(raidXp(levelAt(me.game.xp),raid.difficulty,won||fx.diary)*(1+(fx.xp+pfx.xp+warXp(rows,me.hero))/100));
  copy.game.xp=me.game.xp+xp;
  copy.game.bag.gold+=spoils.gold;
  for(const loot of spoils.lots){
    copy.game.bag=addLoot(copy.game.bag,{...loot,gold:0});
    if(loot.units)copy.game=ledgerOf(copy.game,loot.units,1);
  }
  const house=heroHouseOf(me.hero);
  const receipt={kind:'ambush',raid:raid.id,house,destination:raid.destination,prey:raid.prey,awards:[{hero:me.hero,house,xp,gold:spoils.gold,outcome}],
    won,fallen:outcome==='caida',outcome,gold:spoils.gold,xp,gear:spoils.lots.flatMap(l=>l.gear||[]),beasts:spoils.lots.flatMap(l=>l.beasts||[]),
    material:spoils.lots.find(l=>l.material)?.material||null,amount:spoils.lots.reduce((sum,l)=>sum+(l.material?l.amount||0:0),0),
    ...(spoils.lots.some(l=>l.units)?{prize:spoils.lots.filter(l=>l.units).map(l=>l.prize).join(', ')}:{}),
    power:raid.power.total,...(kit.captain?{captain:true}:{}),...(sealed?{need:sealed.guard,chance:sealed.chance}:{})};
  const used=!sealed?kit.items.filter(id=>itemKind(id)==='shop-rations'):kit.items.filter(id=>{
    const kind=itemKind(id);
    return kind==='book'?!won:kind==='helm'?outcome==='caida':kind==='shop-retreat'?outcome==='retirada':kind==='shop-revive'?outcome==='salvado':true;
  });
  for(const id of used)takeFromHouse(book,edit,me.hero,'items',id,1);
  receipt.items=used;
  if(outcome==='caida' && !fx.squire){
    receipt.lost=['arma','armadura'].map(slot=>me.game.equipped?.[slot]).filter(item=>item && takeFromHouse(book,edit,me.hero,'gear',item,1));
    dullEdge(copy.game,copy.game.equipped?.arma);copy.game.equipped={};
  }
  let rate=outcome==='tarde'?0:won?roll()*victoryLossCap(raid.power.total,sealed.guard)*pfx.victoryLoss:
    outcome==='derrota' && pfx.defeatLoss!=null?ambushRules.losses.derrota*pfx.defeatLoss/lossRates.derrota:ambushRules.losses[outcome]??.5;
  if(sealed?.venom)rate=Math.max(rate,sealed.venom);
  const losses={};
  for(const unit of armyUnits.troops){
    const count=kit.troops[unit.id]||0;
    const lost=unit.id==='suministros'?Math.min(count,raid.power.parts[me.hero].needed||0):Math.round(count*rate);
    if(lost)losses[unit.id]=lost;
  }
  if(sealed && !won)Object.assign(losses,siegeLosses(kit,rate));
  if(sealed && kit.siege.barril)losses.barril=kit.siege.barril;
  receipt.losses=losses;
  receipt.declared={...kit.troops,...kit.siege};
  if(sealed){
    const trained=trainedStable(stableOf(me.hero,me.game),kit,false,now,me.hero,true,false,raid.difficulty,won);
    copy.game.stable=trained.stable;
    receipt.beastNews=trained.news;
  }
  copy.game.raid=null;
  copy.game.receipt=receipt;
  merge([...edits.values()]);
  return [...touched.values()];
}
function missionTraits(target){
  const boss=!!bossById(target?.id);
  const beasts=boss||!target?[]:zoneBeasts(target);
  return {boss,ship:!!target?.ship,landing:!!target?.landing,flying:beasts.some(name=>flyingBeasts.includes(name)),type:target?.type||''};
}
// Una expedición tiene tres etapas: ida, 4 horas en el destino y regreso.
// Para cada reino, su destino más cercano está a 30 minutos y el más lejano a 4 horas. Cuenta el reino del líder.
const tripRules={near:.5,far:4,stay:4,restDays:3,breakHours:8,maxSpeed:80,...settings.trips};
function distanceShare(origin,place,places){
  const all=places.map(p=>tripLength(origin,p)), low=Math.min(...all), high=Math.max(...all);
  return high>low?Math.min(1,Math.max(0,(tripLength(origin,place)-low)/(high-low))):0;
}
// Ir a una expedición en el reino de un aliado es un 10 % más rápido.
function allySpeed(heroId,target){
  const house=heroHouseOf(heroId), kingdom=Object.keys(kingdomMissions).find(name=>kingdomMissions[name].includes(target?.id));
  return kingdom && houseKingdom[house]!==kingdom && alliesOf(house).some(other=>houseKingdom[other]===kingdom)?bondRules.speed:0;
}
// Quienes salen del mismo reino viajan juntos. Todos llegan a la vez, con el tiempo del que más tarda,
// y al terminar cada grupo vuelve por su lado.
function raidTrip(target,kits={},leader=Object.keys(kits)[0],origins={}){
  if(!target || target.defense || bossById(target.id))return null;
  const bands=new Map();
  for(const id of new Set([leader,...Object.keys(kits)])){
    const realm=origins[id]||homeRealm(id);
    bands.set(realm,[...(bands.get(realm)||[]),id]);
  }
  const groups=[...bands].map(([realm,team])=>{
    const origin=seatOf(realm), share=origin?distanceShare(origin,target,missions.filter(site=>!site.late)):.5;
    const all=[...bands.values()].flat(), speed=Math.min(tripRules.maxSpeed,Math.max(0,...team.map(id=>
      kitEffects(kits[id]?.items).speed+passiveEffects(heroHouseOf(id),target).speed+dragonSpeed(id,kits[id])+Math.max(allySpeed(id,target),all.some(other=>wedded(id,other))?bondRules.wedSpeed:0))));
    const usual=Math.round((tripRules.near+(tripRules.far-tripRules.near)*share)*12)/12;
    return {realm,heroes:team,speed,back:Math.max(1/12,Math.round(usual*(1-speed/100)*12)/12)};
  });
  const way=Math.max(...groups.map(group=>group.back)), stay=tripRules.stay, own=groups[0];
  return {way,stay,back:own.back,speed:own.speed,total:way+stay+own.back,realm:own.realm,...(groups.length>1?{groups}:{})};
}
// El viaje de un héroe: la ida es común y el regreso es el de su grupo.
function tripFor(trip,id){
  if(!trip)return null;
  const group=trip.groups?.find(g=>g.heroes.includes(id)), back=group?group.back:trip.back??trip.way;
  return {way:trip.way,stay:trip.stay,back,speed:group?group.speed:trip.speed,total:group?trip.way+trip.stay+back:trip.total,realm:group?group.realm:trip.realm};
}
const roadMates=(raid,id)=>raid?.power?.trip?.groups?.find(g=>g.heroes.includes(id))?.heroes||raid?.heroes||[];
// Cada grupo que vuelve por su lado se sigue, y se asalta, por separado. El del líder conserva el nombre de la partida.
const roadKey=(raid,id)=>{
  const mates=roadMates(raid,id);
  return mates.includes(raidLeader(raid))?raid.id:raid.id+'~'+tripFor(raid.power.trip,id).realm;
};
const raidHome=(raid,id)=>{
  if(raid.turned)return raid.turned.home;
  const trip=raid.kind==='ambush'?null:tripFor(raid.power?.trip,id);
  return raid.date+(trip?trip.total*36e5:(raid.power?.days||0)*dayMs);
};
function raidDays(target,difficulty,kits={},leader,origins={},id=leader){
  if(!target || bossById(target.id))return 0;
  if(target.defense)return defenseHours/24;
  return tripFor(raidTrip(target,kits,leader,origins),id).total/24;
}
// Descanso de cada expedición: 3 días desde que se vuelve de ese destino. Los demás siguen abiertos.
const missionRest=(game,id,now=Date.now())=>Math.max(0,(game?.missionsAt?.[id]||0)+tripRules.restDays*864e5-now);
// Entre una expedición y la siguiente, sea cual sea, el héroe descansa. Cuenta desde que vuelve a casa.
const raidBreak=(game,now=Date.now())=>Math.max(0,(game?.raidEndedAt||Math.max(0,...Object.values(game?.missionsAt||{})))+tripRules.breakHours*36e5-now);
const restText=ms=>ms>36*36e5?Math.ceil(ms/864e5)+' días':hoursText(Math.max(1/60,Math.ceil(ms/6e4)/60));
// ===== Pasivas de reino y de casa =====
const houseKingdom={Targaryen:'Valyria',Belaerys:'Valyria',Velaryon:'Valyria',Blackfyre:'Valyria',Reyne:'Oeste',Lannister:'Oeste',
  Serrett:'Oeste',Gardener:'Dominio',Hightower:'Dominio',Durrandon:'Tormenta',Tully:'Ríos',Hoare:'Ríos',Arryn:'Valle',Royce:'Valle',Martell:'Dorne',
  Dayne:'Dorne',Greyjoy:'Islas del Hierro',Bolton:'Norte',Stark:'Norte'};
// Misiones del propio reino: allí sus bestias nativas salen con ×1.5 de probabilidad.
const kingdomMissions={Valyria:['valyria'],Oeste:['oeste'],Dominio:['dominio'],Tormenta:['tormenta'],'Ríos':['rios'],Valle:['valle'],
  Dorne:['dorne'],'Islas del Hierro':['hierro'],Norte:['norte','muro']};
const coldMissions=['muro','norte','paramo','tembloroso'];
const nativeOdds=1.5;
const kingdomPassives={
  Valyria:{name:'Sangre del Feudo',text:'×1.5 de probabilidad de acero valyrio.',steel:1.5},
  Oeste:{name:'El oro de la Roca',text:'+20 % de oro en todo: expediciones, jefes, torneos y saqueadores.',gold:20},
  Norte:{name:'El invierno se acerca',text:'+15 % de poder en misiones heladas: Más allá del Muro, El Norte, Páramo Blanco y Mar Tembloroso.',cold:15},
  'Islas del Hierro':{name:'Lo que está muerto no puede morir',text:'+25 % de poder de flota, también en la guerra. En las misiones nunca se les hunde un barco al perder; en la guerra pierden la mitad.',naval:25,keepShip:true},
  Dominio:{name:'Graneros del reino',text:'Los suministros rinden el doble: 1 por cada 20 soldados por día.',feed:20},
  Valle:{name:'Caballeros del Valle',text:'La caballería vale 2 de poder en vez de 1.5.',cavalry:4/3},
  Tormenta:{name:'Tierra de tormentas',text:'+20 % de poder al defender su tierra de los saqueadores. En saqueos y guerras, +1 al dado cuando defienden un castillo de su tierra.',defense:20},
  'Ríos':{name:'Los ríos son caminos',text:'Viajan un 20 % más rápido en misiones de Poniente.',riverSpeed:20},
  Dorne:{name:'Nunca doblegados',text:'+20 % de poder al defender su tierra de los saqueadores. En saqueos y guerras, +1 al dado cuando defienden un castillo de su tierra.',defense:20},
  ...settings.kingdomPassives};
// Segunda pasiva de cada reino. «grow» son las especies que crecen al doble de velocidad.
const kingdomCrafts={
  Valyria:{name:'Sangre de dragón',text:'Sus dragones y demás criaturas valyrias dan +15 % de poder.',creature:15},
  Norte:{name:'Manada del Norte',text:'Sus lobos huargos y mamuts crecen el doble de rápido.',grow:['Lobo huargo','Mamut']},
  Valle:{name:'Guardianes de las montañas',text:'+20 % de experiencia cuando defienden su tierra de los saqueadores o su reino está en guerra.',siegeXp:20},
  Tormenta:{name:'Arcos de la tormenta',text:'Sus arqueros dan +10 % de poder. En saqueos y guerras, además, +1 al dado si son al menos la cuarta parte de la tropa.',archers:10},
  Oeste:{name:'Jinetes del Oeste',text:'La caballería vale 2 de poder en vez de 1.5.',cavalry:4/3},
  Dominio:{name:'Tierra de reclutas',text:'Sus reclutables ganan el doble de experiencia, ganen o pierdan.',recruitXp:2},
  'Ríos':{name:'Cruce de caminos',text:'Repiten una expedición tras 2 días de descanso en vez de 3.',restCut:1},
  'Islas del Hierro':{name:'El precio del hierro',text:'+25 % de poder cuando asaltan a quien vuelve de una expedición.',ambush:25},
  Dorne:{name:'Cazadores del desierto',text:'+10 % de poder contra bestias voladoras. En saqueos y guerras, +1 al dado si el rival tiene alguna.',flying:10},
  ...settings.kingdomCrafts};
const housePassives={
  Targaryen:{name:'Fuego y sangre',text:'Sus dragones y demás criaturas valyrias dan +5 % de poder, que se suma al de Valyria.',creature:5},
  Belaerys:{name:'Guardianes de Obsidiana',text:'+10 % de poder de infantería.',infantry:10},
  Velaryon:{name:'Señores de las mareas',text:'Viajan un 20 % más rápido en misiones con barco.',seaSpeed:20},
  Blackfyre:{name:'Fuego Oscuro',text:'Viajan un 5 % más rápido si llevan un dragón.',dragonSpeed:5},
  Lannister:{name:'Siempre paga sus deudas',text:'+5 % de oro en todo, que se suma al del Oeste.',gold:5},
  Reyne:{name:'Minas de Castamere',text:'×1.5 de probabilidad de materiales.',material:1.5},
  Serrett:{name:'Escudos de plata',text:'Si pierden, su héroe tiene 10 % menos de probabilidad de caer (por ejemplo, 30 % en vez de 40 %). También aguanta más en pie en la guerra.',fall:10},
  Gardener:{name:'Crecer fuerte',text:'Todos los reclutables que lleven dan +5 % de poder.',recruits:5},
  Hightower:{name:'Iluminamos el camino',text:'+5 % de experiencia.',xp:5},
  Durrandon:{name:'Nuestra es la furia',text:'Cuando ganan, pierden un 25 % menos de tropas. También en saqueos y en cada choque de una guerra que ganen.',victoryLoss:.75},
  Tully:{name:'Familia, deber, honor',text:'Su resonancia cuenta un OC de más.',resonance:1},
  Hoare:{name:'Hierro y piedra',text:'+20 % de poder de asedio. En la guerra, además, +1 al dado cuando usan sus máquinas.',siege:20},
  Royce:{name:'Bronce y runas',text:'Si pierden, su héroe tiene 5 % menos de probabilidad de caer (por ejemplo, 35 % en vez de 40 %). También aguanta más en pie en la guerra. Además, +5 % de poder de infantería.',fall:5,infantry:5},
  Arryn:{name:'Tan alto como el honor',text:'+15 % de poder contra bestias voladoras. En saqueos y guerras, +1 al dado si el rival tiene alguna.',flying:15},
  Martell:{name:'Veneno de Dorne',text:'Quien pelee contra ellos en un asalto pierde como mínimo el 25 % de sus tropas, gane o pierda.',venom:.25},
  Dayne:{name:'Albor',text:'Aella Dayne, que porta Albor, tiene +10 % de poder mientras lleve un arma valyria. Además, +5 % de poder de infantería.',albor:'aella-dayne',alborPower:10,infantry:5},
  Greyjoy:{name:'Nosotros no sembramos',text:'+20 % de oro en misiones con barco.',seaGold:20},
  Stark:{name:'Siempre hay un Stark en Invernalia',text:'+10 % de poder al defender su aldea. En saqueos y guerras, +1 al dado cuando defienden un castillo suyo. Además, +5 % de poder de infantería.',defense:10,infantry:5},
  Bolton:{name:'Nuestras hojas están afiladas',text:'+15 % de poder al defender su aldea. En saqueos y guerras, +1 al dado cuando defienden un castillo suyo.',defense:15},
  ...settings.housePassives};
const heroHouseOf=id=>findHero(id)?.house||null;
function passivesOf(house){
  const kingdom=houseKingdom[house]||null;
  return {kingdom,realm:kingdomPassives[kingdom]||{},craft:kingdomCrafts[kingdom]||{},own:housePassives[house]||{}};
}
const growthRate=(heroId,species)=>passivesOf(heroHouseOf(heroId)).craft.grow?.includes(species)?2:1;
// Lo que las pasivas de una casa cambian en un destino concreto.
function passiveEffects(house,target){
  const fx={hero:0,army:0,infantry:0,archers:0,cavalry:1,recruits:0,siege:0,naval:0,creature:0,total:0,gold:0,xp:0,speed:0,feed:10,
    fall:0,victoryLoss:1,defeatLoss:null,keepShip:false,native:false,steel:1,material:1,resonance:0,names:[]};
  if(!house || !target)return fx;
  const {kingdom,realm,craft,own}=passivesOf(house), traits=missionTraits(target), id=target.id;
  const use=(passive,active)=>{if(active)fx.names.push(passive.name);return active;};
  if((kingdomMissions[kingdom]||[]).includes(id)){fx.native=true;fx.names.push('Criaturas nativas');}
  if(use(realm,realm.steel && target.rare===steel.pseudo))fx.steel=realm.steel;
  if(use(realm,realm.gold && !target.ambush))fx.gold+=realm.gold;
  if(use(realm,realm.cold && coldMissions.includes(id)))fx.total+=realm.cold;
  if(use(realm,realm.naval && traits.ship)){fx.naval+=realm.naval;fx.keepShip=!!realm.keepShip;}
  if(use(realm,!!realm.feed))fx.feed=realm.feed;
  if(use(realm,!!realm.cavalry))fx.cavalry=realm.cavalry;
  if(use(realm,!!realm.army))fx.army+=realm.army;
  if(use(realm,realm.riverSpeed && target.region==='Poniente'))fx.speed+=realm.riverSpeed;
  if(use(realm,realm.defeatLoss!=null))fx.defeatLoss=realm.defeatLoss;
  if(use(craft,craft.ambush && target.ambush))fx.total+=craft.ambush;
  for(const passive of [realm,craft]){
    if(use(passive,passive.defense && target.defense))fx.total+=passive.defense;
    if(use(passive,passive.flying && traits.flying))fx.total+=passive.flying;
    if(use(passive,!!passive.creature))fx.creature+=passive.creature;
    if(use(passive,!!passive.archers))fx.archers+=passive.archers;
    if(use(passive,passive.siegeXp && target.defense))fx.xp+=passive.siegeXp;
  }
  if(use(craft,!!craft.cavalry))fx.cavalry=craft.cavalry;
  if(use(own,!!own.creature))fx.creature+=own.creature;
  if(use(own,!!own.infantry))fx.infantry+=own.infantry;
  if(use(own,own.seaSpeed && traits.ship))fx.speed+=own.seaSpeed;
  if(use(own,own.boss && traits.boss))fx.total+=own.boss;
  if(use(own,own.gold && !target.ambush))fx.gold+=own.gold;
  if(use(own,own.material && target.rare))fx.material=own.material;
  if(use(own,!!own.fall))fx.fall+=own.fall;
  if(use(own,!!own.recruits))fx.recruits+=own.recruits;
  if(use(own,!!own.xp))fx.xp+=own.xp;
  if(use(own,own.victoryLoss!=null))fx.victoryLoss=own.victoryLoss;
  if(use(own,!!own.resonance))fx.resonance+=own.resonance;
  if(use(own,!!own.siege))fx.siege+=own.siege;
  if(use(own,own.flying && traits.flying))fx.total+=own.flying;
  if(use(own,!!own.hero))fx.hero+=own.hero;
  if(use(own,own.seaGold && traits.ship))fx.gold+=own.seaGold;
  if(use(own,own.defense && target.defense))fx.total+=own.defense;
  fx.names=[...new Set(fx.names)];
  return fx;
}
// Albor solo cuenta en manos de quien lo porta y con un arma valyria puesta.
const alborOf=(heroId,equipped)=>{
  const own=passivesOf(heroHouseOf(heroId)).own;
  return own.albor===heroId && /valyria$/.test(equipped?.arma||'')?own.alborPower:0;
};
// Con un dragón en la marcha, algunas casas viajan más rápido.
const dragonSpeed=(heroId,kit)=>kit?.dragon && !kit.captain?passivesOf(heroHouseOf(heroId)).own.dragonSpeed||0:0;
const venomOf=heroId=>passivesOf(heroHouseOf(heroId)).own.venom||0;
// Los reinos con esta pasiva ganan más experiencia mientras hay una guerra en su tierra.
const warXp=(rows,heroId)=>{
  const gain=passivesOf(heroHouseOf(heroId)).craft.siegeXp;
  return gain && atWar(rows,landOfHouse(heroHouseOf(heroId))).length?gain:0;
};
// Moral: +1 % de poder del ejército por cada nivel del OC que va en persona (el Capitán no da moral).
// Resonancia: con 2 OC de la misma casa en la partida, la moral vale ×1.5; con 3, ×2.
function resonanceCount(heroId,heroIds,kits={}){
  const house=heroHouseOf(heroId);
  if(!house || kits[heroId]?.captain)return 0;
  const same=[...new Set([heroId,...heroIds])].filter(id=>!kits[id]?.captain && heroHouseOf(id)===house).length;
  return Math.min(3,same+(passivesOf(house).own.resonance||0));
}
const resonanceScale=count=>count>=3?2:count===2?1.5:1;
function moraleOf(row,kit,count){
  if(!row?.hero || kit?.captain)return 0;
  return Math.round(levelAt(row.game?.xp||0)*resonanceScale(count)*10)/10;
}
// Poder de un héroe con lo que lleva: él con su equipo, su montura, su ejército y su barco.
// Si va un Capitán, el héroe no suma poder ni moral y no lleva su montura ni su equipo.
function memberPower(row,kit,target,days,ctx={}){
  const traits=missionTraits(target), fx=kitEffects(kit.items), game=row?.game||{}, equipped=game.equipped||{};
  const captain=!!kit.captain, pfx=passiveEffects(heroHouseOf(row?.hero),target);
  const resonance=ctx.resonance ?? resonanceCount(row?.hero,[],{[row?.hero]:kit});
  const morale=moraleOf(row,kit,resonance);
  const base=captain?0:heroBase(row?.hero,game);
  const gear=captain?0:Math.round(base*gearSlots.reduce((sum,slot)=>sum+wornPercent(game,slot,traits),0)/100);
  const hero=(base+gear)*(1+(fx.hero+pfx.hero+(captain?0:alborOf(row?.hero,equipped)))/100);
  const stable=stableOf(row?.hero,game);
  let mount=0, mountName='';
  const names=[];
  for(const id of kitBeasts(kit)){
    const beast=stable.find(entry=>entry.id===id);
    if(!beast || !kindOf(beast.species) || (captain && isRidden(beast.species)))continue;
    const view=beastView(beast,Date.now(),growthRate(row.hero,beast.species));
    const power=beastWorth(view,traits.ship);
    names.push(beast.name);
    mount+=pfx.creature && view.kind.name==='Dragón'?Math.round(power*(1+pfx.creature/100)):power;
  }
  mountName=names.join(', ');
  const soldiers=['arqueros','infanteria','caballeria'].reduce((sum,id)=>sum+(kit.troops[id]||0),0);
  let army=0;
  for(const unit of armyUnits.troops){
    const count=kit.troops[unit.id]||0;
    if(!count || !unit.power || (unit.noShip && traits.ship))continue;
    let each=unit.power*(traits.flying && unit.flying ? unit.flying : 1);
    if(unit.id==='infanteria')each*=1+pfx.infantry/100;
    if(unit.id==='arqueros')each*=1+pfx.archers/100;
    if(unit.id==='caballeria'){
      each*=pfx.cavalry;
      if(traits.ship){
        const riding=traits.landing?Math.min(count,horseRoom(kit,fx)):0;
        army+=riding*each+(count-riding);
        continue;
      }
    }
    army+=count*each;
  }
  if(Object.values(kit.recruits||{}).some(n=>n>0)){
    const {craft}=passivesOf(heroHouseOf(row?.hero));
    if(craft.recruitXp)pfx.names.push(craft.name);
  }
  for(const [id,count] of Object.entries(kit.recruits||{})){
    const group=stable.find(entry=>entry.id===id);
    if(group && isRecruit(group.species))army+=count*recruitWorth(group.species,recruitTier(group.xp||0),traits.ship)*(1+pfx.recruits/100);
  }
  for(const unit of armyUnits.siege){
    const count=kit.siege[unit.id]||0;
    if(!count || (unit.noShip && traits.ship) || (unit.only && traits.type!==unit.only))continue;
    army+=count*unit.power*((traits.flying && unit.flying) || (traits.boss && unit.boss) ? 2 : 1)*(1+pfx.siege/100);
  }
  // Las peleas contra jefes duran el mismo día: no piden suministros.
  const needed=days?Math.ceil(Math.ceil(soldiers/pfx.feed)*days):0;
  const fed=!soldiers || (kit.troops.suministros||0)>=needed;
  if(!fed)army*=.75;
  army*=1+(fx.army+pfx.army+morale+(!captain && equipped.reliquia===relicName?relicRules.army:0))/100;
  let naval=0;
  const hasShip=traits.ship && (armyUnits.ships.some(unit=>kit.ships[unit.id]>0) || fx.ship);
  if(traits.ship){
    naval=Math.max(0,...armyUnits.ships.filter(unit=>kit.ships[unit.id]>0).map(unit=>unit.power),fx.ship?armyUnits.ships[0].power:0);
    naval*=1+(fx.naval+pfx.naval)/100;
  }
  let total=hero+mount+army+naval;
  if(fx.scorpions)total*=1+(traits.flying||traits.boss?2*fx.scorpions:fx.scorpions)/100;
  if(fx.ram && traits.ship)total*=1+fx.ram/100;
  total*=1+pfx.total/100;
  // Confianza en quienes lo acompañan.
  const company=ctx.company||0;
  total*=1+company/100;
  return {...(company?{company}:{}),base,gear,hero:Math.round(hero),mount,mountName,army:Math.round(army),naval:Math.round(naval),total:Math.round(total),
    soldiers,needed,fed,hasShip,captain,morale,resonance,passives:pfx.names};
}
function powerNeed(target,difficulty,kits={},others=0){
  const boss=bossById(target?.id);
  if(!boss)return missionNeed(target,difficulty,others);
  // Cada fuego valyrio le quita un poco de vida.
  const fires=Math.min(2,Object.values(kits).reduce((sum,kit)=>sum+kitEffects(kit?.items).fire,0));
  return Math.max(1,Math.round((boss.life-bossRules.fire*fires)*(boss.need?boss.need/boss.life:bossRules.need)));
}
// 50 % del poder pedido o menos: 5 %. Igualado (hasta 105 %): 50 %. 125 %: 75 %. 150 % o más: siempre gana.
function winChance(power,need){
  const ratio=need>0?power/need:2;
  const chance=ratio<=.5?5:ratio<1?5+45*(ratio-.5)/.5:ratio<=1.05?50:ratio<1.25?50+25*(ratio-1.05)/.2:
    ratio<1.5?75+25*(ratio-1.25)/.25:100;
  return Math.round(chance*10)/10;
}
// Bajas máximas al ganar: hasta 105 % del poder pedido, la mitad de las tropas; con 125 %, el 10 %; con 150 % o más, ninguna.
// Al ganar se tira un número entre 0 y ese máximo para todo el grupo.
function victoryLossCap(power,need){
  const ratio=need>0?power/need:2;
  return ratio<=1.05?.5:ratio<1.25?.5-.4*(ratio-1.05)/.2:ratio<1.5?.1-.1*(ratio-1.25)/.25:0;
}
function partyPower(raid,rows){
  const target=raid.kind==='defense'?raiderHome(raid.house):raidTarget(raid.mission), kits=raid.kits||{};
  const origins=raid.origins||{}, days=raidDays(target,raid.difficulty,kits,raidLeader(raid),origins), trip=raidTrip(target,kits,raidLeader(raid),origins);
  const parts={};
  let total=0, ship=false;
  for(const id of raid.heroes){
    const part=memberPower(rows.find(row=>row.hero===id),{...emptyKit(),...kits[id]},target,trip?tripFor(trip,id).total/24:days,{resonance:resonanceCount(id,raid.heroes,kits),company:companyOf(id,raid.heroes).percent});
    parts[id]=part;
    total+=part.total;
    ship ||= part.hasShip;
  }
  const houses=!raid.kind && missionById(raid.mission)?otherHouses(raid.heroes):0, need=powerNeed(target,raid.difficulty,kits,houses);
  return {total,need,...(!raid.kind && missionById(raid.mission)?{pay:goldOf(target,raid.difficulty,houses)}:{}),...(houses?{houses}:{}),chance:winChance(total,need),parts,days,ship,...(trip?{trip}:{})};
}
// Un héroe bien equipado cae menos al perder: 40 % sin equipo, nunca menos de 5 %.
// Con el Corazón del Wyrm el héroe nunca cae.
const neverFalls=equipped=>equipped?.reliquia===relicName;
const fallChance=equipped=>Math.max(5,40-3*(gearValue(equipped?.arma)+gearValue(equipped?.armadura)));
// Al perder también se pierden máquinas de asedio, en la misma proporción que las tropas.
function siegeLosses(kit,rate){
  const lost={};
  for(const unit of armyUnits.siege){
    const n=unit.spent?0:Math.round((kit.siege?.[unit.id]||0)*rate);
    if(n)lost[unit.id]=n;
  }
  return lost;
}
const lossRates={victoria:.5,derrota:.3,retirada:.3,caida:.5,salvado:.3};
function checkEquipped(equipped,heroId,playerId,rows){
  const house=findHero(heroId)?.house;
  const stock=houseStock(heroId,rows), worn=houseWorn(rows,house,playerId);
  for(const slot of gearSlots){
    const item=equipped[slot];
    if(!item)continue;
    ensurePlayer(gearSlot(item)===slot,'Ese equipo no va en esa ranura.');
    ensurePlayer((stock.gear[item]||0)>(worn[item]||0),'Ese equipo ya no está libre en el inventario de la casa.');
  }
}
// Lo que un héroe lleva a la partida. Tropas, asedio y barcos los declara el jugador: salen de Discord.
// Bestias que salen: deben ser del establo, estar en casa y, si se montan, ir con su jinete.
function readBeasts(actor,kit,rider){
  ensurePlayer(kit?.beasts===undefined || (Array.isArray(kit.beasts) && kit.beasts.length<=200),'Revisa las bestias que llevas.');
  const stable=stableOf(actor.hero,actor.game), ids=kitBeasts(kit);
  for(const id of ids){
    const beast=stable.find(entry=>entry.id===id && !isRecruit(entry.species));
    ensurePlayer(beast,'Una de esas bestias no está en tu establo.');
    ensurePlayer(!(beast.hurt>Date.now()),beast.name+' está herida. Podrá salir en '+Math.max(1,Math.ceil((beast.hurt-Date.now())/36e5))+' h.');
    ensurePlayer(rider || !isRidden(beast.species),beast.name+' es una montura: solo sale si tu héroe va con ella.');
    ensurePlayer(!beastMarching(actor,id),beast.name+' está en otra marcha.');
    ensurePlayer(!kitBeasts(actor.game.raid?.kits?.[actor.hero]).includes(id),beast.name+' ya salió en tu partida actual.');
  }
  return ids;
}
function readKit(actor,input,target,difficulty,rows){
  const kit=input.kit||{}, heroId=actor.hero;
  ensurePlayer(typeof kit==='object' && !Array.isArray(kit),'Revisa la preparación de tu héroe.');
  const captain=kit.captain===true;
  ensurePlayer(!captain || !target.defense,'La aldea la defiende tu héroe en persona.');
  const amount=value=>{
    const n=value??0;
    ensurePlayer(Number.isInteger(n) && n>=0 && n<=1000000,'Revisa las cantidades de tu ejército.');
    return n;
  };
  const pick=(list,source)=>Object.fromEntries(list.map(unit=>[unit.id,amount(source?.[unit.id])]).filter(([,n])=>n>0));
  const stable=stableOf(heroId,actor.game);
  // Una página abierta antes del cambio todavía manda una sola montura.
  const beasts=readBeasts(actor,captain?{beasts:kit.beasts}:kit,!captain);
  const recruitsTaken={};
  for(const [id,value] of Object.entries(kit.recruits||{})){
    const n=amount(value);
    if(!n)continue;
    const group=stable.find(entry=>entry.id===id && isRecruit(entry.species));
    ensurePlayer(group && n<=group.count,'No tienes tantos reclutas en tu establo.');
    recruitsTaken[id]=n;
  }
  const items=Array.isArray(kit.items)?kit.items:[];
  ensurePlayer(items.length<=3,'Puedes llevar hasta 3 objetos de tienda.');
  const stock=houseStock(heroId,rows), names=new Set();
  for(const id of items){
    const item=shopItem(id);
    const reserved=stock.reserved[id]||0;
    ensurePlayer(item && itemFits(id,target,difficulty),'Este objeto no sirve en esta misión o dificultad.');
    ensurePlayer(item && (stock.items[id]||0)>reserved,'Ese objeto ya no está libre en el inventario de tu casa.');
    ensurePlayer(!names.has(item.name),'No puedes llevar dos objetos que hagan lo mismo.');
    names.add(item.name);
  }
  let horn=null;
  if(items.some(id=>itemKind(id)==='shop-horn')){
    ensurePlayer(['dificil','mortal'].includes(difficulty),'El Cuerno ancestral solo sirve en difícil o mortal.');
    ensurePlayer(!bossById(target.id) && zoneBeasts(target).includes(kit.horn),'Elige qué bestia garantiza el Cuerno ancestral.');
    horn=kit.horn;
  }
  const equipped={...(actor.game.equipped||{})};
  if(!captain)for(const slot of gearSlots)if(Object.hasOwn(kit,slot))equipped[slot]=kit[slot]||null;
  if(!captain)checkEquipped(equipped,heroId,actor.id,rows);
  return {kit:{troops:pick(armyUnits.troops,kit.troops),siege:pick(armyUnits.siege,kit.siege),ships:target.ship?pick(armyUnits.ships,kit.ships):{},
    mount:null,beasts,recruits:recruitsTaken,items:[...items],horn,...(captain?{captain:true}:{}),
    ...(beasts.some(id=>kindOf(stable.find(entry=>entry.id===id).species)?.name==='Dragón')?{dragon:true}:{})},equipped};
}
// Experiencia de batalla para la montura y los reclutas que fueron.
// Contra otros jugadores se gana el doble que contra la página.
const beastMarching=(row,id)=>(row?.game?.moves||[]).some(move=>move.beasts?.includes(id));
// La bestia va en la partida de su dueño, aunque todavía no haya salido.
const beastTaken=(row,id)=>beastMarching(row,id) || kitBeasts(row?.game?.raid?.kits?.[row.hero]).includes(id);
const beastAway=(row,id)=>beastMarching(row,id) || !!row?.game?.raid && !row.game.raid.waiting && kitBeasts(row.game.raid.kits?.[row.hero]).includes(id);
// Más difícil, más experiencia. En Normal se gana la base; si pierden, la mitad.
const beastShare={facil:.4,media:.7,normal:1,dificil:1.5,mortal:2,...settings.beastShare};
const fightShare=(difficulty,won)=>(beastShare[difficulty]??1)*(won?1:.5);
function beastXp(kind,{difficulty,won,boss=false,duel=false,rate=1,meal=0}){
  const base=boss?kind.boss*(won?1:.5):kind.battle*(duel?2:1)*fightShare(difficulty,won);
  return Math.round(base*rate*(1+meal/100));
}
// «trip»: solo las expediciones gastan la comida de la bestia.
function trainedStable(stable,kit,boss,now=Date.now(),heroId=null,duel=false,trip=false,difficulty='normal',won=true){
  const recruitRate=passivesOf(heroHouseOf(heroId)).craft.recruitXp||1;
  const next=stable.map(entry=>({...entry}));
  const news=[];
  for(const beastId of kitBeasts(kit)){
    const index=next.findIndex(entry=>entry.id===beastId);
    if(index>=0 && !(kit.captain && isRidden(next[index].species))){
      const kind=kindOf(next[index].species), rate=growthRate(heroId,next[index].species), before=growBeast(next[index],now,rate);
      const meal=trip?before.meal||0:0;
      const gain=beastXp(kind,{difficulty,won,boss,duel,rate,meal});
      const after=growBeast({...before,xp:before.xp+gain},now,rate);
      if(meal)delete after.meal;
      next[index]=after;
      news.push({name:after.name,species:after.species,xp:gain,level:after.level,rose:after.level>before.level,...(meal?{meal}:{})});
    }
  }
  for(const [id,count] of Object.entries(kit.recruits||{})){
    const index=next.findIndex(entry=>entry.id===id);
    if(index<0)continue;
    const group=next[index], gain=Math.max(1,Math.round((boss?recruitRules.boss:recruitRules.battle*(duel?2:1))*fightShare(difficulty,won)))*recruitRate;
    const xp=Math.min(recruitRules.cap,(group.xp||0)+gain);
    const moved=Math.min(count,group.count);
    if(moved>=group.count)next[index]={...group,xp};
    else{
      next[index]={...group,count:group.count-moved};
      next.push({id:crypto.randomUUID(),species:group.species,count:moved,xp});
    }
    news.push({name:group.species,species:group.species,xp:gain,count:moved,tier:recruitTier(xp),rose:recruitTier(xp)>recruitTier(group.xp||0)});
  }
  return {stable:joinRecruits(next),news};
}
// Quita objetos de la casa: primero de quien los usa, luego de sus compañeros y por último de los depósitos.
function takeFromHouse(rows,edit,heroId,group,item,count){
  const house=findHero(heroId)?.house;
  const own=rows.find(row=>row.hero===heroId);
  const mates=[own,...rows.filter(row=>row!==own && findHero(row.hero)?.house===house)].filter(Boolean);
  let left=count;
  const takeFrom=(bag)=>{
    const have=bag[group]?.[item]||0, taken=Math.min(have,left);
    if(!taken)return;
    bag[group]={...bag[group]};
    if(have>taken)bag[group][item]=have-taken; else delete bag[group][item];
    left-=taken;
  };
  for(const row of mates){if(!left)break; takeFrom(edit(row).game.bag);}
  for(const row of rows){
    if(!left)break;
    if(!row.game.coffers?.[house] || findHero(row.hero)?.house===house)continue;
    const copy=edit(row);
    const bag=openBag(copy.game.coffers[house]);
    takeFrom(bag);
    copy.game.coffers={...copy.game.coffers,[house]:bag};
  }
  return count-left;
}

// Regalos de quien dirige el rol: llegan una sola vez y quien los recibe les pone nombre.
const masterGifts=settings.masterGifts ?? [{id:'smilodon-maelor',hero:'maelor-velaryon',species:'Dientes de sable'},{id:'grifo-ovidia',hero:'ovidia-stark',species:'Grifo'},
  // Reyes, reinas y princesas que no tenían: quien ya tiene uno no recibe otro.
  ...['august-arryn','tyene-nymeros-martell','brandon-i-tully','vaegon-bolton','dragna-hoare'].map(hero=>({id:'grifo-'+hero,hero,species:'Grifo',once:true}))];
const newJourney = () => ({xp:0, breaks:[], raid:null,bag:emptyBag(),receipt:null});
const findHero = id => heroes.find(h => h.id === id);
const usedMessage = 'Otro jugador ya eligió a este héroe. Elige uno disponible.';
// Desde el reinicio hasta que el staff abre el juego, nadie sale. Lo decide el servidor.
let tripsShut=false;
const shutTrips=value=>{tripsShut=!!value;}, tripsClosed=()=>tripsShut, shutText='El juego se está reiniciando. Podrás jugar cuando el staff lo abra.';
const outings=['start','startTournament','ambush','acceptInvite','depart'];
const sessionMessage = 'La sesión cambió. Vuelve a entrar en tu cuenta.';
const staleMessage = 'Tu cuenta cambió en otra pestaña o dispositivo. Revisa los datos antes de continuar.';

// Una partida en espera se guarda en los participantes que ya han aceptado.
// Las invitaciones se leen desde la partida del creador y no reservan al invitado.
const mapActions=['eventGo','eventBack','eventTurn','huntCall','huntJoin','huntStrike','eggSay','guard','unguard','savePlan','post','unpost','armTrap','checkPost','saveRoute','dropRoute','fleetMode','spy','askTribute','answerTribute','dropTribute'];
const bondActions=['askPact','answerPact','dropPact','askWedding','answerWedding','dropWedding','holdWedding'];
const partyActions=['ritual','sharpen','warIntrude','declareWar','warInvite','warAnswer','warMove','warSplit','warMerge','warLead','warBack','warYield','freeHostage','sack','repair','startTournament','start','acceptInvite','declineInvite','leaveParty','disbandParty','turnRaid','quitRaid','depart','finish','equip','trainBeast','feedBeast','adoptBeast','releaseBeast','dismissTroops','giveBeast','takeGift','dropGift','nameBeast','sellGear','ambush',
  'travel','travelBack','raven','readRavens','sendAid','recallAid','invade','joinInvasion','declineInvasion','leaveInvasion','launchInvasion','cancelInvasion','endWar','declareLosses',...bondActions,...mapActions];
// Los piratas cierran el mar por donde pasaría el barco de la misión.
function sailSafe(mission,leader){
  if(!missionById(mission)?.ship)return;
  const out=legPoint(homeRealm(leader),leader), aim=legPoint(mission,leader), e=out && aim && eventLive('pirates').find(e=>passOf(out,aim,'barco',{id:e.id,x:e.x,y:e.y},true,[]).far<=eventRules.sea);
  ensurePlayer(!e,'Los piratas cerraron ese mar. Espera a que se vayan o échalos con tu flota desde el mapa.');
}
const raidLeader=raid=>raid?.leader||raid?.heroes?.[0];
const raidHouse=(raid,id)=>raid?.houses?.[id] || (id===raidLeader(raid) && raid?.house) || findHero(id)?.house;
// Lo que todos pueden ver de una partida ajena: quién la dirige, a dónde va y cuándo vuelve.
// Salen todos los héroes del grupo, cada uno con su casa y su vuelta. Nunca su poder ni sus tropas.
// Durante el regreso, los que vuelven a otro reino se ven como un grupo aparte.
function realmView(hero,rows,now=Date.now()){
  return rows.filter(p=>p.game?.raid && p.game.raid.kind!=='march' && !p.game.raid.heroes.includes(hero)).flatMap(p=>{
    const {raid}=p.game, trip=raid.waiting?null:tripFor(raid.power?.trip,p.hero);
    const split=!!raid.power?.trip?.groups && now>=raid.date+(trip.way+trip.stay)*36e5, lead=split?roadMates(raid,p.hero)[0]:raidLeader(raid);
    if(p.hero!==lead)return [];
    const {realm,...road}=trip||{}, ambush=raid.kind==='ambush';
    const crew=split?roadMates(raid,p.hero):roadCrew(raid), person=id=>{
      const own=raid.waiting?null:tripFor(raid.power?.trip,id);
      return {id,house:heroHouseOf(id),...(own?{home:own.realm||homeRealm(id),back:own.back}:{}),...(!raid.waiting && raid.kind!=='tournament' && raid.power?{end:raidHome(raid,id)}:{})};
    };
    return [{
      id:split?roadKey(raid,p.hero):raid.id,kind:raid.kind||(bossById(raid.mission)?'boss':'raid'),mission:raid.mission||null,destination:raid.destination,
      difficulty:raid.difficulty,date:raid.date,waiting:!!raid.waiting,paused:!!raid.paused,
      // De un asalto solo se sabe el lugar más cercano y el reino del que salieron las tropas.
      heroes:ambush?[]:[lead,...crew.filter(id=>id!==lead)].map(person),
      ...(ambush?{...(raid.turned?{}:{target:raid.target}),prey:raid.prey,near:raid.near||null,realm:landName(homeRealm(lead))}:trip?{home:realm||homeRealm(lead)}:{}),
      trip:trip?road:null,...(raid.turned?{turned:{at:raid.turned.at,home:raid.turned.home}}:{}),
      end:raid.waiting?null:raid.kind==='tournament'?tournamentEnd(raid):raid.power?raidHome(raid,p.hero):null
    }];
  }).sort((a,b)=>(a.end??Infinity)-(b.end??Infinity)||a.date-b.date);
}
function partyView(hero,rows){
  readBonds(rows);
  const realm=realmView(hero,rows);
  const kingdom=kingdomView(hero,rows);
  if(!hero)return {roster:[],invites:[],marches:realm,kingdom};
  const roster=rows.filter(p=>findHero(p.hero)).map(p=>({hero:p.hero,level:levelAt(p.game.xp),busy:!!p.game.raid,...(raidBreak(p.game)?{restUntil:Date.now()+raidBreak(p.game)}:{})}));
  const invites=rows.filter(p=>p.game.raid?.waiting && raidLeader(p.game.raid)===p.hero && p.game.raid.invited.includes(hero))
    .map(p=>p.game.raid);
  return {roster,invites,marches:realm,kingdom};
}
function raidPlan(member,input,asStaff){
  const mission=raidTarget(input.mission);
  ensurePlayer(mission,'Elige una misión del mapa.');
  ensurePlayer(asStaff || (!settings.page?.paused && !mission.closed),'El staff ha pausado las salidas a esta zona.');
  const house=input.house ?? input.party ?? member.house;
  ensurePlayer(raidHouses.includes(house),'Elige una de las casas de la lista.');
  ensurePlayer(typeof input.difficulty==='string' && Object.hasOwn(difficulties,input.difficulty),'Elige la dificultad.');
  return {mission:mission.id,destination:mission.name,house,party:'Casa '+house,point:missionPoint(mission),difficulty:input.difficulty};
}
const beastName=text=>typeof text==='string'?text.trim().replace(/\s+/g,' ').slice(0,30):'';
function partyChanges(rows,input,asStaff=false,revolts=[]){
  if(marchActions.includes(input.action))return marchChanges(rows,input);
  const actor=rows.find(p=>p.id===input.player);
  ensurePlayer(actor,sessionMessage);
  ensurePlayer(input.revision===actor.revision,staleMessage);
  const member=findHero(actor.hero);
  ensurePlayer(member,'Primero elige a tu héroe.');
  const byHero=id=>rows.find(p=>p.hero===id);
  const change=(p,diff)=>({...p,game:{...p.game,...diff},revision:p.revision+1});
  const action=input.action;
  // Equipo puesto y establo. El equipo se reserva en el inventario de la casa mientras alguien lo lleva.
  if(action==='equip'){
    ensurePlayer(!actor.game.raid,'No puedes cambiar el equipo durante una partida.');
    ensurePlayer(gearSlots.includes(input.slot),'Elige arma, armadura o reliquia.');
    const equipped={...(actor.game.equipped||{}),[input.slot]:input.item||null};
    checkEquipped(equipped,actor.hero,actor.id,rows);
    return [change(actor,{equipped})];
  }
  if(action==='sharpen'){
    const arm=actor.game.equipped?.arma, n=edgeOf(actor.game), edits=new Map(), edit=row=>{if(!edits.has(row.id))edits.set(row.id,{...row,revision:row.revision+1,game:{...row.game,bag:openBag(row.game.bag)}});return edits.get(row.id);};
    ensurePlayer(!actor.game.raid,'No puedes mejorar el arma durante una partida.');
    ensurePlayer(arm,'Ponte primero el arma que quieres mejorar.');
    ensurePlayer(input.item===arm,'Tu arma cambió. Vuelve a abrir el Herrero.');
    ensurePlayer(n<edgeRules.max,'Esa arma ya tiene las '+edgeRules.max+' mejoras.');
    const copy=edit(actor);
    ensurePlayer(copy.game.bag.gold>=edgeRules.gold,'Cuesta '+number.format(edgeRules.gold)+' de oro.');
    ensurePlayer(takeFromHouse(rows,edit,actor.hero,'materials',edgeRules.stone,edgeRules.need)===edgeRules.need,'Hacen falta '+edgeRules.need+' de vidriagón en el inventario de tu casa.');
    copy.game.bag.gold-=edgeRules.gold;copy.game.edge={...copy.game.edge,[arm]:n+1};
    return [...edits.values()];
  }
  // El equipo es de la casa: lo vende cualquiera y el oro es para quien vende.
  if(action==='sellGear'){
    const price=sellPrice(input.item), count=Number(input.count), stock=houseStock(actor.hero,rows);
    ensurePlayer(price,'Eso no se puede vender.');
    const slot=gearSlots.find(slot=>actor.game.equipped?.[slot]===input.item), loose=(stock.gear[input.item]||0)-(stock.worn[input.item]||0);
    ensurePlayer(Number.isInteger(count) && count>=1 && loose+(slot?1:0)>=count,'La casa no tiene tantas piezas libres.');
    ensurePlayer(count<=loose || !actor.game.raid,'La llevas puesta en una partida. Espera a que vuelva tu héroe.');
    const edits=new Map();
    const edit=row=>{
      if(!edits.has(row.id))edits.set(row.id,{...row,revision:row.revision+1,game:{...row.game,bag:openBag(row.game.bag)}});
      return edits.get(row.id);
    };
    const copy=edit(actor);
    ensurePlayer(takeFromHouse(rows,edit,actor.hero,'gear',input.item,count)===count,'La casa no tiene tantas piezas libres.');
    copy.game.bag.gold+=price*count;
    // Si vendes la que llevas, te la quitas.
    if(count>loose){copy.game.equipped={...copy.game.equipped,[slot]:null};dullEdge(copy.game,input.item);}
    return [...edits.values()];
  }
  if(action==='trainBeast'){
    const stable=[...stableOf(actor.hero,actor.game)];
    const index=stable.findIndex(entry=>entry.id===input.beast && !isRecruit(entry.species));
    ensurePlayer(index>=0,'Esa bestia no está en tu establo.');
    const grown=growBeast(stable[index],Date.now(),growthRate(actor.hero,stable[index].species)), kind=kindOf(grown.species);
    ensurePlayer(kind.stats.includes(input.stat),'Elige una estadística de la lista.');
    const spent=Object.values(grown.stats||{}).reduce((sum,value)=>sum+value,0);
    ensurePlayer(kind.points(grown.level)-spent>=1,'Tu bestia no tiene puntos libres.');
    stable[index]={...grown,stats:{...grown.stats,[input.stat]:(grown.stats?.[input.stat]||0)+1}};
    return [change(actor,{stable})];
  }
  if(action==='feedBeast'){
    const stable=[...stableOf(actor.hero,actor.game)];
    const index=stable.findIndex(entry=>entry.id===input.beast && !isRecruit(entry.species));
    ensurePlayer(index>=0,'Esa bestia no está en tu establo.');
    const food=itemKind(input.item)==='shop-food' && shopItem(input.item);
    ensurePlayer(food,'Elige una comida del inventario.');
    const stock=houseStock(actor.hero,rows);
    ensurePlayer((stock.items?.[food.id]||0)-(stock.reserved?.[food.id]||0)>=1,'La casa no tiene esa comida.');
    const grown=growBeast(stable[index],Date.now(),growthRate(actor.hero,stable[index].species));
    ensurePlayer(grown.level<topLevel(kindOf(grown.species)),'Tu bestia ya está en su nivel máximo.');
    ensurePlayer(!grown.meal,'Tu bestia ya comió. Podrás darle otra comida cuando vuelva de su próxima expedición.');
    ensurePlayer(!beastAway(actor,grown.id),'Tu bestia está fuera. Dale de comer cuando vuelva.');
    stable[index]={...grown,meal:foodXp[food.rarity]};
    const edits=new Map();
    const edit=row=>{
      if(!edits.has(row.id))edits.set(row.id,{...row,revision:row.revision+1,game:{...row.game,bag:openBag(row.game.bag)}});
      return edits.get(row.id);
    };
    const copy=edit(actor);
    ensurePlayer(takeFromHouse(rows,edit,actor.hero,'items',food.id,1),'La casa no tiene esa comida.');
    copy.game.stable=stable;
    return [...edits.values()];
  }
  // El ritual de Moraathis: la página cobra la ofrenda y el staff responde en Discord.
  if(action==='ritual'){
    const who=cleanText(input.who,riteRules.who), ask=cleanText(input.ask,riteRules.ask);
    ensurePlayer(!actor.game.captive,'Tu héroe es rehén. No puede hacer el ritual hasta que lo suelten.');
    ensurePlayer(!actor.game.ritual || actor.game.ritual.answered,'Ya tienes un ritual esperando respuesta en Discord.');
    ensurePlayer(who,'Escribe con quién quieres hablar.');
    ensurePlayer(ask,'Escribe qué quieres decirle o preguntarle.');
    const edits=new Map();
    const edit=row=>{
      if(!edits.has(row.id))edits.set(row.id,{...row,revision:row.revision+1,game:{...row.game,bag:openBag(row.game.bag)}});
      return edits.get(row.id);
    };
    const copy=edit(actor);
    ensurePlayer(takeFromHouse(rows,edit,actor.hero,'items',riteRules.goat,riteRules.goats)===riteRules.goats,'Faltan sementales cabríos. El ritual pide '+riteRules.goats+'.');
    copy.game.ritual={id:crypto.randomUUID(),at:Date.now(),who,ask};
    return [...edits.values()];
  }
  if(action==='adoptBeast'){
    ensurePlayer(!brokenFor(rows,actor.hero,'establos'),'Los establos de tu castillo están dañados. Paga el arreglo en Mi gestión.');
    const species=input.species, recruit=isRecruit(species);
    ensurePlayer(!recruit || !actor.game.raid,'Espera a que vuelva tu héroe para mover sus reclutas.');
    ensurePlayer(recruit || kindOf(species),'Esa bestia no se puede llevar al establo.');
    const count=recruit?Number(input.count):1;
    ensurePlayer(Number.isInteger(count) && count>=1 && count<=10000,'Elige cuántas llevar.');
    const stock=houseStock(actor.hero,rows);
    ensurePlayer(!recruit || count<=recruitRoom(actor)+(actor.game.bag?.beasts?.[species]||0),'Puedes tener hasta '+recruitRules.limit+' tropas mágicas. Te caben '+recruitRoom(actor)+' más.');
    ensurePlayer((stock.beasts[species]||0)-(stock.villageUnits?.[species]||0)>=count,'No hay tantas unidades libres en la casa.');
    const mates=houseBags(rows,input);
    let left=count;
    for(const mate of mates){
      const have=mate.bag.beasts[species]||0, taken=Math.min(have,left);
      if(!taken)continue;
      mate.used=true;
      left-=taken;
      mate.bag.beasts={...mate.bag.beasts};
      if(have>taken)mate.bag.beasts[species]=have-taken; else delete mate.bag.beasts[species];
      if(!left)break;
    }
    ensurePlayer(!left,'No hay tantas en el inventario de la casa.');
    const stable=[...stableOf(actor.hero,actor.game)];
    if(recruit){
      const index=stable.findIndex(entry=>entry.species===species && !(entry.xp||0));
      if(index>=0)stable[index]={...stable[index],count:stable[index].count+count};
      else stable.push({id:crypto.randomUUID(),species,count,xp:0});
    }else{
      const name=beastName(input.name)||species;
      ensurePlayer(beastName(input.name) || !isRidden(species),'Ponle un nombre a tu montura.');
      stable.push({id:crypto.randomUUID(),species,name,level:1,xp:0,stats:{},clock:Date.now()});
    }
    return changedBags(mates).map(row=>row.id===actor.id?{...row,game:{...row.game,stable}}:row);
  }
  if(action==='dismissTroops'){
    const entry=stableOf(actor.hero,actor.game).find(e=>e.id===input.beast && isRecruit(e.species));
    ensurePlayer(entry,'Esas tropas ya no están en tu establo.');
    const free=entry.count-(actor.game.raid?.kits?.[actor.hero]?.recruits?.[entry.id]||0);
    ensurePlayer(Number.isInteger(input.count) && input.count>=1 && input.count<=free,free?'Elige entre 1 y '+number.format(free)+'.':'Están en una partida. Espera a que vuelvan.');
    return [change(actor,{stable:stableOf(actor.hero,actor.game).map(e=>e===entry || e.id===entry.id?{...e,count:e.count-input.count}:e).filter(e=>!isRecruit(e.species) || e.count>0)})];
  }
  if(action==='releaseBeast'){
    const stable=[...stableOf(actor.hero,actor.game)];
    const index=stable.findIndex(entry=>entry.id===input.beast);
    ensurePlayer(index>=0,'Esa bestia no está en tu establo.');
    const entry=stable[index];
    ensurePlayer(!isRecruit(entry.species) || !actor.game.raid,'Espera a que vuelva tu héroe para mover sus reclutas.');
    ensurePlayer(!beastTaken(actor,entry.id),(entry.name||entry.species)+' está fuera. Espera a que vuelva.');
    ensurePlayer(!entry.signature,'Las bestias de tu ficha no se pueden devolver.');
    const count=isRecruit(entry.species)?Number(input.count):1;
    ensurePlayer(Number.isInteger(count) && count>=1 && count<=(entry.count||1),'Elige cuántas devolver.');
    if(isRecruit(entry.species) && count<entry.count)stable[index]={...entry,count:entry.count-count};
    else stable.splice(index,1);
    const bag=openBag(actor.game.bag);
    bag.beasts={...bag.beasts,[entry.species]:(bag.beasts[entry.species]||0)+count};
    return [change(actor,{stable,bag})];
  }
  // Dar una montura a otro jugador. Queda apartada hasta que la acepte y le ponga nombre.
  if(action==='giveBeast'){
    const target=rows.find(p=>p.hero && p.hero===input.to);
    ensurePlayer(target && findHero(target.hero),'Elige a un héroe que tenga jugador.');
    ensurePlayer(target.id!==actor.id,'Esa montura ya es tuya.');
    ensurePlayer((target.game.gifts||[]).length<20,'Ese jugador tiene demasiados regalos sin abrir.');
    const gift={id:crypto.randomUUID(),from:actor.hero,at:Date.now(),level:1,xp:0,stats:{}};
    let edited;
    if(input.beast){
      const stable=[...stableOf(actor.hero,actor.game)], index=stable.findIndex(entry=>entry.id===input.beast), entry=stable[index];
      ensurePlayer(entry,'Esa bestia no está en tu establo.');
      ensurePlayer(!entry.signature,'Las bestias de tu ficha no se pueden dar.');
      ensurePlayer(isRidden(entry.species),'Solo se pueden dar monturas.');
      ensurePlayer(!beastAway(actor,entry.id) && !kitBeasts(actor.game.raid?.kits?.[actor.hero]).includes(entry.id),entry.name+' está fuera. Espera a que vuelva.');
      const grown=growBeast(entry,Date.now(),growthRate(actor.hero,entry.species));
      stable.splice(index,1);
      Object.assign(gift,{species:grown.species,level:grown.level,xp:grown.xp,stats:grown.stats||{},name:entry.name});
      edited=[change(actor,{stable})];
    }else{
      const species=input.species, stock=houseStock(actor.hero,rows), mates=houseBags(rows,input);
      ensurePlayer(typeof species==='string' && isRidden(species),'Solo se pueden dar monturas.');
      ensurePlayer((stock.beasts[species]||0)>=1,'La casa no tiene esa montura libre.');
      const mate=mates.find(m=>m.bag.beasts[species]>0);
      mate.used=true;
      mate.bag.beasts={...mate.bag.beasts};
      if(mate.bag.beasts[species]>1)mate.bag.beasts[species]--;else delete mate.bag.beasts[species];
      gift.species=species;
      edited=changedBags(mates);
    }
    const base=edited.find(row=>row.id===target.id), row=base||{...target,revision:target.revision+1}, others=edited.filter(row=>row.id!==target.id);
    const game={...row.game,gifts:[...(row.game.gifts||[]),gift]};
    return [...others,{...row,game:ravenTo(game,findHero(actor.hero).name+' te da una montura: '+gift.species+'. Ábrela en Equipo y bestias y ponle nombre.')}];
  }
  if(action==='takeGift'){
    const gift=(actor.game.gifts||[]).find(g=>g.id===input.gift), name=beastName(input.name);
    ensurePlayer(gift,'Ese regalo ya no está.');
    ensurePlayer(name,'Ponle un nombre a tu montura.');
    const {species,level,xp,stats}=gift;
    return [change(actor,{gifts:actor.game.gifts.filter(g=>g.id!==gift.id),stable:[...stableOf(actor.hero,actor.game),{id:crypto.randomUUID(),species,name,level,xp,stats,clock:Date.now()}]})];
  }
  // Devolver un regalo, o recuperar uno que todavía no aceptaron.
  if(action==='dropGift'){
    const holder=rows.find(p=>(p.game?.gifts||[]).some(g=>g.id===input.gift)), gift=holder?.game.gifts.find(g=>g.id===input.gift);
    ensurePlayer(gift?.from && (holder.id===actor.id || gift.from===actor.hero),'Ese regalo ya no está.');
    const giver=byHero(gift.from)||holder, {species,level,xp,stats}=gift, back={id:crypto.randomUUID(),species,name:gift.name||species,level,xp,stats,clock:Date.now()};
    const edits=new Map(), edit=row=>{if(!edits.has(row.id))edits.set(row.id,{...row,revision:row.revision+1,game:{...row.game}});return edits.get(row.id);};
    const from=edit(holder), to=edit(giver);
    from.game.gifts=from.game.gifts.filter(g=>g.id!==gift.id);
    to.game.stable=[...stableOf(giver.hero,to.game),back];
    if(holder.id===actor.id && giver.id!==actor.id)to.game=ravenTo(to.game,findHero(actor.hero).name+' te devolvió la montura: '+species+'. Está en tu establo.');
    return [...edits.values()];
  }
  // Las monturas que llegaron sin nombre se pueden nombrar una vez.
  if(action==='nameBeast'){
    const stable=[...stableOf(actor.hero,actor.game)], index=stable.findIndex(entry=>entry.id===input.beast), entry=stable[index], name=beastName(input.name);
    ensurePlayer(entry && !entry.signature && isRidden(entry.species) && entry.name===entry.species,'Esa montura ya tiene nombre.');
    ensurePlayer(name,'Ponle un nombre a tu montura.');
    stable[index]={...entry,name};
    return [change(actor,{stable})];
  }
  ensurePlayer(asStaff || !tripsShut || !outings.includes(action),shutText);
  if(action==='startTournament'){
    ensurePlayer(!actor.game.raid,'Tu héroe ya está participando en otra actividad.');
    ensurePlayer(input.hero===actor.hero,'Solo tu héroe puede competir por tu cuenta.');
    ensurePlayer(asStaff || !settings.page?.paused,'El staff ha pausado los torneos.');
    const rest=tournamentRest(actor.game,input.venue);
    const pause=tournamentBreak(actor.game);
    ensurePlayer(asStaff || !pause,'Tu héroe acaba de competir. Podrá ir a otro torneo en '+hoursText(Math.max(1/60,Math.ceil(pause/6e4)/60))+'.');
    ensurePlayer(asStaff || !rest,'Tu héroe ya compitió en esta sede. Podrá volver en '+restText(rest)+'. Las demás sedes están abiertas.');
    ensurePlayer(!input.invited && !input.heroes && !input.house && !input.party && !input.army && !input.fleet && !input.ship && !input.troops,
      'Solo puede participar tu héroe, sin acompañantes, tropas ni barcos.');
    return [change(actor,{raid:tournamentEntry(actor,input),receipt:null,tournamentsAt:tournamentLog(actor.game)})];
  }
  if(action==='start'){
    const boss=bossById(input.mission);
    if(boss)ensurePlayer(bossWindow(Date.now(),boss).open,bossShut(boss));
    ensurePlayer(!actor.game.raid,'Tu héroe ya está en una partida.');
    ensurePlayer(input.hero===actor.hero,'Solo puedes salir con tu propio héroe.');
    const invited=input.invited??[];
    ensurePlayer(Array.isArray(invited) && invited.length<crewMax(input.mission),'Solo caben '+crewMax(input.mission)+' héroes, incluido el creador.');
    ensurePlayer(housesIn([actor.hero,...invited])<=houseMax(input.mission),boss?tooManyHouses(boss):'');
    ensurePlayer(asStaff || !bossBeaten(actor.game,input.mission),'Ya venciste a este jefe. Podrás volver el próximo domingo.');
    ensurePlayer(new Set([actor.hero,...invited]).size===invited.length+1,'Un héroe no puede ocupar dos plazas.');
    for(const id of invited){
      const target=byHero(id);
      ensurePlayer(target && findHero(id),'Invita a un héroe vinculado a un jugador.');
      ensurePlayer(!target.game.raid,'Uno de los héroes ya está en una partida.');
      ensurePlayer(asStaff || !bossBeaten(target.game,input.mission),findHero(id).name+' ya venció a este jefe este domingo.');
      ensurePlayer(asStaff || boss || !missionRest(target.game,input.mission),findHero(id).name+' todavía descansa de esta expedición.');
      ensurePlayer(asStaff || boss || !raidBreak(target.game),findHero(id).name+' acaba de volver de una expedición. Podrá salir en '+restText(raidBreak(target.game))+'.');
    }
    const plan=raidPlan(member,input,asStaff), target=raidTarget(plan.mission);
    const rest=boss?0:missionRest(actor.game,plan.mission);
    ensurePlayer(asStaff || !rest,'Tu héroe descansa de esta expedición. Podrá repetirla en '+restText(rest)+'.');
    ensurePlayer(asStaff || boss || !raidBreak(actor.game),'Tu héroe descansa '+tripRules.breakHours+' horas entre expediciones. Podrá salir en '+restText(raidBreak(actor.game))+'.');
    if(!boss && !asStaff && !invited.length)sailSafe(plan.mission,actor.hero);
    const {kit,equipped}=readKit(actor,input,target,plan.difficulty,rows);
    const raid={id:crypto.randomUUID(),date:Date.now(),leader:actor.hero,heroes:[actor.hero],invited:[...invited],
      waiting:invited.length>0,...plan};
    raid.houses={[actor.hero]:raid.house};
    raid.origins={[actor.hero]:baseOf(actor)};
    raid.kits={[actor.hero]:kit};
    const ready={...actor,game:{...actor.game,equipped}};
    const power=partyPower(raid,[ready]);
    if(raid.waiting)raid.preview=power;
    else{
      raid.power=power;
      ensurePlayer(!target.ship || power.ship,'Esta misión necesita mínimo 1 barco.');
    }
    return [change(actor,{raid,receipt:null,equipped,tournamentsAt:tournamentLog(actor.game)})];
  }
  if(action==='ambush')return [change(actor,startAmbush(rows,actor,input))];
  // Salirse de un torneo o de la defensa de la aldea: no se gana ni se pierde nada y todo vuelve al momento.
  if(action==='quitRaid'){
    const mine=actor.game.raid;
    ensurePlayer(mine && mine.id===input.raid,'La partida ya no está disponible.');
    ensurePlayer(['tournament','defense'].includes(mine.kind),'Solo puedes abandonar un torneo o la defensa de tu aldea.');
    ensurePlayer(asStaff || (!mine.paused && !settings.page?.paused),'Esta partida está en pausa.');
    ensurePlayer(canQuit(mine),'Ya terminó. Mira el resultado.');
    return [change(actor,{raid:null})];
  }
  const replying=action==='acceptInvite'||action==='declineInvite';
  const source=replying ? rows.find(p=>p.game.raid?.id===input.raid && raidLeader(p.game.raid)===p.hero) : actor;
  const original=source?.game.raid;
  ensurePlayer(original && original.id===input.raid,'La partida ya no está disponible.');
  ensurePlayer(original.kind!=='march','Tu héroe está en una marcha. Míralo en Estado del reino.');
  ensurePlayer(original.kind!=='defense','Resuelve el ataque desde la defensa de la aldea.');
  const leader=raidLeader(original);
  const boss=bossById(original.mission);
  const raid={...original,leader,house:original.house||findHero(leader)?.house,heroes:[...original.heroes],invited:[...(original.invited||[])]};
  raid.houses=Object.fromEntries(raid.heroes.map(id=>[id,raidHouse(raid,id)]));
  const members=roadCrew(raid).map(byHero);
  ensurePlayer(members.length>=1 && raid.heroes.length<=crewMax(original.mission) && members.every(p=>p?.game.raid?.id===raid.id) &&
    raid.heroes[0]===leader && new Set(raid.heroes).size===raid.heroes.length,staleMessage);
  const canRun=asStaff || (!raid.paused && !settings.page?.paused);
  const isLeader=actor.hero===leader || asStaff;
  const sync=()=>members.map(p=>change(p,{raid}));
  if(replying){
    ensurePlayer(raid.waiting && raid.invited.includes(actor.hero),'Esa invitación ya no está disponible.');
    raid.invited=raid.invited.filter(id=>id!==actor.hero);
    if(action==='declineInvite')return sync();
    if(boss)ensurePlayer(bossWindow(Date.now(),boss).open,bossShut(boss));
    ensurePlayer(canRun && !missionById(raid.mission)?.closed,'La misión está en pausa.');
    ensurePlayer(!actor.game.raid,'Ya estás en una partida.');
    ensurePlayer(boss || !missionRest(actor.game,raid.mission),'Tu héroe descansa de esta expedición. Podrá repetirla en '+restText(missionRest(actor.game,raid.mission))+'.');
    ensurePlayer(boss || !raidBreak(actor.game),'Tu héroe descansa '+tripRules.breakHours+' horas entre expediciones. Podrá salir en '+restText(raidBreak(actor.game))+'.');
    ensurePlayer(members.length<crewMax(raid.mission) && !raid.heroes.includes(actor.hero),'La partida está llena.');
    ensurePlayer(housesIn([...raid.heroes,actor.hero])<=houseMax(raid.mission),boss?tooManyHouses(boss):'');
    ensurePlayer(!bossBeaten(actor.game,raid.mission),'Ya venciste a este jefe. Podrás volver el próximo domingo.');
    ensurePlayer(input.difficulty===raid.difficulty && input.mission===raid.mission,
      'Los datos de la partida cambiaron. Revisa la invitación.');
    const house=input.house??member.house;
    ensurePlayer(raidHouses.includes(house),'Elige una de las casas de la lista.');
    raid.houses[actor.hero]=house;
    const {kit,equipped}=readKit(actor,input,raidTarget(raid.mission),raid.difficulty,rows);
    raid.kits={...raid.kits,[actor.hero]:kit};
    raid.origins={...raid.origins,[actor.hero]:baseOf(actor)};
    checkPartyKit(raid);
    raid.heroes.push(actor.hero);
    raid.preview=partyPower(raid,[...members,{...actor,game:{...actor.game,equipped}}]);
    return [...sync(),change(actor,{raid,receipt:null,equipped,tournamentsAt:tournamentLog(actor.game)})];
  }
  ensurePlayer(raid.heroes.includes(actor.hero),sessionMessage);
  if(action==='leaveParty'){
    ensurePlayer(raid.waiting && !isLeader && canRun,'No puedes salir de esta partida.');
    raid.heroes=raid.heroes.filter(id=>id!==actor.hero);
    delete raid.houses[actor.hero];
    raid.kits={...raid.kits};
    delete raid.kits[actor.hero];
    raid.preview=partyPower(raid,rows);
    return members.map(p=>change(p,{raid:p.id===actor.id?null:raid}));
  }
  // El resultado lo puede ver cualquiera del grupo que ya volvió; lo demás lo decide el líder.
  ensurePlayer(isLeader || action==='finish','Solo quien creó la partida o el staff puede dirigirla.');
  if(action==='turnRaid'){
    ensurePlayer(canRun,'Esta partida está en pausa.');
    ensurePlayer(!raid.waiting && (!raid.kind || raid.kind==='ambush') && raid.power?.trip,'Solo una expedición o un asalto en marcha puede dar media vuelta.');
    ensurePlayer(!raid.turned,'Tu grupo ya va de vuelta a casa.');
    ensurePlayer(canTurn(raid),'Tu grupo ya llegó. Ahora hay que esperar a que vuelva.');
    raid.turned=turnedRaid(raid,Date.now()).turned;
    return sync();
  }
  if(action==='disbandParty'){
    ensurePlayer(asStaff || (raid.waiting && canRun),'La incursión ya está en marcha.');
    return members.map(p=>change(p,{raid:null}));
  }
  if(asStaff && (action==='pause'||action==='resume')){raid.paused=action==='pause';return sync();}
  if(asStaff && action==='edit'){
    if(boss || bossById(input.mission))ensurePlayer(original.mission===input.mission,'No se puede cambiar el destino de una incursión de jefe.');
    if(raid.kind==='tournament')return [change(actor,{raid:tournamentEntry(actor,input,raid)})];
    Object.assign(raid,raidPlan(findHero(leader),input,true));
    for(const id of raid.heroes){
      const house=id===leader?raid.house:(input.houses?.[id]??raid.houses[id]);
      ensurePlayer(raidHouses.includes(house),'Revisa las casas de la partida.');
      raid.houses[id]=house;
    }
    checkPartyKit(raid);
    if(!raid.waiting){
      const revised=partyPower(raid,rows);
      ensurePlayer(!raidTarget(raid.mission).ship || revised.ship,'Falta un barco para este destino.');
      raid.power=revised;
    }else raid.preview=partyPower(raid,rows);
    return sync();
  }
  ensurePlayer(canRun,'Esta partida está en pausa.');
  if(action==='depart'){
    if(boss)ensurePlayer(bossWindow(Date.now(),boss).open,bossShut(boss));
    ensurePlayer(raid.waiting,'Esta partida ya salió.');
    ensurePlayer(asStaff || !missionById(raid.mission)?.closed,'El staff ha pausado las salidas a esta zona.');
    checkPartyKit(raid);
    const power=partyPower({...raid,waiting:false},rows);
    ensurePlayer(!raidTarget(raid.mission)?.ship || power.ship,'Esta misión necesita mínimo 1 barco en el grupo.');
    if(!boss && !asStaff)sailSafe(raid.mission,raidLeader(raid));
    raid.waiting=false;raid.invited=[];raid.date=Date.now();raid.power=power;delete raid.preview;
    return sync();
  }
  ensurePlayer(action==='finish' && !raid.waiting,'La incursión no está activa.');
  ensurePlayer(!raid.turned,'Tu grupo va de vuelta a casa. No hay resultado que ver.');
  ensurePlayer(asStaff || !settings.page?.staffOnly,'Esta incursión está bajo control del staff.');
  if(raid.kind==='tournament'){
    ensurePlayer(asStaff || Date.now()>=tournamentEnd(raid),'El torneo todavía no ha terminado.');
    return [change(actor,resolveTournament(actor,raid,asStaff?input:{...input,won:undefined}))];
  }
  if(raid.kind==='ambush')return settleAmbush(rows,raid,actor,revolts);
  const mates=roadMates(raid,actor.hero);
  return settleBattle(rows,raid,members,input,asStaff,revolts,Date.now(),asStaff?members:members.filter(p=>mates.includes(p.hero)));
}
// Quienes siguen en la partida: los que ya volvieron y cobraron salen de ella.
const roadCrew=raid=>raid.heroes.filter(id=>!raid.done?.includes(id));
function checkPartyKit(raid){
  const target=raidTarget(raid.mission);
  let fires=0;
  for(const kit of Object.values(raid.kits||{})){
    ensurePlayer((kit.items||[]).every(id=>itemFits(id,target,raid.difficulty)),'Hay objetos que no sirven en este destino.');
    if(kit.horn)ensurePlayer(zoneBeasts(target).includes(kit.horn),'El cuerno requiere una bestia de esta zona.');
    fires+=kitEffects(kit.items).fire;
  }
  ensurePlayer(fires<=2,'El grupo puede usar hasta dos fuegos valyrios por pelea.');
}
// Expediciones, jefes y defensas comparten tirada, desgaste, entrenamiento y recompensas.
// El combate se tira una sola vez, cuando vuelve el primer grupo. Los demás guardan ese resultado y cobran al llegar a su casa.
function settleBattle(rows,raid,members,input,asStaff,revolts=[],now=Date.now(),batch=members){
  const past=raid.result;
  const defense=raid.kind==='defense';
  const mission=defense?raiderHome(raid.house):raidTarget(raid.mission);
  const boss=bossById(raid.mission);
  ensurePlayer(mission,'No se encontró la misión.');
  // El staff puede imponer un resultado. Si no, la página lo tira con la probabilidad del poder.
  // Las partidas en curso de la edición anterior se cierran con sus reglas originales.
  const legacy=!raid.kits && !raid.power;
  const forced=(asStaff || legacy) && typeof input.won==='boolean';
  const snapshot=raid.power || partyPower(raid,rows);
  const home=raidHome({...raid,power:snapshot},batch[0].hero);
  if(!forced)ensurePlayer(now>=home,'La incursión todavía no ha vuelto.');
  const roll=()=>crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;
  const won=past?past.won:forced?input.won:giftRaids.has(raid.id) || roll()*100<snapshot.chance;
  const victoryRate=past?past.rate:won && !snapshot.sure?roll()*victoryLossCap(snapshot.total,snapshot.need):0;
  const kits=Object.fromEntries(members.map(p=>[p.hero,{...emptyKit(),...raid.kits?.[p.hero]}]));
  const effects=Object.fromEntries(members.map(p=>[p.hero,kitEffects(kits[p.hero].items)]));
  const passives=Object.fromEntries(members.map(p=>[p.hero,passiveEffects(heroHouseOf(p.hero),mission)]));
  const outcomes=past?past.outcomes:Object.fromEntries(members.map(p=>{
    const fx=effects[p.hero];
    if(won)return [p.hero,'victoria'];
    if(forced)return [p.hero,input.fallen?(fx.revive?'salvado':'caida'):'derrota'];
    if(fx.retreat)return [p.hero,'retirada'];
    // El Capitán no arriesga al héroe: nunca cae.
    if(kits[p.hero].captain || neverFalls(p.game.equipped))return [p.hero,'derrota'];
    if(roll()*100<Math.max(5,fallChance(p.game.equipped)-passives[p.hero].fall))return [p.hero,fx.revive?'salvado':'caida'];
    return [p.hero,'derrota'];
  }));
  // Una tirada independiente por casa. Los objetos de sus héroes mejoran esa tirada.
  const lots=new Map(past?.lots||[]);
  if(won && !defense && !past)for(const p of members){
    const house=raid.houses[p.hero];
    if(lots.has(house))continue;
    const team=members.filter(q=>raid.houses[q.hero]===house);
    const keeper=team.find(q=>findHero(q.hero).house===house)||p;
    const fxs=team.map(q=>effects[q.hero]);
    const mods={pay:promisedGold(mission,raid.difficulty,snapshot),bait:Math.max(0,...fxs.map(f=>f.bait)),rare:Math.max(0,...fxs.map(f=>f.rare)),rareCap:Math.max(0,...fxs.map(f=>f.rareCap)),
      map:Math.max(0,...fxs.map(f=>f.map)),pick:fxs.some(f=>f.pick),horn:team.map(q=>kits[q.hero].horn).find(Boolean)||null,
      native:team.some(q=>passives[q.hero].native),steel:Math.max(1,...team.map(q=>passives[q.hero].steel)),
      material:Math.max(1,...team.map(q=>passives[q.hero].material))};
    lots.set(house,{keeper:keeper.hero,loot:victoryLoot(mission,raid.difficulty,mods)});
  }
  // Corazones de alfa: salen los del jefe y cada uno va a una casa distinta, al azar.
  const trophies=new Set();
  if(won && boss){
    const order=[...lots.keys()].map(house=>[roll(),house]).sort((a,b)=>a[0]-b[0]).map(([,house])=>house), got={};
    const hearts=(boss.hearts||[]).filter(chance=>roll()<chance).length;
    for(let i=0;i<hearts;i++)got[order[i%order.length]]=(got[order[i%order.length]]||0)+1;
    for(const house of order){
      const hunter=!got[house] && members.find(p=>raid.houses[p.hero]===house && kits[p.hero].items.some(id=>itemKind(id)==='shop-heart'));
      if(hunter){got[house]=1;trophies.add(hunter.hero);}
      if(got[house])Object.assign(lots.get(house).loot,{material:alphaHeart,amount:got[house]});
    }
  }
  // El corazón del Wyrm: uno al azar entre los que fueron, y otro para quien hizo el juramento y no le tocó.
  const relics=[], sworn=new Set();
  if(won && boss?.relic){
    const lucky=members[Math.floor(roll()*members.length)].hero;
    relics.push(lucky);
    for(const p of members)if(p.hero!==lucky && kits[p.hero].items.some(id=>itemKind(id)==='shop-oath')){relics.push(p.hero);sworn.add(p.hero);}
  }
  const level=difficulties[raid.difficulty]||difficulties.media;
  const awards=past?past.awards.map(award=>({...award})):members.map(p=>{
    const house=raid.houses[p.hero], fx=effects[p.hero], outcome=outcomes[p.hero];
    const revolt=defense?raid.prize.revolt:revolts.includes(findHero(p.hero).house);
    const xp=defense?(won||fx.diary?raid.prize.xp:raid.prize.defeatXp):
      kits[p.hero].captain?0:Math.round(raidXp(levelAt(p.game.xp),raid.difficulty,won||fx.diary)*questXp(mission)*(1+(fx.xp+passives[p.hero].xp+warXp(rows,p.hero))/100));
    const gross=won && !defense?Math.round(lots.get(house).loot.gold*(1+(fx.gold+passives[p.hero].gold)/100)):
      outcome==='retirada'?Math.round((defense?raid.prize.baseGold:promisedGold(mission,raid.difficulty,snapshot))/2):0;
    const gold=won && defense?raid.prize.gold:revolt?Math.floor(gross/2):gross;
    return {hero:p.hero,house,xp,gold,outcome,...(revolt && gold?{revolt:true}:{})};
  });
  const rateOf=p=>{
    const outcome=outcomes[p.hero], pfx=passives[p.hero];
    return outcome==='victoria'?victoryRate*pfx.victoryLoss:
      ['derrota','retirada'].includes(outcome) && pfx.defeatLoss!=null?pfx.defeatLoss:lossRates[outcome]||.3;
  };
  const raider=!defense && !boss && rows.find(p=>p.game?.raid?.kind==='ambush' && p.game.raid.target===roadKey({...raid,power:snapshot},batch[0].hero) && !p.game.raid.turned && !p.game.raid.late && !p.game.raid.sealed &&
    now>=p.game.raid.date+p.game.raid.power.trip.way*36e5);
  // También puede ser una flota que los alcanzó en el mar.
  const naval=!raider && !defense && !boss && raid.naval?.[roadKey({...raid,power:snapshot},batch[0].hero)]||null;
  const foe=raider?{hero:raider.hero,force:raider.game.raid.power.total,near:raider.game.raid.near||null}:naval;
  let hit=null;
  if(foe){
    const guard=guardPower(batch,snapshot,outcomes,rateOf), {force}=foe, chance=winChance(force,guard);
    hit={won:roll()*100<chance,guard,chance,force,venom:venomOf(foe.hero),realm:landName(homeRealm(foe.hero)),near:foe.near,...(naval?{sea:true}:{})};
    hit.extra=hit.won?ambushRules.robbed:roll()*victoryLossCap(guard,force)*ambushRules.repelled;
    // Solo se arriesga lo que lleva este grupo: su oro y el botín de las casas que lo cargan.
    const carried=awards.filter(a=>batch.some(p=>p.hero===a.hero));
    hit.taken=Object.fromEntries(carried.map(a=>[a.hero,hit.won?a.gold:0]));
    if(hit.won){
      hit.spoils={gold:carried.reduce((sum,a)=>sum+a.gold,0),lots:[...lots.values()].filter(({keeper})=>batch.some(p=>p.hero===keeper)).map(({loot})=>({...loot,gold:0}))};
      for(const award of carried)award.gold=0;
    }
  }
  // Copias de las cuentas que cambian: los miembros y los compañeros de casa a los que se les quita algo.
  const edits=new Map();
  const edit=row=>{
    if(!edits.has(row.id))edits.set(row.id,{...row,revision:row.revision+1,game:{...row.game,bag:openBag(row.game.bag)}});
    return edits.get(row.id);
  };
  for(const member of batch)edit(member);
  const road=members.filter(p=>!batch.includes(p)).map(p=>p.hero);
  if(road.length){
    const result={won,rate:victoryRate,outcomes,awards,lots:[...lots]}, done=[...(raid.done||[]),...batch.map(p=>p.hero)];
    for(const p of members)if(road.includes(p.hero))edit(p).game.raid={...raid,result,done};
  }
  const admiral=naval && rows.find(p=>p.hero===naval.hero);
  if(hit && admiral){
    const copy=edit(admiral), book={edit,row:id=>edits.get(id)||rows.find(p=>p.id===id)}, there=menOf(rows,book,naval.point).length;
    if(hit.won){
      copy.game.bag.gold+=hit.spoils.gold;
      for(const loot of hit.spoils.lots){copy.game.bag=addLoot(copy.game.bag,loot);if(loot.units)copy.game=ledgerOf(copy.game,loot.units,1);}
    }
    const {lost,sunk}=there?bleedFleet(rows,book,{id:naval.post,point:naval.point,hero:naval.hero},hit.won?roll()*victoryLossCap(hit.force,hit.guard)*ambushRules.repelled:ambushRules.losses.derrota,now):{lost:{units:{},recruits:{}},sunk:false};
    const prizes=hit.won?[hit.spoils.gold?number.format(hit.spoils.gold)+' de oro':'',...hit.spoils.lots.flatMap(l=>[...(l.gear||[]),...(l.beasts||[]),l.material && l.amount?number.format(l.amount)+' de '+l.material:'',l.units?unitList(l.units):''])].filter(Boolean):[];
    const text='La expedición que tu flota alcanzó en '+placeName(naval.point)+' ya llegó a su casa. '+(hit.won?'Tu flota ganó y se quedó con '+(prizes.length?prizes.join(', '):'nada: volvían con las manos vacías')+'.':'Tu flota perdió.')+
      ' Eran '+number.format(hit.force)+' de poder contra '+number.format(hit.guard)+'. Tus bajas: '+lostText(lost)+'.'+(sunk && there?' Ya no te quedan barcos allí.':'');
    for(const p of rows.filter(p=>p.hero && heroHouseOf(p.hero)===heroHouseOf(naval.hero))){const mate=edit(p);mate.game=ravenTo(mate.game,text);}
    copy.game.sights=[...(copy.game.sights||[]),{id:crypto.randomUUID(),at:now,point:naval.point,post:'flota',kind:'batalla',text}].slice(-postRules.notes);
  }
  if(hit && raider)edit(raider).game.raid={...raider.game.raid,sealed:{won:hit.won,guard:hit.guard,chance:hit.chance,venom:Math.max(0,...batch.map(p=>venomOf(p.hero))),...(hit.spoils?{spoils:hit.spoils}:{})}};
  batch.forEach(p=>{
    const award=awards.find(a=>a.hero===p.hero), house=award.house, kit=kits[p.hero], fx=effects[p.hero], outcome=outcomes[p.hero];
    const copy=edit(p);
    const receipt={...(boss?{kind:'boss'}:{}),...(kit.captain?{captain:true}:{}),raid:raid.id,house,destination:raid.destination,awards,won,fallen:outcome==='caida',
      outcome,gold:award.gold,xp:award.xp,revolt:!!award.revolt,power:snapshot.total,need:snapshot.need,chance:snapshot.chance,mine:snapshot.parts?.[p.hero]?.total??null,...(road.length?{road}:{})};
    copy.game.xp=p.game.xp+award.xp;
    copy.game.bag.gold+=award.gold;
    if(hit)receipt.ambush={won:hit.won,realm:hit.realm,near:hit.near,gold:hit.taken[p.hero],empty:!won && !hit.spoils?.gold,force:hit.force,guard:hit.guard,...(hit.sea?{sea:true}:{})};
    if(hit?.won)Object.assign(receipt,{gear:[],beasts:[],material:null,amount:0});
    else if(won && !defense){
      const {keeper,loot}=lots.get(house);
      if(p.hero===keeper){
        const contents={...loot,gold:0};
        if(findHero(p.hero).house===house)copy.game.bag=addLoot(copy.game.bag,contents);
        else{
          const prior=openBag(copy.game.coffers?.[house]);
          copy.game.coffers={...copy.game.coffers,[house]:addLoot(prior,contents)};
        }
        // El barco o los caballos ganados llegan al inventario de Discord.
        if(loot.units)copy.game=ledgerOf(copy.game,loot.units,1);
      }
      // Si el botín de su casa lo trae otro grupo que aún no llega, se verá cuando llegue.
      Object.assign(receipt,batch.some(q=>q.hero===keeper)?loot:{gear:[],beasts:[],material:null,amount:0},{gold:award.gold});
    }
    // Los objetos se gastan en la misión. Los seguros solo se gastan si hicieron falta.
    const used=kit.items.filter(id=>{
      const kind=itemKind(id);
      if(kind==='book')return !won;
      if(kind==='helm')return outcome==='caida';
      if(kind==='shop-retreat')return outcome==='retirada';
      if(kind==='shop-revive')return outcome==='salvado';
      if(kind==='shop-heart')return trophies.has(p.hero);
      if(kind==='shop-oath')return sworn.has(p.hero);
      return true;
    });
    for(const id of used)takeFromHouse(rows,edit,p.hero,'items',id,1);
    receipt.items=used;
    if(outcome==='caida' && !fx.squire){
      const lost=[];
      for(const slot of ['arma','armadura']){
        const item=p.game.equipped?.[slot];
        if(item && takeFromHouse(rows,edit,p.hero,'gear',item,1))lost.push(item);
      }
      dullEdge(copy.game,copy.game.equipped?.arma);copy.game.equipped={};
      receipt.lost=lost;
    }
    // Pérdidas de lo declarado, para que el staff las descuente en Discord.
    const pfx=passives[p.hero];
    const first=rateOf(p), rate=hit?Math.max(first+(1-first)*hit.extra,hit.venom):first;
    const losses={};
    for(const unit of armyUnits.troops){
      const count=kit.troops[unit.id]||0;
      if(!count)continue;
      const lost=unit.id==='suministros'?Math.min(count,snapshot.parts?.[p.hero]?.needed||0):Math.round(count*rate);
      if(lost)losses[unit.id]=lost;
    }
    Object.assign(losses,siegeLosses(kit,won?hit?.won?hit.extra:0:rate));
    if(kit.siege.barril)losses.barril=kit.siege.barril;
    if(!won && mission.ship && !pfx.keepShip){
      const sunk=[...armyUnits.ships].reverse().find(unit=>kit.ships[unit.id]>0);
      if(sunk)losses[sunk.id]=1;
    }
    receipt.losses=losses;
    receipt.declared={...kit.troops,...kit.siege,...kit.ships};
    const trained=trainedStable(stableOf(p.hero,p.game),kit,!!boss,now,p.hero,false,!boss && !defense,raid.difficulty,won);
    copy.game.stable=trained.stable;
    receipt.beastNews=trained.news;
    if(relics.length){
      receipt.relics=relics;
      if(relics.includes(p.hero))copy.game.bag.gear={...copy.game.bag.gear,[relicName]:(copy.game.bag.gear[relicName]||0)+1};
    }
    if(boss && won)copy.game.bossesAt={...p.game.bossesAt,[raid.mission]:now};
    if(!boss && !defense){
      const recent=Object.entries(p.game.missionsAt||{}).filter(([,at])=>at+tripRules.restDays*864e5>now);
      copy.game.raidEndedAt=Math.min(now,home);
      copy.game.missionsAt={...Object.fromEntries(recent),[raid.mission]:Math.min(now,home)-
        (passivesOf(heroHouseOf(p.hero)).craft.restCut||0)*864e5};
    }
    copy.game.raid=null;
    copy.game.receipt=receipt;
  });
  return [...edits.values()];

}


function movePlayer(player, input, asStaff=false) {
  if(input.action==='start'||input.action==='startTournament'||input.action==='finish')return partyChanges([player],input,asStaff)[0];
  ensurePlayer(player && player.id === input.player, sessionMessage);
  ensurePlayer(input.revision === player.revision, staleMessage);
  const game = {...player.game};
  let hero = player.hero;
  if (input.action === 'claim') {
    ensurePlayer(!hero, 'Tu cuenta ya tiene un héroe.');
    ensurePlayer(findHero(input.hero), 'Elige un héroe del catálogo.');
    ensurePlayer(!findHero(input.hero).disabled,'El staff ha reservado este héroe.');
    hero = input.hero;
    const claimedAt=Date.now();
    game.civic={last:claimedAt,claimedAt};
    const own=signatureOf(hero);
    if(own.length && !game.stable?.length)game.stable=own.map(beast=>({...beast,clock:claimedAt}));
  } else {
    const member = findHero(hero);
    ensurePlayer(member, 'Primero elige a tu héroe.');
    if (input.action === 'breakLimit') {
      const {breaks, pending, milestone} = progressAt(game);
      ensurePlayer(input.hero === hero, 'Solo puedes romper los límites de tu héroe.');
      ensurePlayer(pending > 0 && input.milestone === milestone, 'Esa ruptura no está disponible.');
      ensurePlayer(isAttribute(input.attr), 'Elige uno de los seis atributos.');
      game.breaks = [...breaks, input.attr];
    } else throw new PlayerError('Esa acción no está disponible.');
  }
  return { ...player, hero, game, revision:player.revision+1 };
}
const houseMembers = id => {
  const house=findHero(id)?.house;
  return house ? heroes.filter(h=>h.house===house).map(h=>h.id) : [];
};
// Lima está en UTC−5. Ancla de un domingo a las 00:00 de Perú, independiente del huso del dispositivo.
const sundayInPeru=Date.UTC(1970,0,4,5);
const bossWeek=7*marketDayMs;
// Algunos jefes no salen todos los domingos: cuentan desde el primero en que aparecieron.
function bossWindow(now=Date.now(),boss=null){
  const start=sundayInPeru+Math.floor((now-sundayInPeru)/bossWeek)*bossWeek;
  const every=boss?.every||1, turn=((Math.round((start-(boss?.since||start))/bossWeek)%every)+every)%every;
  const close=start+marketDayMs;
  const open=!turn && now>=start && now<close;
  return {open,until:open?close:start+(every-turn)*bossWeek};
}
const bossClosed='Entrada disponible del domingo a las 00:00 al lunes a las 00:00, hora de Perú.';
const bossById=id=>bosses.find(b=>b.id===id);
const bossShut=boss=>boss?.every?'El '+boss.name+' despierta un domingo sí y otro no. '+bossClosed:bossClosed;
// Un jefe pide su vida multiplicada, o un poder propio. Admite de una casa hasta las de su ficha, y cada héroe lo vence una vez por domingo.
const bossRules={need:6.5,fire:250,gold:13000,...settings.bossRules};
const crewMax=target=>Math.max(3,bossById(target?.id||target)?.houses||0);
const houseMax=target=>bossById(target?.id||target)?.houses||Infinity;
const housesIn=heroes=>new Set(heroes.map(heroHouseOf).filter(Boolean)).size;
const tooManyHouses=target=>{const boss=raidTarget(target?.id||target);return boss.name+' admite como máximo '+boss.houses+' casas distintas.';};
const bossBeaten=(game,id,now=Date.now())=>!!bossById(id) && now-(game?.bossesAt?.[id]||0)<4*864e5;
const goldOf=(target,difficulty,others=0)=>bossById(target?.id)?bossById(target.id).gold??bossRules.gold:missionById(target?.id)?questGold(target,difficulty,others):difficulties[difficulty].gold;
// Lo que se prometió al salir. Las expediciones que salieron antes de este cambio cobran lo de entonces.
const promisedGold=(target,difficulty,power)=>power?.pay ?? (missionById(target?.id)?Math.round(difficulties[difficulty].gold*questPay(target)):goldOf(target,difficulty));
const raidTarget=id=>missionById(id)||bossById(id);
const bossPlace=boss=>boss.zone==='cuello'?'El Cuello':missionById(boss.zone).name;
const bosses = [
  {id:'jefe-gorgona',x:699,y:759,name:'Gorgona',zone:'valyria',houses:2,life:3000,hearts:[.5],drop:'50 % de 1 corazón de alfa',art:6,offset:76,title:'El jardín de piedra',
   intro:'Decenas de guerreros de piedra cierran el paso a un templo en ruinas. Avanza entre las columnas sin cruzar la mirada con la gorgona y acaba con ella en su propia guarida.'},
  {id:'jefe-hidra',x:207,y:391,name:'Hidra',zone:'cuello',houses:3,life:5000,hearts:[1],drop:'1 corazón de alfa',art:2,offset:66,title:'Las fauces del pantano',
   intro:'Una partida entera desapareció en la ciénaga sin dejar más que escudos mordidos. Sigue el rastro por el agua turbia y vigila cada cabeza antes de atacar.'},
  {id:'jefe-serpiente',x:475,y:864,name:'Serpiente marina',zone:'verano',houses:4,life:7000,hearts:[1],drop:'1 corazón de alfa',art:3,ship:true,title:'La calma antes del golpe',
   intro:'Los peces huyen y el mar queda en calma. Reúne la flota y aguanta las embestidas hasta que la serpiente muestre el lomo.'},
  {id:'jefe-kraken',x:86,y:446,name:'Kraken',zone:'ocaso',houses:5,life:9000,hearts:[1,1],drop:'2 corazones de alfa',art:3,ship:true,title:'El abrazo de las profundidades',
   intro:'Los tentáculos han arrastrado al fondo a tres galeras en una semana. Corta los que atrapen el casco y obliga al kraken a salir a la superficie.'},
  {id:'jefe-hidra-alfa',x:298,y:388,name:'Hidra alfa',zone:'cuello',houses:6,life:10000,hearts:[1,1,.5],art:2,offset:66,title:'La madre del Cuello',drop:'2 corazones de alfa y 50 % de un tercero',
   intro:'Hasta las demás hidras huyen de ella. Entra en lo más hondo del Cuello con todas las casas que puedas reunir y prepárate para un combate muy largo.'},
  {id:'jefe-wyrm',x:1118,y:172,name:'Wyrm',zone:'mil-islas',houses:7,life:15000,need:100000,hearts:[],every:2,since:Date.UTC(2026,11,27,5),gold:0,steel:5,relic:true,fireproof:true,landing:true,
   drop:'Corazón del Wyrm, uno por victoria, y 5 lingotes de acero valyrio normal por casa. No da oro',art:6,offset:44,ship:true,title:'La isla que humea',hardest:true,
   intro:'Un volcán que no sale en ningún mapa ha roto el mar entre las Mil Islas. Dentro duerme enroscado un gusano de fuego que escapó de las Catorce Llamas y no ha dejado de crecer. Desembarca con todas las casas que puedas reunir y arráncale el corazón antes de que la isla vuelva a hundirse.'}
];
const realms=[
  {id:'rey-norte', name:'El Norte', x:249, y:248},
  {id:'rey-rojas', name:'Tierras Rojas', x:368, y:338},
  {id:'rey-rios', name:'Tierras de los Ríos', x:254, y:419},
  {id:'rey-valle', name:'Valle de Arryn', x:321, y:473},
  {id:'rey-harrenhal', name:'Harrenhal e Islas del Hierro', x:304, y:540},
  {id:'rey-roca', name:'Reino de la Roca', x:202, y:500},
  {id:'rey-dominio', name:'El Dominio', x:191, y:653},
  {id:'rey-tormenta', name:'Tierras de la Tormenta', x:325, y:634},
  {id:'rey-dorne', name:'Dorne', x:234, y:724},
  {id:'rey-valyria', name:'Valyria', x:729, y:652}
];

const supplies = {
  gold:['Oro'], items:shopItems.map(item=>item.id),
  beasts:[...new Set([...Object.keys(beastOdds),...rareBeasts,...Object.values(beastKinds).flatMap(kind=>kind.species),...Object.keys(recruitTiers)])],
  materials:[...new Set([...Object.values(steel),alphaHeart,...missions.map(m=>m.rare).filter(Boolean)])],
  gear:[relicName,...[1,2,3,4,5].flatMap(gearNames),...tiers.flatMap(t=>t.recipes.filter(r=>r.group==='gear').map(r=>r.makes))]
};
// Cada petición recibe sus propias copias. Nunca se comparten cambios entre sesiones.
for(const [list,group,key] of [[heroes,'heroes','id'],[missions,'zones','id'],[shopItems,'items','id'],
   [tiers.flatMap(t=>t.recipes),'recipes','id'],[realms,'realms','id'],[bosses,'bosses','name']]) {
  for(const entry of list) Object.assign(entry,settings[group]?.[entry[key]]);
}
for(const [key,group] of Object.entries(shopGroups)) group.chance=settings.chances?.[key] ?? group.chance;
for(const [key,level] of Object.entries(difficulties)){
  Object.assign(level,settings.difficulties?.[key]);
  rareOdds[key]=level.rareOdds ?? rareOdds[key];
}

// Las sedes verdes tienen coordenadas propias, distintas de las misiones y de las coronas.
// La casa elegida para donar botín en una expedición no cambia el origen del héroe.
const venues=[
  ['rey-norte',288,313,['Stark']],
  ['rey-rojas',394,242,['Bolton']],
  ['rey-rios',289,448,['Tully']],
  ['rey-valle',403,403,['Arryn','Royce']],
  ['rey-harrenhal',271,522,['Hoare','Greyjoy']],
  ['rey-roca',165,529,['Lannister','Reyne','Serrett']],
  ['rey-dominio',216,618,['Gardener','Hightower','Tarly','Redwyne']],
  ['rey-tormenta',379,627,['Durrandon']],
  ['rey-dorne',267,689,['Martell','Dayne']],
  ['rey-valyria',741,724,['Belaerys','Targaryen','Velaryon','Blackfyre']]
];
const tournaments=venues.map(([realm,x,y,houses])=>({
  id:'torneo-'+realm.slice(4),realm,x,y,houses,name:realms.find(r=>r.id===realm).name
}));
// Un punto negro por reino. Sus aldeas comparten el mapa, pero cada casa
// tiene un reloj y una defensa propios, independientemente del destino del botín.
const villageRules={paused:!!settings.page?.paused,staffOnly:!!settings.page?.staffOnly};
const villageSites={
  'rey-norte':[176,311,'Los invasores han cortado el camino del bosque. Los aldeanos se refugian en un granero mientras arden las empalizadas.'],
  'rey-rojas':[348,273,'Una partida de saqueadores ha cruzado el río con antorchas. Defiende a los campesinos antes de que pierdan sus reservas.'],
  'rey-rios':[222,455,'Los saqueadores se han apoderado del vado. Los barqueros piden ayuda para sacar a sus familias de la ribera.'],
  'rey-valle':[358,475,'Han bajado de las montañas y tomado el paso. Recupera el camino que une a los pastores con la fortaleza.'],
  'rey-harrenhal':[143,449,'Barcas sin estandarte han atracado al abrigo de la niebla. Una pequeña aldea de pescadores está bajo ataque.'],
  'rey-roca':[222,540,'Hombres armados asaltan el poblado minero. Los vigías han encendido una hoguera para pedir auxilio.'],
  'rey-dominio':[162,687,'Los bandidos saquean los molinos y cargan el trigo en sus carros. La cosecha de toda la aldea está en peligro.'],
  'rey-tormenta':[368,659,'Los centinelas han visto antorchas bajo la lluvia. Defiende las casas del acantilado antes de que los invasores lleguen al puerto.'],
  'rey-dorne':[306,746,'Una banda ha cercado los pozos del oasis. Libera a las familias y recupera el agua de la aldea.'],
  'rey-valyria':[701,688,'Una columna de humo se alza entre las forjas. Los saqueadores han irrumpido en las casas del puerto y la guardia pide refuerzos.']
};
const raiderSites=tournaments.map(({realm,name,houses})=>{
  const [x,y,story]=villageSites[realm];
  return {id:'saqueadores-'+realm.slice(4),realm,name,houses,x,y,story,defense:true,beasts:[]};
});
const raiderHome=house=>raiderSites.find(p=>p.houses.includes(house));
const tournamentById=id=>tournaments.find(t=>t.id===id);
const heroOrigin=hero=>hero && (tournaments.find(t=>t.realm===hero.origin)||tournaments.find(t=>t.houses.includes(hero.house)));
const tournamentRules={maxBonus:100,healing:50,hours:1,travelHours:3,restHours:48,breakHours:1,
  gold:{facil:500,media:1200,normal:2100,dificil:3200,mortal:4500},
  // Poder del rival. Sin equipo se gana siempre en el nivel 1, 10, 25, 50 y 100: hace falta una vez y media.
  need:{facil:66,media:96,normal:146,dificil:230,mortal:396},...settings.tournaments};
// En la justa solo cuenta el héroe con lo que lleva puesto.
function duelPower(heroId,game){
  const base=heroBase(heroId,game), worn=game?.equipped||{};
  const gear=Math.round(base*gearSlots.reduce((sum,slot)=>sum+wornPercent(game,slot),0)/100);
  return Math.round((base+gear)*(1+(alborOf(heroId,worn)+(passivesOf(heroHouseOf(heroId)).own.hero||0))/100));
}
function duelOdds(heroId,game,difficulty){
  const power=duelPower(heroId,game), need=tournamentRules.need[difficulty];
  return {power,need,chance:winChance(power,need)};
}
const tripLength=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function tournamentOffer(heroId,game,venue,difficulty){
  const origin=heroOrigin(findHero(heroId)), host=tournamentById(venue);
  ensurePlayer(host && origin,'Selecciona un torneo y un héroe con reino de origen.');
  ensurePlayer(typeof difficulty==='string' && Object.hasOwn(difficulties,difficulty),'Elige una dificultad del torneo.');
  const share=distanceShare(origin,host,tournaments);
  const bonus=Math.round(tournamentRules.maxBonus*share);
  const {realm,own}=passivesOf(heroHouseOf(heroId)), extra=(realm.gold||0)+(own.gold||0);
  const multiplier=1+bonus/100;
  const xp=Math.round(raidXp(levelAt(game.xp),difficulty,true)*multiplier);
  const gold=Math.round(tournamentRules.gold[difficulty]*multiplier*(1+extra/100));
  const hours=Math.round(4*(tournamentRules.hours+tournamentRules.travelHours*share))/4;
  return {origin:origin.realm,originName:origin.name,bonus,extra,xp,gold,lossXp:0,hours,...duelOdds(heroId,game,difficulty),
    healing:Math.round(gold*tournamentRules.healing/100),healingRate:tournamentRules.healing};
}
function tournamentOutcome(offer,game,won){
  const charge=won?0:Math.min(offer.healing,Math.max(0,game.bag?.gold||0));
  return {xp:won?offer.xp:offer.lossXp,gold:won?offer.gold:charge?-charge:0,charge};
}
function tournamentEntry(actor,input,previous){
  const host=tournamentById(input.venue);
  const prize=tournamentOffer(actor.hero,actor.game,input.venue,input.difficulty);
  return {id:previous?.id||crypto.randomUUID(),date:previous?.date||Date.now(),kind:'tournament',
    venue:host.id,destination:host.name,point:missionPoint(host),difficulty:input.difficulty,prize,
    heroes:[actor.hero],leader:actor.hero,paused:!!previous?.paused};
}
function resolveTournament(actor,raid,input){
  ensurePlayer(!input.fallen && raid.heroes.length===1 && raid.leader===actor.hero,'El torneo es individual y no permite la caída del héroe.');
  // La página decide: compara el poder del héroe con el del rival. El staff puede imponer un resultado.
  const odds=raid.prize.chance==null?duelOdds(actor.hero,actor.game,raid.difficulty):raid.prize;
  const won=typeof input.won==='boolean'?input.won:giftRaids.has(raid.id) || crypto.getRandomValues(new Uint32Array(1))[0]/4294967296*100<odds.chance;
  const outcome=tournamentOutcome(raid.prize,actor.game,won);
  const bag={...actor.game.bag,gold:(actor.game.bag?.gold||0)+outcome.gold};
  const receipt={kind:'tournament',raid:raid.id,venue:raid.venue,destination:raid.destination,won,bonus:raid.prize.bonus,
    power:odds.power,need:odds.need,chance:odds.chance,
    awards:[{hero:actor.hero,...outcome}],...outcome};
  return {raid:null,xp:actor.game.xp+outcome.xp,bag,receipt,
    tournamentsAt:{...tournamentLog(actor.game),[raid.venue]:Math.min(Date.now(),tournamentEnd(raid))}};
}
// Cada sede descansa por separado. En las cuentas anteriores solo se conserva la sede del último torneo.
function tournamentLog(game){
  if(game?.tournamentsAt)return game.tournamentsAt;
  return game?.tournamentAt && game.receipt?.kind==='tournament'?{[game.receipt.venue]:game.tournamentAt}:{};
}
const tournamentRest=(game,venue)=>Math.max(0,(tournamentLog(game)[venue]||0)+tournamentRules.restHours*36e5-Date.now());
// Después de cualquier torneo, el héroe descansa antes de ir a otro.
const tournamentBreak=game=>Math.max(0,Math.max(0,...Object.values(tournamentLog(game)))+tournamentRules.breakHours*36e5-Date.now());
const tournamentEnd=raid=>raid.date+(raid.prize?.hours||0)*36e5;


// ===== Estado del reino =====
// Cada reino tiene su botón blanco. Desde ahí se mandan cuervos, ayuda e invasiones.
// La página solo mueve tropas: la guerra se juega en Discord.
const marchRules={aid:2,invade:6,moves:8,guards:45,crew:5,warDays:7,ravens:12,...settings.marches};
const landSpots={'rey-norte':[282,257],'rey-rojas':[401,347],'rey-rios':[263,386],'rey-valle':[330,506],'rey-harrenhal':[337,549],
  'rey-roca':[169,491],'rey-dominio':[224,662],'rey-tormenta':[346,607],'rey-dorne':[267,733],'rey-valyria':[762,661]};
const lands=tournaments.map(({realm,name,houses,x,y})=>({id:'estado-'+realm.slice(4),realm,name,houses,x:landSpots[realm]?.[0]??x+30,y:landSpots[realm]?.[1]??y}));
const seatOf=realm=>tournaments.find(t=>t.realm===realm);
const landOfHouse=house=>tournaments.find(t=>t.houses.includes(house))?.realm;
const homeRealm=heroId=>heroOrigin(findHero(heroId))?.realm;
// Castillos del mapa: identificador, nombre, reino, casa, sitio en el atlas y tipo.
const minorHolders={"ultimo-hogar":"Umber","bosquespeso":"Glover","bastion-kar":"Karstark","los-gemelos":"Frey","varamar":"Mallister","puerto-gaviota":"Grafton","colmillo-dorado":"Lefford","nido-grifo":"Connington","valle-oscuro":"Darklyn","palosanto":"Yronwood","sotoinfierno":"Uller","poza-doncella":"Mooton","el-rejo":"Redwyne","colina-cuerno":"Tarly"};
const castles=[
  ["invernalia","Invernalia","rey-norte","Stark",262,302,"sede"],
  ["puerto-blanco","Puerto Blanco","rey-norte","Stark",304,374,"puerto"],
  ["foso-cailin","Foso Cailin","rey-norte","Stark",258,398,"torre"],
  ["bosquespeso","Bosquespeso","rey-norte","Stark",183,273,"torre"],
  ["ultimo-hogar","Último Hogar","rey-norte","Bolton",306,232,"torre"],
  ["fuerte-terror","Fuerte Terror","rey-rojas","Bolton",356,296,"sede"],
  ["bastion-kar","Bastión Kar","rey-rojas","Bolton",404,232,"torre"],
  ["atalaya-viuda","Atalaya de la Viuda","rey-rojas","Bolton",392,336,"puerto"],
  ["aguasdulces","Aguasdulces","rey-rios","Tully",252,478,"sede"],
  ["los-gemelos","Los Gemelos","rey-rios","Tully",274,424,"torre"],
  ["varamar","Varamar","rey-rios","Tully",241,443,"puerto"],
  ["nido-aguilas","Nido de Águilas","rey-valle","Arryn",340,440,"sede"],
  ["puerto-gaviota","Puerto Gaviota","rey-valle","Arryn",371,471,"puerto"],
  ["piedra-runas","Piedra de las Runas","rey-valle","Royce",386,434,"sede"],
  ["harrenhal","Harrenhal","rey-harrenhal","Hoare",295,517,"sede"],
  ["poza-doncella","Poza de la Doncella","rey-harrenhal","Hoare",338,504,"puerto"],
  ["pyke","Pyke","rey-harrenhal","Greyjoy",172,450,"sede"],
  ["diez-torres","Diez Torres","rey-harrenhal","Greyjoy",197,447,"torre"],
  ["roca-casterly","Roca Casterly","rey-roca","Lannister",164,563,"sede"],
  ["castamere","Castamere","rey-roca","Reyne",198,496,"sede"],
  ["colina-plata","Colina de Plata","rey-roca","Serrett",214,570,"sede"],
  ["colmillo-dorado","Colmillo Dorado","rey-roca","Reyne",244,520,"torre"],
  ["altojardin","Altojardín","rey-dominio","Gardener",220,634,"sede"],
  ["antigua","Antigua","rey-dominio","Hightower",168,706,"sede"],
  ["colina-cuerno","Colina Cuerno","rey-dominio","Tarly",196,680,"sede"],
  ["el-rejo","El Rejo","rey-dominio","Redwyne",142,738,"sede"],
  ["puente-amargo","Puente Amargo","rey-dominio","Gardener",288,596,"torre"],
  ["bastion-tormentas","Bastión de Tormentas","rey-tormenta","Durrandon",380,629,"sede"],
  ["nido-grifo","Nido del Grifo","rey-tormenta","Durrandon",362,662,"torre"],
  ["refugio-estival","Refugio Estival","rey-tormenta","Durrandon",290,648,"torre"],
  ["valle-oscuro","Valle Oscuro","rey-tormenta","Durrandon",352,534,"puerto"],
  ["rocadragon","Rocadragón","rey-tormenta","Targaryen",402,494,"torre"],
  ["lanza-sol","Lanza del Sol","rey-dorne","Martell",398,702,"sede"],
  ["campoestrella","Campoestrella","rey-dorne","Dayne",222,710,"sede"],
  ["palosanto","Yronwood","rey-dorne","Martell",290,686,"torre"],
  ["sotoinfierno","Sotoinfierno","rey-dorne","Martell",280,738,"torre"],
  ["dracarys","Dracarys","rey-valyria","Targaryen",716,730,"sede"],
  ["velthar","Velthar","rey-valyria","Belaerys",730,760,"sede"],
  ["zobrieza","Zōbrieza","rey-valyria","Blackfyre",764,716,"sede"],
  ["driftmark","Driftmark de Valyria","rey-valyria","Velaryon",683,724,"sede"],
  // Pueblos y castillos de casas menores: los manda la casa del rey y los tiene la suya.
  ["isla-oso","Isla del Oso","rey-norte","Stark",206,225,"puerto","Mormont"],
  ["tumulo","Túmulo de Barrow","rey-norte","Bolton",214,366,"torre","Dustin"],
  ["the-rills","The Rills","rey-norte","Bolton",178,363,"torre","Ryswell"],
  ["aguasgrises","Atalaya de Aguasgrises","rey-norte","Stark",236,405,"torre","Reed"],
  ["bosquecuerno","Bosquecuerno","rey-norte","Bolton",316,313,"torre","Hornwood"],
  ["cerwyn","Castillo Cerwyn","rey-norte","Stark",276,318,"torre","Cerwyn"],
  ["plaza-torrhen","Plaza de Torrhen","rey-norte","Stark",222,334,"torre","Tallhart"],
  ["hogar","Hogar","rey-valle","Arryn",321,421,"torre","Corbray"],
  ["roble-hierro","Roble de Hierro","rey-valle","Arryn",356,447,"torre","Waynwood"],
  ["arcolargo","Arcolargo","rey-valle","Arryn",358,421,"torre","Hunter"],
  ["fuerterrojo","Fuerterrojo","rey-valle","Arryn",327,455,"torre","Redfort"],
  ["rapsodia","Rapsodia","rey-valle","Arryn",307,424,"torre","Belmore"],
  ["varadero-viejo","Varadero Viejo","rey-valle","Arryn",384,414,"puerto","Melcolm"],
  ["serabeldo","Serabeldo","rey-valle","Arryn",343,483,"puerto","Waxley"],
  ["marca-ceniza","Marca Ceniza","rey-roca","Reyne",214,522,"torre","Marbrand"],
  ["refugio-quebrado","Refugio Quebrado","rey-roca","Reyne",163,608,"torre","Crakehall"],
  ["valdecuerno","Valdecuerno","rey-roca","Reyne",241,549,"torre","Brax"],
  ["las-hogueras","Las Hogueras","rey-roca","Reyne",147,550,"puerto","Prester"],
  ["el-risco","El Risco","rey-roca","Reyne",196,483,"torre","Westerling"],
  ["banefort","Banefort","rey-roca","Reyne",212,476,"puerto","Banefort"],
  ["foso-profundo","Foso Profundo","rey-roca","Reyne",240,574,"torre","Lydden"],
  ["dunstonbury","Dunstonbury","rey-dominio","Gardener",250,603,"torre","Manderly"],
  ["picaestrella","Picaestrella","rey-dominio","Gardener",232,656,"torre","Peake"],
  ["sotodeoro","Sotodeoro","rey-dominio","Gardener",228,594,"torre","Rowan"],
  ["aguasclaras","Torreón de Aguasclaras","rey-dominio","Gardener",163,668,"torre","Florent"],
  ["roble-viejo","Roble Viejo","rey-dominio","Gardener",180,606,"torre","Oakheart"],
  ["salon-sidra","Salón de la Sidra","rey-dominio","Gardener",258,640,"torre","Fossoway"],
  ["lago-rojo","Lago Rojo","rey-dominio","Gardener",198,618,"torre","Crane"],
  ["cancion-nocturna","Canción Nocturna","rey-tormenta","Durrandon",248,664,"torre","Caron"],
  ["refugio-negro","Refugio Negro","rey-tormenta","Durrandon",305,640,"torre","Dondarrion"],
  ["piedrablanca","Piedrablanca","rey-tormenta","Durrandon",334,648,"torre","Swann"],
  ["salon-ocaso","Salón del Ocaso","rey-tormenta","Durrandon",414,593,"puerto","Tarth"],
  ["piedraverde","Piedraverde","rey-tormenta","Durrandon",437,650,"puerto","Estermont"],
  ["nido-cuervos","Nido de Cuervos","rey-tormenta","Durrandon",393,655,"torre","Morrigen"],
  ["puertabronce","Puertabronce","rey-tormenta","Durrandon",349,596,"torre","Buckler"],
  ["piedrabaile","Piedrabaile","rey-tormenta","Durrandon",398,546,"puerto","Massey"],
  ["alto-erial","Alto Erial","rey-dorne","Martell",260,680,"torre","Fowler"],
  ["bondadivina","Bondadivina","rey-dorne","Martell",330,714,"torre","Allyrion"],
  ["blackmont","Blackmont","rey-dorne","Martell",215,683,"torre","Blackmont"],
  ["el-tor","El Tor","rey-dorne","Martell",316,699,"puerto","Jordayne"],
  ["arenas-piedra","Arenas de Piedra","rey-dorne","Martell",255,740,"torre","Qorgyle"],
  ["colina-fantasma","Colina Fantasma","rey-dorne","Martell",404,687,"torre","Toland"],
  ["tumba-rey","Tumba del Rey","rey-dorne","Martell",268,718,"torre","Manwoody"],
  ["raventree","Raventree Hall","rey-rios","Tully",280,458,"torre","Blackwood"],
  ["seto-piedra","Seto de Piedra","rey-rios","Tully",276,483,"torre","Bracken"],
  ["atranta","Atranta","rey-rios","Tully",256,505,"torre","Vance de Atranta"],
  ["descanso-caminante","Descanso del Caminante","rey-rios","Tully",237,486,"torre","Vance"],
  ["darry","Castillo Darry","rey-harrenhal","Hoare",306,473,"torre","Darry"],
  ["pinkmaiden","Pinkmaiden","rey-harrenhal","Hoare",268,514,"torre","Piper"],
  ["acorn-hall","Acorn Hall","rey-harrenhal","Hoare",279,546,"torre","Smallwood"],
  ["lychester","Lychester","rey-harrenhal","Hoare",327,532,"torre","Lychester"],
  // La península de Valyria: cada señor dragón tiene sus vasallos y sus pueblos. Los Velaryon ya están arriba.
  ["ormaryon","Ormaryon","rey-valyria","Targaryen",714,665,"torre","Qoherys"],
  ["vaelyr","Vaelyr","rey-valyria","Targaryen",726,687,"puerto","Vaelaros"],
  ["maegaria","Maegaria","rey-valyria","Targaryen",735,722,"puerto","Maegyr"],
  ["stegaros","Stegaros","rey-valyria","Targaryen",705,720,"puerto","Staegone"],
  ["puerto-brasa","Puerto Brasa","rey-valyria","Targaryen",707,686,"pueblo"],
  ["pozo-humeante","Pozo Humeante","rey-valyria","Targaryen",720,676,"pueblo"],
  ["vado-rojo","Vado Rojo","rey-valyria","Targaryen",721,718,"pueblo"],
  ["colina-huevo","Colina del Huevo","rey-valyria","Targaryen",712,708,"pueblo"],
  ["las-sombras","Las Sombras","rey-valyria","Targaryen",733,736,"pueblo"],
  ["zarpa","Zarpa de Valyria","rey-valyria","Belaerys",755,740,"puerto","Celtigar"],
  ["vhassaria","Vhassaria","rey-valyria","Belaerys",718,748,"torre","Vhassar"],
  ["qhaedon","Qhaedon","rey-valyria","Belaerys",702,762,"puerto","Qhaedar"],
  ["paenys","Paenys","rey-valyria","Belaerys",753,759,"puerto","Paenymion"],
  ["rogaria","Rogaria","rey-valyria","Belaerys",724,770,"puerto","Rogare"],
  ["puerto-obsidiana","Puerto Obsidiana","rey-valyria","Belaerys",761,749,"pueblo"],
  ["vidrio-negro","Vidrio Negro","rey-valyria","Belaerys",719,762,"pueblo"],
  ["bahia-humo","Bahía del Humo","rey-valyria","Belaerys",732,750,"pueblo"],
  ["las-salinas","Las Salinas","rey-valyria","Belaerys",711,755,"pueblo"],
  ["faro-sur","Faro del Sur","rey-valyria","Belaerys",713,770,"pueblo"],
  ["perzion","Perzion","rey-valyria","Blackfyre",747,666,"torre","Perzarys"],
  ["anogar","Anogar","rey-valyria","Blackfyre",738,640,"torre","Anogaryon"],
  ["morghar","Morghar","rey-valyria","Blackfyre",771,654,"puerto","Morghaerys"],
  ["vezos","Vezos","rey-valyria","Blackfyre",766,685,"puerto","Vezoryn"],
  ["nuqir","Ñuqir","rey-valyria","Blackfyre",731,656,"torre","Nuqiros"],
  ["ceniza-alta","Ceniza Alta","rey-valyria","Blackfyre",751,651,"pueblo"],
  ["mina-honda","Mina Honda","rey-valyria","Blackfyre",744,681,"pueblo"],
  ["las-forjas","Las Forjas","rey-valyria","Blackfyre",746,696,"pueblo"],
  ["puente-basalto","Puente de Basalto","rey-valyria","Blackfyre",775,670,"pueblo"],
  ["costa-negra","Costa Negra","rey-valyria","Blackfyre",765,700,"pueblo"],
  // Los castillos extra de los valyrios, en la costa de Essos. Su líder les pone nombre.
  ["eglion","Eglion","rey-valyria","Belaerys",507,627,"puerto",null,true],
  ["essos-targaryen","Fuerte Targaryen","rey-valyria","Targaryen",546,549,"puerto",null,true],
  ["essos-blackfyre","Fuerte Blackfyre","rey-valyria","Blackfyre",487,556,"puerto",null,true],
  ["essos-velaryon","Fuerte Velaryon","rey-valyria","Velaryon",483,595,"puerto",null,true]
].map(([id,name,realm,house,x,y,kind,holder,extra])=>{
  const keeper=holder||minorHolders[id], minor=kind!=='sede' || !heroes.some(h=>h.house===house);
  return {id:'cas-'+id,name,realm,house,x,y,kind,...(minor?{minor}:{}),...(keeper?{holder:keeper}:{}),...(extra?{extra,first:name}:{})};
});
// Hombres propios de cada castillo menor: de 200 a 400, siempre los mismos.
const ownGuards=castle=>castle?.extra?400:castle?.minor?200+10*([...castle.id].reduce((n,c)=>(n*31+c.charCodeAt(0))%9973,7)%(castle.kind==='pueblo'?10:21)):sackRules.guards;
// Un pueblo gasta de 10,000 a 20,000 de oro en su defensa: los más ricos tienen más gente y escorpiones. Un cuarto lo guarda en su almacén.
const worthOf=castle=>castle?.minor?10000+50*(ownGuards(castle)-200):0, storeOf=castle=>Math.round(worthOf(castle)*sackRules.store);
const townBolts=castle=>worthOf(castle)>=sackRules.rich?sackRules.bolts:0, isTown=castle=>!!castle?.minor && (!!castle.holder || castle.kind==='pueblo');
const keeperOf=castle=>castle.holder||castle.house;
const castleById=id=>castles.find(c=>c.id===id)||null;
// El líder de la casa le pone nombre a su castillo extra. Sin nombre, vuelve al primero.
const castleName=text=>cleanText(typeof text==='string'?text:'',32).replace(/\s+/g,' ');
function nameCastle(id,name){const castle=castleById(id);if(castle?.extra)castle.name=castleName(name)||castle.first;return castle;}
const marksCastle=(hero,castle)=>!!castle && !!hero && heroHouseOf(hero)===castle.house && (leaderOf(castle.house)===hero || !leaderOf(castle.house)), hasPhoto=castle=>!!castle && (castle.extra || (castle.kind==='sede' && !castle.minor));
// Un héroe creado en la página entra en la misma lista. La sede de una casa que no tenía a nadie deja de ser un castillo menor.
function addHero(hero){
  const at=heroes.findIndex(h=>h.id===hero.id);
  if(at<0)heroes.push(hero);else if(heroes[at].extra)Object.assign(heroes[at],hero);
  for(const castle of castles)if(castle.kind==='sede' && castle.house===hero.house && castle.minor){castle.wasMinor={holder:castle.holder};delete castle.minor;delete castle.holder;}
  return findHero(hero.id);
}
function dropHero(id){
  const at=heroes.findIndex(h=>h.id===id && h.extra);
  if(at<0)return false;
  const [{house}]=heroes.splice(at,1);
  if(!heroes.some(h=>h.house===house))for(const castle of castles)if(castle.wasMinor && castle.house===house){castle.minor=true;if(castle.wasMinor.holder)castle.holder=castle.wasMinor.holder;delete castle.wasMinor;}
  return true;
}
// La ficha que rellena quien crea al héroe. Las mismas reglas para la página y para el servidor.
const heroTitles=['Señor dragón','Señora dragón','Rey','Reina','Príncipe','Princesa','Lord','Lady','Noble'];
const sheetRules={points:78,low:8,high:18,age:18,classes:['Guerrero','Explorador','Pícaro','Bárbaro','Paladín','Monje'],limits:{name:50,epithet:60,gender:30,nation:60,home:80,office:80,strong:240,weak:240,skill:60,skillText:500,weapon:60,weaponText:300,armor:60,armorText:300,about:1600,fight:700}};
function heroSheet(input){
  const text=key=>cleanText(typeof input?.[key]==='string'?input[key]:'',sheetRules.limits[key]).replace(/\n+/g,['about','fight'].includes(key)?'\n':' ');
  const name=text('name'), age=Number(input?.age), attrs={}, keys=['fuerza','destreza','constitucion','inteligencia','sabiduria','carisma'];
  ensurePlayer(name.length>=3 && /\p{L}/u.test(name),'Escribe el nombre del héroe.');
  ensurePlayer(raidHouses.includes(input?.house),'Elige una casa de la lista.');
  ensurePlayer(sheetRules.classes.includes(input?.cls),'Elige una clase de la lista.');
  const title=heroTitles.includes(input?.title)?input.title:'', style=fighterClasses.includes(input.cls) && Object.hasOwn(fightStyles,String(input?.style||''))?input.style:'';
  ensurePlayer(Number.isInteger(age) && age>=sheetRules.age && age<=999,'La edad mínima de un héroe es '+sheetRules.age+' años.');
  for(const key of keys){
    const n=Number(input?.attrs?.[key]);
    ensurePlayer(Number.isInteger(n) && n>=sheetRules.low && n<=sheetRules.high,'Cada atributo va de '+sheetRules.low+' a '+sheetRules.high+'.');
    attrs[key]=n;
  }
  const total=keys.reduce((n,key)=>n+attrs[key],0);
  ensurePlayer(total===sheetRules.points,'Los atributos deben sumar '+sheetRules.points+'. Ahora suman '+total+'.');
  for(const [key,label] of [['strong','el punto fuerte'],['weak','la debilidad'],['skill','el nombre de la habilidad especial'],['skillText','qué hace la habilidad especial'],['about','la descripción']])
    ensurePlayer(text(key),'Falta '+label+'.');
  const sorted=[...keys].sort((a,b)=>attrs[b]-attrs[a]), lines=key=>text(key).split('\n').map(line=>line.trim()).filter(Boolean);
  const slug=searchable(name).replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,48)||'heroe';
  return {id:slug,extra:true,name,epithet:text('epithet'),house:input.house,cls:input.cls,title,style,...(heroTitles.includes(input.dowry)?{dowry:input.dowry}:{}),focus:'50% 12%',
    info:[['Edad',age+' años'],['Género',text('gender')],['Casa',input.house],['Clase',input.cls],['Nacionalidad',text('nation')],['Residencia',text('home')],['Cargo',text('office')],['Bestias','Ninguna']].filter(([,value])=>value),
    attrs,best:sorted[0],worst:sorted.at(-1),strong:text('strong'),weak:text('weak'),skill:[text('skill'),text('skillText')],about:lines('about'),
    gear:[[text('weapon')||'Arma',text('weaponText')||'sin nombre propio.'],[text('armor')||'Armadura',text('armorText')||'sin nombre propio.']],
    fight:lines('fight').length?lines('fight'):['Aún no se ha contado cómo pelea.']};
}
const searchable=text=>String(text).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
// Sitios junto a los caminos donde caben un vigía o un campamento: x, y, castillo más cercano y camino.
const waypoints=[
  [300,252,"ultimo-hogar","ultimo-hogar","invernalia"],[289,270,"ultimo-hogar","ultimo-hogar","invernalia"],[275,285,"invernalia","ultimo-hogar","invernalia"],[205,276,"bosquespeso","bosquespeso","invernalia"],[226,277,"invernalia","bosquespeso","invernalia"],
  [244,289,"invernalia","bosquespeso","invernalia"],[261,321,"invernalia","invernalia","foso-cailin"],[264,340,"invernalia","invernalia","foso-cailin"],[262,360,"foso-cailin","invernalia","foso-cailin"],[258,379,"foso-cailin","invernalia","foso-cailin"],
  [289,382,"puerto-blanco","puerto-blanco","foso-cailin"],[273,388,"foso-cailin","puerto-blanco","foso-cailin"],[332,298,"fuerte-terror","fuerte-terror","invernalia"],[309,298,"invernalia","fuerte-terror","invernalia"],[286,302,"invernalia","fuerte-terror","invernalia"],
  [363,277,"fuerte-terror","fuerte-terror","bastion-kar"],[377,262,"fuerte-terror","fuerte-terror","bastion-kar"],[391,247,"bastion-kar","fuerte-terror","bastion-kar"],[366,311,"fuerte-terror","fuerte-terror","atalaya-viuda"],[377,325,"atalaya-viuda","fuerte-terror","atalaya-viuda"],
  [316,354,"fuerte-terror","puerto-blanco","fuerte-terror"],[327,333,"fuerte-terror","puerto-blanco","fuerte-terror"],[340,313,"fuerte-terror","puerto-blanco","fuerte-terror"],[266,411,"foso-cailin","foso-cailin","los-gemelos"],[259,436,"los-gemelos","los-gemelos","varamar"],
  [271,444,"los-gemelos","los-gemelos","aguasdulces"],[264,462,"aguasdulces","los-gemelos","aguasdulces"],[296,429,"los-gemelos","los-gemelos","nido-aguilas"],[318,433,"nido-aguilas","los-gemelos","nido-aguilas"],[354,457,"puerto-gaviota","nido-aguilas","puerto-gaviota"],
  [363,438,"nido-aguilas","nido-aguilas","piedra-runas"],[265,493,"aguasdulces","aguasdulces","harrenhal"],[279,506,"harrenhal","aguasdulces","harrenhal"],[246,499,"aguasdulces","aguasdulces","colmillo-dorado"],[317,512,"poza-doncella","harrenhal","poza-doncella"],
  [347,518,"valle-oscuro","poza-doncella","valle-oscuro"],[370,522,"valle-oscuro","valle-oscuro","rocadragon"],[386,508,"rocadragon","valle-oscuro","rocadragon"],[215,500,"castamere","castamere","colmillo-dorado"],[230,509,"colmillo-dorado","castamere","colmillo-dorado"],
  [195,515,"castamere","castamere","roca-casterly"],[188,533,"roca-casterly","castamere","roca-casterly"],[176,548,"roca-casterly","castamere","roca-casterly"],[181,563,"roca-casterly","roca-casterly","colina-plata"],[197,568,"colina-plata","roca-casterly","colina-plata"],
  [222,552,"colina-plata","colina-plata","colmillo-dorado"],[231,534,"colmillo-dorado","colina-plata","colmillo-dorado"],[294,537,"harrenhal","harrenhal","puente-amargo"],[292,557,"harrenhal","harrenhal","puente-amargo"],[288,576,"puente-amargo","harrenhal","puente-amargo"],
  [214,592,"altojardin","colina-plata","altojardin"],[214,614,"altojardin","colina-plata","altojardin"],[240,633,"altojardin","altojardin","puente-amargo"],[259,625,"puente-amargo","altojardin","puente-amargo"],[275,612,"puente-amargo","altojardin","puente-amargo"],
  [214,650,"altojardin","altojardin","colina-cuerno"],[207,666,"colina-cuerno","altojardin","colina-cuerno"],[181,692,"antigua","colina-cuerno","antigua"],[304,580,"puente-amargo","puente-amargo","valle-oscuro"],[323,568,"valle-oscuro","puente-amargo","valle-oscuro"],
  [338,552,"valle-oscuro","puente-amargo","valle-oscuro"],[355,554,"valle-oscuro","valle-oscuro","bastion-tormentas"],[357,574,"valle-oscuro","valle-oscuro","bastion-tormentas"],[364,593,"bastion-tormentas","valle-oscuro","bastion-tormentas"],[375,610,"bastion-tormentas","valle-oscuro","bastion-tormentas"],
  [372,646,"bastion-tormentas","bastion-tormentas","nido-grifo"],[344,661,"nido-grifo","nido-grifo","refugio-estival"],[326,656,"nido-grifo","nido-grifo","refugio-estival"],[307,654,"refugio-estival","nido-grifo","refugio-estival"],[290,631,"puente-amargo","refugio-estival","puente-amargo"],
  [290,613,"puente-amargo","refugio-estival","puente-amargo"],[294,667,"palosanto","refugio-estival","palosanto"],[207,697,"campoestrella","colina-cuerno","campoestrella"],[240,707,"campoestrella","campoestrella","palosanto"],[258,703,"sotoinfierno","campoestrella","palosanto"],
  [276,698,"palosanto","campoestrella","palosanto"],[291,705,"palosanto","palosanto","sotoinfierno"],[291,723,"sotoinfierno","palosanto","sotoinfierno"],[333,697,"palosanto","palosanto","lanza-sol"],[376,703,"lanza-sol","palosanto","lanza-sol"],
  [301,739,"sotoinfierno","sotoinfierno","lanza-sol"],[322,736,"sotoinfierno","sotoinfierno","lanza-sol"],[343,732,"sotoinfierno","sotoinfierno","lanza-sol"],[363,725,"lanza-sol","sotoinfierno","lanza-sol"],[721,746,"velthar","dracarys","velthar"],
  [289,351,"puerto-blanco"],[304,340,"puerto-blanco"],[279,366,"puerto-blanco"],[164,303,"bosquespeso"],[198,310,"bosquespeso"],
  [151,335,"bosquespeso"],[332,210,"ultimo-hogar"],[272,230,"ultimo-hogar"],[409,180,"bastion-kar"],[372,216,"bastion-kar"],
  [415,255,"bastion-kar"],[356,352,"atalaya-viuda"],[336,369,"atalaya-viuda"],[390,310,"atalaya-viuda"],[283,469,"aguasdulces"],
  [269,477,"aguasdulces"],[251,465,"aguasdulces"],[241,473,"aguasdulces"],[292,450,"los-gemelos"],[241,425,"varamar"],
  [252,444,"varamar"],[246,434,"varamar"],[238,435,"varamar"],[322,462,"nido-aguilas"],[349,414,"nido-aguilas"],
  [333,423,"nido-aguilas"],[326,447,"nido-aguilas"],[351,429,"nido-aguilas"],[350,476,"puerto-gaviota"],[399,464,"puerto-gaviota"],
  [355,468,"puerto-gaviota"],[379,448,"piedra-runas"],[370,414,"piedra-runas"],[392,440,"piedra-runas"],[377,440,"piedra-runas"],
  [305,486,"harrenhal"],[317,541,"harrenhal"],[278,526,"harrenhal"],[288,491,"harrenhal"],[321,497,"poza-doncella"],
  [333,517,"poza-doncella"],[327,507,"poza-doncella"],[163,443,"pyke"],[166,449,"pyke"],[157,597,"roca-casterly"],
  [179,588,"roca-casterly"],[154,543,"roca-casterly"],[164,583,"roca-casterly"],[220,479,"castamere"],[200,476,"castamere"],
  [209,487,"castamere"],[207,510,"castamere"],[200,526,"castamere"],[244,565,"colina-plata"],[202,548,"colina-plata"],
  [230,573,"colina-plata"],[198,583,"colina-plata"],[232,560,"colina-plata"],[258,543,"colmillo-dorado"],[260,526,"colmillo-dorado"],
  [179,623,"altojardin"],[237,609,"altojardin"],[194,640,"altojardin"],[148,677,"antigua"],[191,722,"antigua"],
  [148,696,"antigua"],[164,686,"antigua"],[175,721,"antigua"],[181,710,"antigua"],[170,657,"colina-cuerno"],
  [189,659,"colina-cuerno"],[179,670,"colina-cuerno"],[196,668,"colina-cuerno"],[199,690,"colina-cuerno"],[180,654,"colina-cuerno"],
  [174,736,"el-rejo"],[135,734,"el-rejo"],[149,742,"el-rejo"],[141,746,"el-rejo"],[341,617,"bastion-tormentas"],
  [410,601,"bastion-tormentas"],[402,646,"bastion-tormentas"],[389,585,"bastion-tormentas"],[338,639,"nido-grifo"],[381,662,"nido-grifo"],
  [260,658,"refugio-estival"],[318,636,"refugio-estival"],[275,653,"refugio-estival"],[399,507,"rocadragon"],[391,498,"rocadragon"],
  [383,500,"rocadragon"],[386,719,"lanza-sol"],[418,677,"lanza-sol"],[354,711,"lanza-sol"],[356,738,"lanza-sol"],
  [373,716,"lanza-sol"],[220,744,"campoestrella"],[232,680,"campoestrella"],[235,728,"campoestrella"],[247,689,"campoestrella"],
  [224,694,"campoestrella"],[713,680,"dracarys"],[730,724,"dracarys"],[727,736,"dracarys"],[708,741,"dracarys"],
  [714,705,"dracarys"],[722,723,"dracarys"],[709,725,"dracarys"],[757,750,"velthar"],[711,764,"velthar"],
  [719,757,"velthar"],[723,765,"velthar"],[726,753,"velthar"],[734,769,"velthar"],[740,648,"zobrieza"],
  [771,662,"zobrieza"],[747,686,"zobrieza"],[733,669,"zobrieza"],[809,660,"zobrieza"],[752,665,"zobrieza"],
  [761,695,"zobrieza"],[692,659,"driftmark"],[667,697,"driftmark"],[669,756,"driftmark"],[686,704,"driftmark"],
  [698,668,"driftmark"],[684,714,"driftmark"],[685,743,"driftmark"]
].map(([x,y,castle,from,to])=>{
  const near=castleById('cas-'+castle);
  return {id:'pto-'+x+'-'+y,x,y,near:near.id,realm:near.realm,house:near.house,kind:'punto',name:from?'Camino de '+castleById('cas-'+from).name+' a '+castleById('cas-'+to).name:'Afueras de '+near.name};
});
// Puntos de mar donde una casa puede poner su flota: x, y y el castillo más cercano.
const seaPoints=[[316,372,"puerto-blanco"],[172,268,"bosquespeso"],[404,220,"bastion-kar"],[388,348,"atalaya-viuda"],[228,468,"aguasdulces"],[300,412,"los-gemelos"],[228,452,"varamar"],[324,412,"nido-aguilas"],[372,484,"puerto-gaviota"],[388,420,"piedra-runas"],[340,492,"poza-doncella"],[180,460,"pyke"],[204,436,"diez-torres"],[156,572,"roca-casterly"],[180,492,"castamere"],[156,708,"antigua"],[148,724,"el-rejo"],[388,620,"bastion-tormentas"],[356,676,"nido-grifo"],[420,500,"rocadragon"],[388,692,"lanza-sol"],[204,732,"campoestrella"],[308,684,"palosanto"],[276,756,"sotoinfierno"],[732,708,"dracarys"],[740,748,"velthar"],[748,716,"zobrieza"],[692,732,"driftmark"],[180,436,"pyke"],[780,724,"zobrieza"],[156,460,"pyke"],[412,716,"lanza-sol"],[124,748,"el-rejo"],[748,772,"velthar"],[780,700,"zobrieza"],[124,724,"el-rejo"],[156,756,"el-rejo"],[660,724,"driftmark"],[420,692,"lanza-sol"],[156,428,"pyke"],[412,316,"atalaya-viuda"],[412,356,"atalaya-viuda"],[724,788,"velthar"],[700,700,"driftmark"],[412,420,"piedra-runas"],[420,468,"rocadragon"],[412,524,"rocadragon"],[132,564,"roca-casterly"],[300,764,"sotoinfierno"],[332,676,"nido-grifo"],[140,540,"roca-casterly"],[164,244,"bosquespeso"],[420,444,"piedra-runas"],[780,748,"zobrieza"],[700,780,"velthar"],[388,372,"atalaya-viuda"],[148,284,"bosquespeso"],[428,204,"bastion-kar"],[388,396,"piedra-runas"],[396,740,"lanza-sol"],[340,388,"puerto-blanco"],[652,700,"driftmark"],[652,748,"driftmark"],[180,748,"el-rejo"],[444,228,"bastion-kar"],[132,588,"roca-casterly"],[420,620,"bastion-tormentas"],[212,244,"bosquespeso"],[124,700,"el-rejo"],[436,260,"bastion-kar"],[804,700,"zobrieza"],[156,508,"castamere"],[188,228,"bosquespeso"],[132,428,"pyke"],[420,652,"bastion-tormentas"],[364,388,"piedra-runas"],[132,668,"antigua"],[156,644,"colina-cuerno"],[140,612,"roca-casterly"],[252,220,"ultimo-hogar"],[124,404,"pyke"],[140,764,"el-rejo"],[108,732,"el-rejo"],[148,524,"roca-casterly"],[124,548,"roca-casterly"],[124,604,"roca-casterly"],[220,436,"varamar"]].map(([x,y,castle])=>{
  const near=castleById('cas-'+castle), side=['este','sureste','sur','suroeste','oeste','noroeste','norte','noreste'][(Math.round(Math.atan2(y-near.y,x-near.x)/(Math.PI/4))+8)%8];
  return {id:'mar-'+x+'-'+y,x,y,near:near.id,realm:near.realm,house:near.house,kind:'punto',sea:true,name:'Aguas de '+near.name+' ('+side+')'};
});
const pointById=id=>waypoints.find(p=>p.id===id)||seaPoints.find(p=>p.id===id)||null;
const spotById=id=>castleById(id)||pointById(id);
const castleOfHouse=house=>castles.find(c=>c.house===house && c.kind==='sede')||castles.find(c=>c.house===house)||null;
// Quién reina. En Valyria nadie manda sobre las demás casas.
const realmKings={'rey-norte':'ovidia-stark','rey-rojas':'vaegon-bolton','rey-rios':'brandon-i-tully','rey-valle':'august-arryn','rey-harrenhal':'dragna-hoare','rey-roca':'rylandd-reyne','rey-dominio':'gareth-gardener',
  'rey-tormenta':'boros-durrandon','rey-dorne':'tyene-nymeros-martell',...settings.kings};
const capitalOf=realm=>castleOfHouse(heroHouseOf(realmKings[realm])||seatOf(realm)?.houses[0]);
// Al llegar a su reino entra en su propio castillo; en otro, en el de quien gobierna.
const seatFor=(realm,heroId)=>realm===homeRealm(heroId)?castleOfHouse(heroHouseOf(heroId)):capitalOf(realm);
const spotOf=key=>spotById(key)||seatOf(key);
const roadName=point=>(point.sea?'las aguas':point.name.startsWith('Camino')?'el camino':'las afueras')+point.name.slice(point.name.indexOf(' de '));
const campName=point=>(point.sea?'':'un campamento en ')+roadName(point);
const placeName=key=>pointById(key)?roadName(pointById(key)):spotName(key);
const spotName=key=>castleById(key)?.name||(pointById(key)?campName(pointById(key)):landName(key));
const realmOf=key=>spotById(key)?.realm||key;
const isKing=heroId=>!!heroId && realmKings[homeRealm(heroId)]===heroId;
// Lo que gobierna cada héroe: un rey, todo su reino; los demás, lo de su casa.
function castlesOf(heroId){
  const house=heroHouseOf(heroId), realm=homeRealm(heroId), king=isKing(heroId);
  return castles.filter(c=>c.house===house || (king && c.realm===realm && landOfHouse(c.house)===realm));
}
// ===== Alianzas, vasallos y matrimonios =====
// Cada casa tiene hasta 3 aliados: 2 por acuerdo y 1 por boda. No se pueden romper.
const bondRules={pacts:2,ally:20,wed:30,wedSpeed:15,vassal:10,stranger:20,speed:10,weddingHours:5,...settings.bonds};
const vassalsOf={Arryn:['Royce'],Reyne:['Lannister','Serrett'],Martell:['Dayne'],Tully:['Greyjoy'],Targaryen:['Velaryon'],...settings.vassals};
// El título de la ficha. El staff puede cambiarlo; aquí van los de siempre.
const titleRank={Rey:5,Reina:5,'Príncipe':4,Princesa:4,'Señor dragón':3,'Señora dragón':3,Lord:2,Lady:2,Noble:1};
const firstTitles={'samael-i-targaryen':'Señor dragón','arion-belaerys':'Señor dragón','perzyx-blackfyre':'Señor dragón',
  'rylandd-reyne':'Rey','gareth-gardener':'Rey','boros-durrandon':'Rey','brandon-i-tully':'Rey','august-arryn':'Rey','vaegon-bolton':'Rey','ovidia-stark':'Reina','dragna-hoare':'Reina','tyene-nymeros-martell':'Princesa',
  'nartex-lannister':'Lord','lucian-hightower':'Lord','garrell-greyjoy':'Lord','maelor-velaryon':'Lord','bennar-royce':'Lord','jared-serrett':'Lord','aella-dayne':'Lady',
  'vhaella-belaerys':'Noble','margaret-reyne':'Noble','ceryse-gardener':'Noble','isabella-durrandon':'Noble','celia-tully':'Noble','arlet-lannister':'Noble','alice-hightower':'Noble','darian-bolton':'Noble','nymeria-dayne':'Noble'};
let titleBook={};
const setTitles=book=>{titleBook=book||{};};
const titleOf=heroId=>{const hero=findHero(heroId);return !hero?'':hero.extra?hero.title||'':Object.hasOwn(titleBook,heroId)?titleBook[heroId]:firstTitles[heroId]||'';};
// Las filas de la ficha, con el tipo de peleador y el título.
const sheetInfo=hero=>{
  const title=titleOf(hero.id), rows=hero.info.map(([name,value])=>name==='Clase'?[name,classText(hero)]:[name,value]), at=rows.findIndex(([name])=>name==='Cargo');
  if(title)rows.splice(at<0?rows.length:at,0,['Título',title]);
  return rows;
};
// Quién manda en una casa: su líder de siempre. Si no tiene, el de mayor título.
function leaderOf(house){
  const first=houseLeaders[house];
  if(first && findHero(first))return first;
  const best=heroes.filter(hero=>hero.house===house && titleOf(hero.id)).sort((a,b)=>titleRank[titleOf(b.id)]-titleRank[titleOf(a.id)])[0];
  return best?.id||null;
}
const houseLeaders={Stark:'ovidia-stark',Targaryen:'samael-i-targaryen',Belaerys:'arion-belaerys',Reyne:'rylandd-reyne',Gardener:'gareth-gardener',Durrandon:'boros-durrandon',Tully:'brandon-i-tully',
  Arryn:'august-arryn',Martell:'tyene-nymeros-martell',Lannister:'nartex-lannister',Hightower:'lucian-hightower',Greyjoy:'garrell-greyjoy',Dayne:'aella-dayne',Bolton:'vaegon-bolton',
  Velaryon:'maelor-velaryon',Blackfyre:'perzyx-blackfyre',Hoare:'dragna-hoare',Serrett:'jared-serrett',Royce:'bennar-royce',...settings.leaders};
// Quién firma por la casa: su líder. Si nadie juega con él, el héroe de más nivel.
function speakerOf(house,rows){
  const players=rows.filter(p=>p.hero && heroHouseOf(p.hero)===house);
  return (players.find(p=>p.hero===leaderOf(house))||players.sort((a,b)=>(b.game?.xp||0)-(a.game?.xp||0) || a.hero.localeCompare(b.hero))[0])?.hero||null;
}
// Personajes creados como menores: aunque su ficha diga 18, no entran en bodas ni en seducción.
const unwed=['celia-tully','ceryse-gardener','alice-hightower'], courtReady=[], canCourt=id=>grownUp(id) && !unwed.includes(id) && (!findHero(id)?.extra || courtReady.includes(id));
// Solo se casan los héroes de 18 años o más. Sin una edad clara en su ficha, no pueden.
const grownUp=id=>(parseInt(findHero(id)?.info?.find(([name])=>name==='Edad')?.[1],10)||0)>=18;
// Los vínculos salen de las cuentas y se recuerdan para calcular poder y tiempos.
let bondBook={allies:{},couples:{}};
function readBonds(rows){
  const allies={}, couples={};
  const tie=(a,b,kind)=>{(allies[a]??={})[b]=kind==='boda' || allies[a]?.[b]==='boda'?'boda':kind;};
  for(const p of rows){
    for(const {houses:[a,b],kind} of p.game?.pacts||[]){tie(a,b,kind);tie(b,a,kind);}
    if(p.hero && p.game?.spouse)couples[p.hero]=p.game.spouse.hero;
  }
  return bondBook={allies,couples};
}
const setBonds=book=>{bondBook={allies:book?.allies||{},couples:book?.couples||{}};};
const alliesOf=house=>Object.keys(bondBook.allies[house]||{});
const areAllies=(a,b)=>!!bondBook.allies[a]?.[b];
// Dos casas unidas por una boda, o dos esposos de la misma casa.
const wedHouses=(a,b)=>bondBook.allies[a]?.[b]==='boda', wedded=(a,b)=>a!==b && (heroHouseOf(a)===heroHouseOf(b)?spouseOf(a)===b:wedHouses(heroHouseOf(a),heroHouseOf(b)));
const isVassal=(a,b)=>!!vassalsOf[a]?.includes(b) || !!vassalsOf[b]?.includes(a);
const spouseOf=id=>bondBook.couples[id]||null;
const alliedLand=(house,realm)=>landOfHouse(house)!==realm && alliesOf(house).some(other=>landOfHouse(other)===realm);
// Con quién va cada héroe: +20 % por casa aliada, +10 % por vasallo o señor. Las casas neutrales no suman ni restan.
function companyOf(heroId,crew){
  const own=heroHouseOf(heroId), others=[...new Set(crew.map(heroHouseOf))].filter(house=>house && house!==own), notes=[];
  let percent=0, strangers=[];
  if(crew.some(id=>heroHouseOf(id)===own && wedded(heroId,id))){percent+=bondRules.wed;notes.push('Va con su pareja: +'+bondRules.wed+' %');}
  for(const house of others){
    if(wedHouses(own,house)){percent+=bondRules.wed;notes.push('Casa '+house+', unida por matrimonio: +'+bondRules.wed+' %');}
    else if(areAllies(own,house)){percent+=bondRules.ally;notes.push('Casa '+house+', aliada: +'+bondRules.ally+' %');}
    else if(isVassal(own,house)){percent+=bondRules.vassal;notes.push('Casa '+house+', '+(vassalsOf[own]?.includes(house)?'vasalla':'tu señor')+': +'+bondRules.vassal+' %');}
    else strangers.push(house);
  }
  if(strangers.length)notes.push((strangers.length>1?'Casas ':'Casa ')+new Intl.ListFormat('es').format(strangers)+', neutral'+(strangers.length>1?'es':'')+(strangers.length>1?': no cambian tu poder':': no cambia tu poder'));
  return {percent,notes};
}
// Lo que tarda la ayuda: entre aliados, un 10 % menos.
const aidHours=(hero,house)=>{
  const way=marchHours(homeRealm(hero),landOfHouse(house));
  return areAllies(heroHouseOf(hero),house)?Math.round(12*way*(1-bondRules.speed/100))/12:way;
};
// Proposiciones guardadas en la cuenta de quien las hace.
const offersOf=rows=>rows.flatMap(p=>(p.game?.offers||[]).map(offer=>({...offer,row:p})));
const engagedTo=(rows,hero)=>offersOf(rows).find(o=>o.kind==='boda' && o.status!=='pedida' && (o.by===hero || o.to===hero));
const pactsOf=house=>Object.values(bondBook.allies[house]||{}).filter(kind=>kind!=='boda').length;
// La única alianza por boda de una casa, contando los compromisos ya aceptados.
function weddingTies(house,rows){
  const ties=new Set(Object.entries(bondBook.allies[house]||{}).filter(([,kind])=>kind==='boda').map(([other])=>other));
  for(const o of offersOf(rows))if(o.kind==='boda' && o.status!=='pedida'){
    const pair=[heroHouseOf(o.by),heroHouseOf(o.to)];
    const mate=pair.includes(house) && pair.find(other=>other!==house);
    if(mate)ties.add(mate);
  }
  return [...ties];
}
function weddingBlock(by,to,rows,own=null){
  const a=heroHouseOf(by), b=heroHouseOf(to);
  if(!a || !b || !rows.some(p=>p.hero===to))return 'Ese héroe no tiene jugador.';
  if(by===to)return 'Elige a otra persona.';
  if(!canCourt(by) || !canCourt(to))return 'Ese personaje no participa en bodas.';
  if(spouseOf(by))return 'Tu héroe ya está casado.';
  if(spouseOf(to))return findHero(to).name+' ya tiene pareja.';
  for(const id of [by,to]){const tie=engagedTo(rows,id);if(tie && tie.id!==own)return findHero(id).name+' ya tiene un compromiso con otra persona.';}
  // Una boda dentro de la casa no gasta su alianza por boda.
  if(a!==b)for(const [house,other] of [[a,b],[b,a]]){
    const taken=weddingTies(house,rows).find(name=>name!==other);
    if(taken)return 'La Casa '+house+' ya tiene su alianza por boda, con la Casa '+taken+'.';
  }
  return '';
}
function bondChanges(rows,input,book,now){
  const {edit,out}=book, actor=rows.find(p=>p.id===input.player), hero=actor.hero, own=heroHouseOf(hero), me=edit(actor), action=input.action;
  const tell=(house,text,skip=null)=>{for(const p of rows)if(p.hero && p.hero!==skip && heroHouseOf(p.hero)===house){const copy=edit(p);copy.game=ravenTo(copy.game,text);}};
  const offers=offersOf(rows), offer=offers.find(o=>o.id===input.offer);
  const keep=(row,fn)=>{const copy=edit(row);copy.game.offers=(copy.game.offers||[]).map(fn).filter(Boolean);};
  const update=(o,diff)=>keep(o.row,item=>item.id===o.id?diff && {...item,...diff}:item);
  const name=findHero(hero).name;
  if(action==='askPact'){
    const house=input.house;
    ensurePlayer(landOfHouse(house) && house!==own,'Elige otra casa.');
    ensurePlayer(speakerOf(own,rows)===hero,'Las alianzas de tu casa las decide '+findHero(speakerOf(own,rows)).name+'.');
    ensurePlayer(speakerOf(house,rows),'Esa casa no tiene jugadores.');
    ensurePlayer(!areAllies(own,house),'La Casa '+house+' ya es tu aliada.');
    ensurePlayer(pactsOf(own)<bondRules.pacts,'Tu casa ya tiene sus '+bondRules.pacts+' alianzas por acuerdo. La tercera solo puede ser por boda.');
    ensurePlayer(pactsOf(house)<bondRules.pacts,'La Casa '+house+' ya tiene sus '+bondRules.pacts+' alianzas por acuerdo.');
    ensurePlayer(!offers.some(o=>o.kind==='alianza' && [o.from,o.to].includes(own) && [o.from,o.to].includes(house)),'Ya hay una propuesta de alianza entre las dos casas.');
    me.game.offers=[...(me.game.offers||[]),{id:crypto.randomUUID(),kind:'alianza',by:hero,from:own,to:house,at:now}];
    tell(house,name+' (Casa '+own+') propone una alianza a tu casa. Responde '+findHero(speakerOf(house,rows)).name+' en Estado del reino.');
    return out();
  }
  if(action==='askWedding'){
    const to=input.to, blocked=weddingBlock(hero,to,rows);
    ensurePlayer(!blocked,blocked);
    ensurePlayer(!offers.some(o=>o.kind==='boda' && o.by===hero),'Ya hiciste una propuesta de matrimonio. Espera la respuesta o retírala.');
    ensurePlayer(!offers.some(o=>o.kind==='boda' && o.by===to && o.to===hero),findHero(to).name+' ya te pidió matrimonio. Respóndele.');
    me.game.offers=[...(me.game.offers||[]),{id:crypto.randomUUID(),kind:'boda',by:hero,to,at:now,status:'pedida'}];
    const row=rows.find(p=>p.hero===to), copy=edit(row);
    copy.game=ravenTo(copy.game,name+' (Casa '+own+') te pide matrimonio. Respóndele en Estado del reino.');
    return out();
  }
  ensurePlayer(offer,'Esa propuesta ya no existe.');
  if(action==='answerPact'){
    ensurePlayer(offer.kind==='alianza' && offer.to===own && speakerOf(own,rows)===hero,'Solo puede responder el líder de la casa.');
    update(offer,null);
    if(input.accept!==true){tell(offer.from,'La Casa '+own+' rechazó la alianza.');return out();}
    if(!areAllies(own,offer.from)){
      ensurePlayer(pactsOf(own)<bondRules.pacts,'Tu casa ya tiene sus '+bondRules.pacts+' alianzas por acuerdo.');
      ensurePlayer(pactsOf(offer.from)<bondRules.pacts,'La Casa '+offer.from+' ya completó sus alianzas por acuerdo.');
      const pact={id:offer.id,kind:'acuerdo',houses:[offer.from,own],at:now};
      for(const row of [offer.row,actor]){const copy=edit(row);copy.game.pacts=[...(copy.game.pacts||[]),pact];}
    }
    tell(offer.from,'La Casa '+own+' aceptó la alianza. Ya son aliadas.');tell(own,'Tu casa y la Casa '+offer.from+' ya son aliadas.',hero);
    return out();
  }
  if(action==='dropPact'){
    ensurePlayer(offer.kind==='alianza' && offer.from===own && (offer.by===hero || speakerOf(own,rows)===hero),'Esa propuesta no es tuya.');
    update(offer,null);
    return out();
  }
  ensurePlayer(offer.kind==='boda' && [offer.by,offer.to].includes(hero),'Esa propuesta no es tuya.');
  const partner=offer.by===hero?offer.to:offer.by, other=rows.find(p=>p.hero===partner);
  const letter=text=>{if(other){const copy=edit(other);copy.game=ravenTo(copy.game,text);}};
  if(action==='answerWedding'){
    ensurePlayer(offer.to===hero && offer.status==='pedida','Esa propuesta ya tiene respuesta.');
    if(input.accept!==true){update(offer,null);letter(name+' rechazó tu propuesta de matrimonio.');return out();}
    const blocked=weddingBlock(offer.by,offer.to,rows);
    ensurePlayer(!blocked,blocked);
    update(offer,{status:'aceptada'});
    letter(name+' aceptó casarse contigo. '+(homeRealm(partner)===homeRealm(hero)?'Cuando los dos estén en ':'Viaja a ')+landName(homeRealm(hero))+(homeRealm(partner)===homeRealm(hero)?', celebren la boda.':' para celebrar la boda.'));
    return out();
  }
  if(action==='dropWedding'){
    ensurePlayer(offer.status!=='boda','La boda ya empezó.');
    update(offer,null);
    letter(offer.status==='aceptada'?name+' rompió el compromiso.':name+' retiró su propuesta de matrimonio.');
    return out();
  }
  // La boda se celebra en el reino de quien aceptó, con los dos allí y libres.
  const land=homeRealm(offer.to), host=rows.find(p=>p.hero===offer.to), guest=rows.find(p=>p.hero===offer.by);
  ensurePlayer(offer.status==='aceptada' && host && guest,'Todavía no pueden casarse.');
  ensurePlayer(!settings.page?.paused,'El staff ha pausado las salidas.');
  for(const p of [guest,host]){
    ensurePlayer(placeOf(p)===land && !p.game.travel,findHero(p.hero).name+' tiene que estar en '+landName(land)+' para la boda.');
    ensurePlayer(!p.game.raid,findHero(p.hero).name+' tiene otra actividad. La boda puede empezar cuando la termine.');
  }
  const blocked=weddingBlock(offer.by,offer.to,rows,offer.id);
  ensurePlayer(!blocked,blocked);
  const until=now+bondRules.weddingHours*36e5;
  update(offer,{status:'boda',start:now,until,land});
  for(const [row,mate] of [[guest,offer.to],[host,offer.by]]){
    const copy=edit(row);
    copy.game.wedding={id:offer.id,hero:mate,start:now,until,land};
    copy.game.raid=marker({id:offer.id,start:now},'Boda con '+findHero(mate).name,row.hero);
  }
  letter('La boda con '+name+' empezó en '+landName(land)+'. Dura '+bondRules.weddingHours+' horas.');
  return out();
}
// Al terminar la boda quedan casados y sus casas, unidas.
function weddingTick(rows,book,now){
  for(const o of offersOf(rows)){
    if(o.kind!=='boda' || o.status!=='boda' || now<o.until)continue;
    const guest=o.row, host=rows.find(p=>p.hero===o.to), houses=[heroHouseOf(o.by),heroHouseOf(o.to)];
    const free=copy=>{delete copy.game.wedding;if(copy.game.raid?.id===o.id)copy.game.raid=null;};
    const first=book.edit(guest);
    first.game.offers=first.game.offers.filter(item=>item.id!==o.id);
    free(first);
    if(!host)continue;
    const second=book.edit(host), pact={id:o.id,kind:'boda',houses,at:o.until,heroes:[o.by,o.to]};
    free(second);
    for(const [copy,mate] of [[first,o.to],[second,o.by]]){
      copy.game.spouse={hero:mate,at:o.until};
      if(houses[0]!==houses[1])copy.game.pacts=[...(copy.game.pacts||[]),pact];
    }
    // Las demás propuestas que tuvieran pendientes ya no valen.
    for(const old of offersOf(rows))if(old.kind==='boda' && old.id!==o.id && [old.by,old.to].some(id=>[o.by,o.to].includes(id))){
      const copy=book.edit(old.row);copy.game.offers=(copy.game.offers||[]).filter(item=>item.id!==old.id);
    }
    for(const p of rows)if(p.hero && houses.includes(heroHouseOf(p.hero))){
      const copy=book.edit(p);
      copy.game=ravenTo(copy.game,new Intl.ListFormat('es').format([findHero(o.by).name,findHero(o.to).name])+' se casaron.'+(houses[0]===houses[1]?'':' Las Casas '+houses[0]+' y '+houses[1]+' quedan unidas por familia.'));
    }
  }
}
// Un envío tarda el doble que el torneo de ese reino. Una invasión, el triple que un envío.
function marchHours(from,to,kind='aid'){
  const a=spotOf(from), b=spotOf(to);
  return Math.round(4*marchRules[kind]*(tournamentRules.hours+tournamentRules.travelHours*distanceShare(a,b,tournaments)))/4;
}
const landName=realm=>seatOf(realm)?.name||'';
const everyUnit=[...armyUnits.troops,...armyUnits.siege,...armyUnits.ships];
const unitWords={arqueros:['arquero','arqueros'],infanteria:['de infantería','de infantería'],caballeria:['de caballería','de caballería'],suministros:['suministro','suministros'],barril:['barril de fuego valyrio','barriles de fuego valyrio'],catapulta:['catapulta','catapultas'],
  escorpion:['escorpión','escorpiones'],ariete:['ariete','arietes'],trebuquete:['trebuquete','trebuquetes'],barco:['barco','barcos'],galeon:['galeón','galeones'],destructor:['destructor','destructores']};
const unitCount=(unit,n)=>number.format(n)+' '+(unitWords[unit.id]?.[n===1?0:1]||'de '+unit.name.toLowerCase());
const unitList=units=>everyUnit.filter(unit=>units?.[unit.id]>0).map(unit=>unitCount(unit,units[unit.id])).join(', ');
function kitUnits(kit){
  const out={};
  for(const [group,list] of Object.entries(armyUnits))for(const unit of list){
    const n=kit?.[group]?.[unit.id]??0;
    ensurePlayer(Number.isInteger(n) && n>=0 && n<=1000000,'Revisa las cantidades de tu ejército.');
    if(n)out[unit.id]=n;
  }
  return out;
}
// Reclutas de una marcha: salen del establo con su experiencia y vuelven a él al terminar.
function kitRecruits(copy,kit){
  const stable=stableOf(copy.hero,copy.game).map(entry=>({...entry})), taken=[];
  for(const [id,value] of Object.entries(kit?.recruits||{})){
    const n=value??0;
    ensurePlayer(Number.isInteger(n) && n>=0 && n<=1000000,'Revisa las cantidades de tu ejército.');
    if(!n)continue;
    const group=stable.find(entry=>entry.id===id && isRecruit(entry.species)), busy=copy.game.raid?.kits?.[copy.hero]?.recruits?.[id]||0;
    ensurePlayer(group && n<=group.count-busy,'No tienes tantos reclutas libres en tu establo.');
    group.count-=n;
    taken.push({species:group.species,count:n,xp:group.xp||0});
  }
  if(taken.length)copy.game.stable=stable.filter(entry=>!isRecruit(entry.species) || entry.count>0);
  return taken;
}
// Cada jugador tiene hasta 300 tropas mágicas entre su establo y lo que mandó fuera. Lo regalado ya no cuenta.
const recruitTotal=row=>stableOf(row.hero,row.game).reduce((n,e)=>n+(isRecruit(e.species)?e.count||0:0),0)+(row.game.moves||[]).reduce((n,m)=>n+(m.gift?0:(m.recruits||[]).reduce((k,g)=>k+g.count,0)),0);
const recruitRoom=row=>Math.max(0,recruitRules.limit-recruitTotal(row));
// Mete las que caben, primero las más fuertes, y devuelve las que sobran.
function takeRecruits(copy,groups){
  let room=recruitRoom(copy);const fit=[], extra=[];
  for(const g of [...groups].sort((a,b)=>recruitWorth(b.species,recruitTier(b.xp||0))-recruitWorth(a.species,recruitTier(a.xp||0)))){
    const n=Math.min(room,g.count);room-=n;
    if(n)fit.push({...g,count:n});if(g.count>n)extra.push({...g,count:g.count-n});
  }
  stableRecruits(copy,fit);
  return extra;
}
const extraText=extra=>extra.map(g=>recruitLabel(g.species,g.count)).join(', ');
function stableRecruits(copy,groups){
  if(!groups?.length)return;
  const stable=stableOf(copy.hero,copy.game).map(entry=>({...entry}));
  for(const {species,count,xp} of groups){
    if(!(count>0))continue;
    const same=stable.find(entry=>sameRank(entry,{species,xp}));
    if(same){same.xp=mixXp(same,{count,xp});same.count+=count;}else stable.push({id:crypto.randomUUID(),species,count,xp:xp||0});
  }
  copy.game.stable=stable;
}
const beastNames=(row,ids)=>(ids||[]).map(id=>stableOf(row.hero,row.game).find(entry=>entry.id===id)).filter(Boolean).map(entry=>entry.name+' ('+entry.species.toLowerCase()+')');
const recruitLabel=(species,n)=>number.format(n)+' '+recruitWord(species,n);
// Todo lo que lleva una marcha, en palabras.
const loadList=(move,row)=>[unitList(move.units),...(move.recruits||[]).map(g=>recruitLabel(g.species,g.count)),...beastNames(row,move.beasts)].filter(Boolean).join(', ');
const loadedMove=move=>Object.keys(move.units||{}).length>0 || !!move.recruits?.length || !!move.beasts?.length;
// Lo que un jugador ya tiene fuera: marchas, tropas prestadas y su partida en curso. No se puede mandar dos veces.
function committedUnits(row){
  const out={}, add=units=>{for(const [id,n] of Object.entries(units||{}))out[id]=(out[id]||0)+n;};
  for(const move of row?.game?.moves||[])if(!move.gift)add(move.units);
  const kit=row?.game?.raid?.kits?.[row.hero];
  if(kit)for(const group of Object.keys(armyUnits))add(kit[group]);
  return out;
}
const marker=(move,label,hero)=>({id:move.id,kind:'march',date:move.start||Date.now(),destination:label,heroes:[hero],leader:hero,invited:[],
  waiting:false,difficulty:'normal',house:heroHouseOf(hero),houses:{[hero]:heroHouseOf(hero)}});
const ravenTo=(game,text,from=null)=>({...game,ravens:[...(game.ravens||[]),{id:crypto.randomUUID(),at:Date.now(),text,from,read:false}].slice(-40)});
const ledgerOf=(game,units,sign)=>({...game,ledger:[...(game.ledger||[]),...Object.entries(units).filter(([,n])=>n>0)
  .map(([unit,n])=>({id:crypto.randomUUID(),unit,n:sign*n}))].slice(-120)});
const campaignOf=(rows,id)=>{const row=rows.find(p=>p.game?.campaign?.id===id);return row?{row,war:row.game.campaign}:null;};
const atWar=(rows,realm,now=Date.now())=>[...rows.filter(p=>{const w=p.game?.campaign;return w && !w.waiting && w.realm===realm && now>=w.arrive;}).map(p=>p.game.campaign.arrive),...openWars(rows).filter(({c})=>c.realm===realm).map(({c})=>c.at)];
// Un reino está en guerra si lo atacan o si una de sus casas ataca.
const landAtWar=(rows,realm,now)=>[...atWar(rows,realm,now),...openWars(rows).filter(({c})=>landOfHouse(c.house)===realm).map(({c})=>c.at)];

// Copias editables de las cuentas que toca una acción.
function ledgerBook(rows){
  const edits=new Map(), calmed=new Set();
  return {edits,quiet(row){
    if(!edits.has(row.id)){edits.set(row.id,{...row,game:{...row.game,bag:openBag(row.game.bag),moves:[...(row.game.moves||[])]}});calmed.add(row.id);}
    return edits.get(row.id);
  },edit(row){
    if(calmed.delete(row.id))edits.get(row.id).revision++;
    if(!edits.has(row.id))edits.set(row.id,{...row,revision:row.revision+1,game:{...row.game,bag:openBag(row.game.bag),moves:[...(row.game.moves||[])]}});
    return edits.get(row.id);
  },row:id=>edits.get(id)||rows.find(p=>p.id===id),byHero(hero){const row=rows.find(p=>p.hero===hero);return row && (edits.get(row.id)||row);},
  out:()=>[...edits.values()]};
}
function setMove(copy,id,diff){copy.game.moves=copy.game.moves.map(m=>m.id===id?{...m,...diff}:m);}
// Da la vuelta: si ya había llegado tarda el viaje entero; si iba de camino, lo que lleva andado.
function turnBack(copy,move,now){
  const reached=now>=(move.arrive??Infinity);
  const home=reached?now+move.way*36e5:now+Math.max(0,now-(move.start||now));
  setMove(copy,move.id,{status:'back',turned:now,home,fought:reached && move.kind==='war' || reached && move.kind==='aid'});
}
function dropMove(copy,move){
  stableRecruits(copy,copy.game.moves.find(m=>m.id===move.id)?.recruits);
  copy.game.moves=copy.game.moves.filter(m=>m.id!==move.id);
  if(copy.game.raid?.kind==='march' && copy.game.raid.id===move.id)copy.game.raid=null;
}
function declareLosses(copy,move,losses,fallen){
  const units={...move.units}, lost={};
  for(const [id,value] of Object.entries(losses||{})){
    ensurePlayer(Object.hasOwn(units,id) && Number.isInteger(value) && value>=0 && value<=units[id],'Las bajas no pueden pasar de lo que enviaste.');
    if(!value)continue;
    lost[id]=value;units[id]-=value;
    if(!units[id])delete units[id];
  }
  // Los reclutas caídos no vuelven al establo; el inventario de Discord se ajusta solo.
  const recruits=(move.recruits||[]).map((group,i)=>{
    const value=(fallen||[])[i]??0;
    ensurePlayer(Number.isInteger(value) && value>=0 && value<=group.count,'Las bajas no pueden pasar de lo que enviaste.');
    return {...group,count:group.count-value};
  }).filter(group=>group.count>0);
  copy.game=ledgerOf(copy.game,lost,-1);
  setMove(copy,move.id,{units,recruits,counted:true});
}
// Viajes de rol: solo se mueve el héroe. Los tiempos parten de las 1 a 4 horas de un torneo según la distancia.
const tripModes={pie:{name:'A pie',scale:2},caballo:{name:'A caballo',scale:1},barco:{name:'En barco',scale:.75},volar:{name:'Volando',scale:.5}};
const flyTier=2;
const placeOf=row=>row?.game?.place||homeRealm(row?.hero);
// Castillo en el que está. Si no se guardó ninguno, el suyo o el de quien gobierna ese reino.
function castleOf(row){
  const realm=placeOf(row), castle=spotById(row?.game?.castle);
  return castle?.realm===realm?castle:seatFor(realm,row?.hero);
}
// Reino del que salen sus expediciones: el suyo, o el que visita si llevó allí a su ejército.
const baseOf=row=>row?.game?.army && row.game.place?row.game.place:homeRealm(row?.hero);
// Una cría no carga con nadie: el dragón o el grifo debe ser de tier 2 o más.
const flyersOf=(heroId,game)=>stableOf(heroId,game).filter(entry=>['Dragón','Grifo'].includes(kindOf(entry.species)?.name) &&
  beastView(entry,Date.now(),growthRate(heroId,entry.species)).tier>=flyTier);
function travelHours(heroId,game,from,to,mode){
  // Entre castillos del mismo reino se tarda la mitad.
  const base=(tournamentRules.hours+tournamentRules.travelHours*distanceShare(spotOf(from),spotOf(to),tournaments))*(realmOf(from)===realmOf(to)?.5:1);
  const dragon=mode==='volar' && flyersOf(heroId,game).some(entry=>kindOf(entry.species).name==='Dragón')?passivesOf(heroHouseOf(heroId)).own.dragonSpeed||0:0;
  const ally=alliedLand(heroHouseOf(heroId),realmOf(to))?bondRules.speed:0;
  return Math.max(.25,Math.round(12*base*tripModes[mode].scale*(1-dragon/100)*(1-ally/100))/12);
}
// Por qué un modo no sirve para ese viaje. Vacío si se puede.
function travelBlock(heroId,game,from,to,mode,army=false){
  if(mode==='volar' && army)return 'Tu ejército no puede volar. Elige otra forma de viajar.';
  if(mode==='volar' && !flyersOf(heroId,game).length)return 'Para volar necesitas un dragón o un grifo de tier 2 o más.';
  return '';
}
const sackActions=['sack','repair'];
const marchActions=['warIntrude','declareWar','warInvite','warAnswer','warMove','warSplit','warMerge','warLead','warBack','warYield','freeHostage',...sackActions,'travel','travelBack','raven','readRavens','sendAid','recallAid','invade','joinInvasion','declineInvasion','leaveInvasion','launchInvasion','cancelInvasion','endWar','declareLosses',...bondActions,...mapActions];
function marchChanges(rows,input,now=Date.now()){
  const actor=rows.find(p=>p.id===input.player);
  ensurePlayer(actor,sessionMessage);
  ensurePlayer(input.revision===actor.revision || (warActions.includes(input.action) && input.revision<actor.revision),staleMessage);
  const hero=actor.hero, own=heroHouseOf(hero);
  ensurePlayer(own,'Primero elige a tu héroe.');
  const book=ledgerBook(rows), {edit,out}=book, me=edit(actor), action=input.action;
  if(bondActions.includes(action))return bondChanges(rows,input,book,now);
  if(eventActions.includes(action))return eventChanges(rows,input,book,now);
  if(mapActions.includes(action))return mapChanges(rows,input,book,now);
  // Camino planeado para una columna: por tierra o, si lleva barcos, por mar.
  const columnRoute=(goal,units)=>{
    if(input.route===undefined)return {};
    const route=routeFor(actor.game,input.route,castleOfHouse(own).id,goal);
    ensurePlayer(route && route.mode!=='volar','Ese camino no sirve para esta marcha.');
    ensurePlayer(route.mode!=='barco' || armyUnits.ships.some(u=>units[u.id]>0),'Para ir por mar, manda al menos un barco.');
    return {via:route.via,...(route.mode==='barco'?{sea:true}:{})};
  };
  const longer=(goal,road)=>routeStretch(castleOfHouse(own).id,goal,road.sea?'barco':'caballo',road.via);
  const housePlayers=house=>rows.filter(p=>p.hero && heroHouseOf(p.hero)===house);
  const members=(war,fn)=>{for(const id of war.heroes){
    const row=book.byHero(id), move=row?.game.moves?.find(m=>m.war===war.id);
    if(move)fn(edit(rows.find(p=>p.hero===id)),move,id);
  }};
  const open=(kind)=>{
    ensurePlayer(!settings.page?.paused,'El staff ha pausado las salidas.');
    ensurePlayer((actor.game.moves||[]).filter(m=>m.kind!=='guard').length<marchRules.moves,'Tienes demasiadas marchas a la vez. Espera a que vuelva alguna.');
    const person=input.person===true;
    ensurePlayer(!person || !actor.game.raid,'Tu héroe ya está ocupado. Manda las tropas con un capitán.');
    return person;
  };
  if(sackActions.includes(action))return sackChanges(rows,input,book,now,{open,columnRoute});
  if(warActions.includes(action))return warChanges(rows,input,book,now,{open});
  if(action==='travel'){
    // Quien ya está fuera con su ejército viaja siempre con él, también para volver.
    // Sin castillo elegido, va al suyo si vuelve a su reino o al de quien gobierna el otro.
    const from=placeOf(actor), start=castleOf(actor), goal=input.castle===undefined?(typeof input.land==='string' && seatOf(input.land)?seatFor(input.land,hero):null):castleById(input.castle)||campAt(rows,hero,input.castle,now);
    const to=goal?.realm, mode=input.mode, home=homeRealm(hero), army=!(from===home && to===home) && (input.army===true || !!actor.game.army);
    ensurePlayer(!settings.page?.paused,'El staff ha pausado las salidas.');
    ensurePlayer(!actor.game.captive,'Tu héroe es rehén. No puede viajar hasta que lo suelten.');
    ensurePlayer(!actor.game.raid,'Tu héroe ya está ocupado. Espera a que termine para viajar.');
    ensurePlayer(typeof mode==='string' && Object.hasOwn(tripModes,mode),'Elige cómo viaja tu héroe.');
    ensurePlayer(goal && goal.id!==start.id,'Elige otro destino.');
    ensurePlayer(!army || actor.game.army || from===home,'Tu ejército está en '+landName(home)+'. Vuelve allí para salir con él.');
    const blocked=travelBlock(hero,actor.game,from,to,mode,army);
    ensurePlayer(!blocked,blocked);
    const route=input.route===undefined?null:routeFor(actor.game,input.route,start.id,goal.id);
    ensurePlayer(input.route===undefined || (route && route.mode===mode),'Ese camino no sirve para este viaje.');
    openWay({from:start.id,to:goal.id,mode:pathMode(mode),via:route?.via});
    const way=stretched(travelHours(hero,actor.game,start.id,goal.id,mode),routeStretch(start.id,goal.id,mode,route?.via)), id=crypto.randomUUID();
    const wing=mode==='volar' && (flyersOf(hero,actor.game).some(entry=>kindOf(entry.species).name==='Dragón')?'Dragón':'Grifo');
    me.game.travel={id,from,to,seat:start.id,castle:goal.id,mode,start:now,arrive:now+way*36e5,way,...(route?{via:route.via}:{}),...(wing?{wing}:{}),...(army?{army}:{})};
    me.game.raid=marker({id,start:now},(army?'Marcha con tu ejército a ':'Viaje a ')+(goal.id===seatFor(to,hero).id && to!==from?landName(to):goal.name),hero);
    return out();
  }
  if(action==='travelBack'){
    const trip=me.game.travel;
    ensurePlayer(trip && !trip.turned && now<trip.arrive,'Tu héroe no está de viaje.');
    me.game.travel={...trip,from:trip.to,to:trip.from,seat:trip.castle,castle:trip.seat,start:now,arrive:now+Math.max(6e4,now-trip.start),turned:true,...(trip.via?{via:[...trip.via].reverse()}:{})};
    me.game.raid=marker({id:trip.id,start:now},'Regreso a '+(trip.from===trip.to && trip.seat?spotName(trip.seat):landName(trip.from)),hero);
    return out();
  }
  if(action==='readRavens'){
    me.game.ravens=(me.game.ravens||[]).map(r=>({...r,read:true}));
    return out();
  }
  if(action==='raven'){
    const text=String(input.text||'').replace(/\s+\n/g,'\n').trim().slice(0,400);
    ensurePlayer(text,'Escribe el mensaje del cuervo.');
    const to=housePlayers(input.house).filter(p=>p.id!==actor.id);
    ensurePlayer(to.length,'En esa casa no hay nadie que pueda leerlo.');
    const recent=(actor.game.ravenLog||[]).filter(at=>now-at<36e5);
    ensurePlayer(recent.length<marchRules.ravens,'Tus cuervos descansan. Podrás mandar más dentro de un rato.');
    me.game.ravenLog=[...recent,now];
    for(const row of to){const copy=edit(row);copy.game=ravenTo(copy.game,text,{hero,house:own,to:input.house});}
    return out();
  }
  if(action==='sendAid'){
    const person=open(), units=kitUnits(input.kit), beasts=readBeasts(actor,{beasts:input.kit?.beasts},person), recruits=kitRecruits(me,input.kit), gold=input.gold??0, gift=input.gift===true, house=input.house;
    const target=rows.find(p=>p.hero===input.to);
    ensurePlayer(target && target.id!==actor.id && heroHouseOf(target.hero)===house,'Elige a quién de esa casa se lo mandas.');
    ensurePlayer(Number.isInteger(gold) && gold>=0 && gold<=me.game.bag.gold,'No tienes tanto oro.');
    const loaded=Object.keys(units).length>0 || recruits.length>0, sent=recruits.reduce((n,g)=>n+g.count,0);
    ensurePlayer(!gift || !sent || sent<=recruitRoom(target),findHero(target.hero).name+' solo tiene sitio para '+recruitRoom(target)+' tropas mágicas más. El máximo es '+recruitRules.limit+'.');
    ensurePlayer(loaded || beasts.length || gold || person,'Elige qué vas a mandar.');
    const realm=landOfHouse(house), goal=castleOfHouse(house).id, road=columnRoute(goal,units);
    openWay({from:castleOfHouse(own).id,to:goal,mode:road.sea?'barco':'caballo',via:road.via});
    const way=stretched(aidHours(hero,house),longer(goal,road));
    const move={id:crypto.randomUUID(),kind:'aid',status:'going',...road,person,units,beasts,recruits,gold,gift:gift && loaded,house,realm,to:target.hero,start:now,arrive:now+way*36e5,way};
    if(move.gift)me.game=ledgerOf(me.game,units,-1);
    me.game.bag.gold-=gold;
    me.game.moves=[...me.game.moves,move];
    if(person)me.game.raid=marker(move,'Ayuda a la Casa '+house,hero);
    return out();
  }
  if(action==='recallAid'){
    const move=me.game.moves.find(m=>m.id===input.move && m.kind==='aid');
    ensurePlayer(move && move.status!=='back','Esas tropas ya no están fuera.');
    ensurePlayer(move.status==='there' || (!move.gift && !move.gold),'Ese envío ya va de camino y no se puede parar.');
    turnBack(me,move,now);
    return out();
  }
  if(action==='declareLosses'){
    const move=me.game.moves.find(m=>m.id===input.move);
    ensurePlayer(move && !move.counted && !move.gift && (move.status==='there' || (move.status==='back' && move.fought)),'Ahora no puedes anotar bajas de esa marcha.');
    declareLosses(me,move,input.losses,input.fallen);
    if(move.status==='there')setMove(me,move.id,{counted:false});
    return out();
  }
  const enlist=(war,person,kit)=>{
    const units=kitUnits(kit), beasts=readBeasts(actor,{beasts:kit?.beasts},person), recruits=kitRecruits(me,kit);
    ensurePlayer(person || loadedMove({units,beasts,recruits}),'Elige qué tropas llevas o ve en persona.');
    const aim=warAim(war), road=war.mode==='gather'?{}:columnRoute(aim,units);
    const move={id:crypto.randomUUID(),kind:'war',status:'muster',war:war.id,...road,...(road.via?{times:longer(aim,road)}:{}),person,units,beasts,recruits,gold:0,gift:false,house:war.house,realm:war.realm,...(war.castle?{castle:war.castle}:{}),start:now};
    me.game.moves=[...me.game.moves,move];
    if(person)me.game.raid=marker(move,'Marcha hacia '+(war.castle?spotName(war.castle):landName(war.realm)),hero);
  };
  const launch=war=>{
    const aim=war.castle||war.realm;
    const plans=war.heroes.map(id=>{
      const from=homeRealm(id), meet=war.mode==='gather'?marchHours(from,war.gather):0;
      const times=rows.find(p=>p.hero===id)===actor?me.game.moves.find(m=>m.war===war.id)?.times||1:book.byHero(id)?.game.moves?.find(m=>m.war===war.id)?.times||1;
      return {id,meet,direct:stretched(marchHours(from,aim,'invade'),times),back:stretched(marchHours(from,aim),times)};
    });
    const together=now+Math.max(...plans.map(p=>p.meet))*36e5;
    const arrive=war.mode==='gather'?together+marchHours(war.gather,aim,'invade')*36e5:now+Math.max(...plans.map(p=>p.direct))*36e5;
    const next={...war,waiting:false,invited:[],start:now,arrive,...(war.mode==='gather'?{together}:{})};
    for(const plan of plans){
      const row=rows.find(p=>p.hero===plan.id), copy=edit(row), move=copy.game.moves.find(m=>m.war===war.id);
      setMove(copy,move.id,{status:'going',start:now,way:plan.back,arrive:war.mode==='gather'?arrive:now+plan.direct*36e5,
        ...(war.mode==='gather'?{gather:war.gather,meet:now+plan.meet*36e5,together}:{})});
      if(copy.game.raid?.id===move.id)copy.game.raid={...copy.game.raid,date:now};
    }
    me.game.campaign=next;
  };
  if(action==='invade'){
    ensurePlayer(false,'Ahora las guerras se declaran desde el mapa. Actualiza la página.');
    const person=open(), house=input.house, realm=landOfHouse(house), castle=input.castle===undefined?null:castleById(input.castle);
    ensurePlayer(realm && house!==own,'Elige otra casa.');
    ensurePlayer(input.castle===undefined || castle?.house===house,'Ese castillo no es de la Casa '+house+'.');
    ensurePlayer(!areAllies(own,house),'La Casa '+house+' es tu aliada. No la puedes invadir.');
    ensurePlayer(housePlayers(house).length,'Esa casa no tiene jugadores. No se la puede invadir.');
    ensurePlayer(!actor.game.campaign,'Ya diriges una invasión.');
    const invited=input.invited??[];
    ensurePlayer(Array.isArray(invited) && invited.length<=marchRules.crew && new Set([hero,...invited]).size===invited.length+1,'Puedes invitar hasta '+marchRules.crew+' héroes.');
    for(const id of invited)ensurePlayer(rows.some(p=>p.hero===id) && heroHouseOf(id)!==house,'Uno de los invitados no puede ir.');
    for(const id of invited)ensurePlayer(!areAllies(heroHouseOf(id),house),findHero(id).name+' es aliado de la Casa '+house+' y no puede marchar contra ella.');
    const mode=input.mode==='gather'?'gather':'separate';
    ensurePlayer(mode==='separate' || (seatOf(input.gather) && input.gather!==realm),'Elige un reino para reunirse que no sea el atacado.');
    const war={id:crypto.randomUUID(),leader:hero,house,realm,...(castle?{castle:castle.id}:{}),mode,gather:mode==='gather'?input.gather:null,invited:[...invited],heroes:[hero],waiting:invited.length>0,date:now};
    enlist(war,person,input.kit);
    me.game.campaign=war;
    if(!war.waiting)launch(war);
    for(const id of invited){const copy=edit(rows.find(p=>p.hero===id));copy.game=ravenTo(copy.game,findHero(hero).name+' te invita a marchar contra '+(castle?castle.name+', de la Casa ':'la Casa ')+house+'. Míralo en Estado del reino.',null);}
    return out();
  }
  const found=campaignOf(rows,input.war), war=found?.war;
  ensurePlayer(war,'Esa invasión ya no existe.');
  const chief=()=>edit(found.row);
  if(action==='declineInvasion'){
    ensurePlayer(war.invited.includes(hero),'Esa invitación ya no está disponible.');
    chief().game.campaign={...war,invited:war.invited.filter(id=>id!==hero)};
    return out();
  }
  if(action==='joinInvasion'){
    ensurePlayer(war.waiting && war.invited.includes(hero),'Esa invitación ya no está disponible.');
    ensurePlayer(!areAllies(own,war.house),'La Casa '+war.house+' es tu aliada. No puedes marchar contra ella.');
    const person=open();
    enlist(war,person,input.kit);
    chief().game.campaign={...war,invited:war.invited.filter(id=>id!==hero),heroes:[...war.heroes,hero]};
    return out();
  }
  if(action==='leaveInvasion'){
    const move=me.game.moves.find(m=>m.war===war.id);
    ensurePlayer(move && hero!==war.leader && move.status!=='back','No puedes retirarte de esa marcha.');
    if(war.waiting)dropMove(me,move);else turnBack(me,move,now);
    chief().game.campaign={...war,heroes:war.heroes.filter(id=>id!==hero)};
    return out();
  }
  ensurePlayer(hero===war.leader,'Solo quien empezó la invasión puede hacer eso.');
  if(action==='launchInvasion'){
    ensurePlayer(war.waiting,'La marcha ya salió.');
    launch(war);
    return out();
  }
  if(action==='cancelInvasion'){
    ensurePlayer(war.waiting,'La marcha ya salió.');
    members(war,(copy,move)=>dropMove(copy,move));
    me.game.campaign=null;
    return out();
  }
  ensurePlayer(action==='endWar' && !war.waiting,'Esa acción no está disponible.');
  members(war,(copy,move)=>{if(move.status!=='back')turnBack(copy,move,now);});
  me.game.campaign=null;
  return out();
}
// Lo que ocurre con el tiempo: llegadas, regresos, guerras olvidadas y el equipo de la ficha.
const valyrianArms=new Set(['arion-belaerys','vhaella-belaerys','samael-i-targaryen','jaenara-targaryen','maelor-velaryon','perzyx-blackfyre','vaegon-bolton',
  'rek-sai-bolton','rylandd-reyne','nartex-lannister','gareth-gardener','lucian-hightower','boros-durrandon','aella-dayne','bennar-royce','ovidia-stark']);
// Quienes gobiernan una casa que no es valyria: reciben una armadura de calidad 5 (+40 %).
const rulers=new Set(['rylandd-reyne','nartex-lannister','jared-serrett','gareth-gardener','lucian-hightower','boros-durrandon','brandon-i-tully',
  'dragna-hoare','august-arryn','tyene-nymeros-martell','aella-dayne','garrell-greyjoy','vaegon-bolton','bennar-royce','ovidia-stark']);
// Gobiernan y les faltaba el arma: la reciben una sola vez, en lugar de la de calidad 4.
const lateArms=['august-arryn','tyene-nymeros-martell','brandon-i-tully','dragna-hoare','garrell-greyjoy','jared-serrett'];
for(const id of lateArms)valyrianArms.add(id);
const valyrianBlade=/^Arma (?:suprema |pseudo )?valyria$/;
// Un héroe creado por el staff empieza con lo que corresponde al título con el que se creó.
const armTitles=['Rey','Reina','Príncipe','Princesa','Señor dragón','Señora dragón','Lord','Lady'], griffinTitles=['Rey','Reina','Príncipe','Princesa'];
const giftsFor=heroId=>[...masterGifts.filter(gift=>gift.hero===heroId),...(griffinTitles.includes(findHero(heroId)?.dowry)?[{id:'grifo-dote',hero:heroId,species:'Grifo',once:true}]:[])];
const ownsBeast=(row,species)=>stableOf(row.hero,row.game).some(entry=>entry.species===species) || (row.game.gifts||[]).some(gift=>gift.species===species) ||
  [row.game.bag,...Object.values(row.game.coffers||{})].some(bag=>bag?.beasts?.[species]>0);
function starterGear(heroId){
  return {arma:valyrianArms.has(heroId) || armTitles.includes(findHero(heroId)?.dowry)?'Arma pseudo valyria':'Arma de calidad 4',
    ...(houseKingdom[heroHouseOf(heroId)]==='Valyria'?{armadura:'Armadura pseudo valyria'}:{armadura:rulers.has(heroId)?'Armadura de calidad 5':'Armadura de calidad 4'})};
}
const renamedBeasts={'Cría de kraken':'Calamar ancla','Gusano de fuego':'Dragón valyrio'};
// ===== Duelos =====
// Cada turno los dos eligen sin ver al otro, tiran un d20 y la página decide. La IA solo lo cuenta.
const duelRules={choose:60,special:5,misses:3,turns:40,names:60,...settings.duel,top:55};
// ----- Tipos de peleador: para guerreros y paladines. Un efecto pequeño en los duelos.
const fighterClasses=['Guerrero','Paladín'];
const styleRules={rage:40,loose:3,read:2,riposte:1.5,light:.9,hold:.75,slow:.88,grit:1,...settings.styles};
const fightStyles={
  normal:{name:'Normal',text:'Si falla un ataque, el siguiente lleva +'+styleRules.grit+'.',moves:{atacar:'Si fallas, tu siguiente ataque lleva +'+styleRules.grit+'.'}},
  berserker:{name:'Berserker',text:'Su ataque pega más fuerte cuanta menos vida le queda. Se defiende peor.',moves:{atacar:'Pegas más fuerte cuanta menos vida te queda.',defender:'Te cubres peor: −'+styleRules.loose+'.'}},
  duelista:{name:'Duelista',text:'Contraataca y esquiva mejor, y su contraataque pega más fuerte. Su ataque normal pega un poco menos.',moves:{contra:'Lo lees mejor (+'+styleRules.read+') y devuelves más fuerte.',esquivar:'Esquivas mejor: +'+styleRules.read+'.',atacar:'Pegas un poco menos.'}},
  guardian:{name:'Guardián',text:'Recibe menos daño cuando se defiende o aguanta un golpe. Su ataque normal pega un poco menos.',moves:{defender:'Si te rompen la guardia, recibes menos daño.',aguantar:'Recibes menos daño.',atacar:'Pegas un poco menos.'}}
};
const heroStyles={'samael-i-targaryen':'berserker','arion-belaerys':'duelista','vaelor-belaerys':'duelista','vaegon-bolton':'duelista','august-arryn':'duelista','lucian-hightower':'duelista',
  'maelor-velaryon':'guardian','dragna-hoare':'guardian','gareth-gardener':'guardian','rylandd-reyne':'guardian','boros-durrandon':'normal','perzyx-blackfyre':'normal'};
const styleOf=heroId=>{const hero=findHero(heroId);return !hero || !fighterClasses.includes(hero.cls)?'':hero.extra?hero.style||'normal':heroStyles[heroId]||'';};
const classText=hero=>{const style=styleOf(hero.id);return style && style!=='normal'?hero.cls+' · '+fightStyles[style].name:hero.cls;};
// Lo que cambia el tipo en cada botón.
function styledAct(me,act){
  const move=me.pick, hit=move==='atacar';
  if(me.style==='berserker')return hit?{...act,mult:act.mult*(1+styleRules.rage/100*(1-me.hp/100))}:move==='defender'?{...act,bonus:act.bonus-styleRules.loose}:act;
  if(me.style==='duelista')return hit?{...act,mult:act.mult*styleRules.light}:move==='contra'?{...act,bonus:act.bonus+styleRules.read,riposte:styleRules.riposte}:move==='esquivar'?{...act,bonus:act.bonus+styleRules.read}:act;
  if(me.style==='guardian')return hit?{...act,mult:act.mult*styleRules.slow}:move==='defender' || move==='aguantar'?{...act,hold:styleRules.hold}:act;
  return me.style==='normal' && hit && me.grit?{...act,bonus:act.bonus+styleRules.grit}:act;
}
const duelMoves={
  atacar:{name:'Atacar',attrs:['fuerza'],hint:'Golpe directo.'},
  defender:{name:'Defenderse',attrs:['fuerza'],hint:'Bloquea. Si aguanta la guardia, casi no recibe daño.'},
  esquivar:{name:'Esquivar',attrs:['destreza'],hint:'Evita todo el golpe o lo recibe entero. Si sale, ataca mejor después.'},
  aguantar:{name:'Aguantar un golpe',attrs:['constitucion'],hint:'Recibe el golpe reducido y el siguiente ataque pega más.'},
  contra:{name:'Contraatacar',attrs:['destreza','inteligencia'],hint:'Si el rival ataca y lo lee bien, le devuelve el golpe. Si no ataca, pierde el turno.'},
  especial:{name:'Habilidad especial',attrs:[],hint:'La de tu héroe. Una vez cada '+duelRules.special+' turnos.'},
  distraccion:{name:'Distracción',attrs:['inteligencia'],hint:'El rival tira peor en el próximo turno.'},
  provocacion:{name:'Provocación',attrs:['carisma','sabiduria'],hint:'El rival se enfada: en el próximo turno se cubre mal y recibe más daño.'},
  seduccion:{name:'Seducción',attrs:['carisma'],hint:'El rival baja la guardia: en el próximo turno pega la mitad.'}
};
const between=(n,low,high)=>Math.max(low,Math.min(high,n));
const duelMod=value=>Math.floor((value-10)/2);
// Con dos atributos cuenta el promedio.
const attrMod=(attrs,keys,best=false)=>duelMod(best?Math.max(...keys.map(k=>attrs[k])):Math.floor(keys.reduce((n,k)=>n+attrs[k],0)/keys.length));
// Estados: qué se lee en pantalla.
const duelStates={torpe:'Desequilibrado',impulso:'Con impulso',expuesto:'Expuesto',provocado:'Provocado',duda:'Duda',veneno:'Envenenado',lento:'Piernas trabadas',desarmado:'Medio desarmado',furia:'Con furia',salvaje:'Sin guardia',guardia:'En guardia',raiz:'Plantado',advertido:'Prevenido'};
// Habilidad de cada héroe: con qué tira, qué gana y qué arriesga. «act» dice cómo se resuelve.
const duelSkills={
  'arion-belaerys':{attrs:['destreza','inteligencia'],pro:'Si el rival ataca, lo esquiva y golpea a la vez, muy fuerte.',con:'Si lo lee mal, recibe el golpe de lleno.',act:()=>({type:'guardia',style:'contra',bonus:4,riposte:1.75,takes:1.5,idle:'espera'})},
  'vhaella-belaerys':{attrs:['destreza'],pro:'Se escabulle y dispara en movimiento: evita el golpe y hiere.',con:'Si le han trabado las piernas o la provocaron, falla mucho más.',act:me=>({type:'guardia',style:'esquiva',bonus:hasFx(me,'lento','provocado','torpe')?-4:4,shot:.95})},
  'vaelor-belaerys':{attrs:['destreza','sabiduria'],pro:'Si el rival está ocupado atacando o hablando, entra por el flanco.',con:'Si el rival se está cubriendo, no encuentra el hueco.',act:(me,foe,his)=>his.type==='guardia'?{type:'golpe',bonus:-3,mult:1}:{type:'golpe',bonus:5,mult:1.5}},
  'samael-i-targaryen':{attrs:['fuerza'],pro:'Rompe la guardia: de nada sirve cubrirse, y el rival queda expuesto.',con:'Si lo esquivan, queda abierto.',act:(me,foe,his)=>({type:'golpe',bonus:3,mult:1.25,pierce:['bloqueo','aguante'],hit:[['rival','expuesto',30,1]],miss:[['yo','expuesto',35,1]]})},
  'jaenara-targaryen':{attrs:['sabiduria'],pro:'Corrige a tiempo: se quita los males, se repone un poco y tira mejor.',con:'No hace daño ese turno.',act:()=>({type:'calma',heal:16,clean:true,soak:.6,gain:[['yo','impulso',4,2]]})},
  'maelor-velaryon':{attrs:['fuerza','sabiduria'],pro:'Retrocede, y si el rival avanza lo recibe con todo el hacha.',con:'Si el rival no muerde el anzuelo, gasta la habilidad en vano.',act:()=>({type:'guardia',style:'contra',bonus:5,riposte:1.9,takes:1.15,idle:'gasta'})},
  'perzyx-blackfyre':{attrs:['destreza','inteligencia'],pro:'Repite contra el rival la habilidad que ya le vio usar.',con:'Si aún no la ha visto, o depende de venenos, animales o armas raras, solo es un buen golpe.',act:(me,foe,his,d)=>{const seen=foe.shown && duelSkills[foe.hero];return seen && !seen.own && foe.hero!==me.hero?{...seen.act(me,foe,his,d),copied:true}:{type:'golpe',bonus:3,mult:1.3};}},
  'ovidia-stark':{attrs:['sabiduria','constitucion'],pro:'Si el rival está herido, dudando o escondido tras su guardia, huele el miedo y le va a la garganta con todo.',con:'Contra uno sereno, con furia o plantado no huele nada: queda en un golpe cualquiera.',act:(me,foe,his)=>{const calm=hasFx(foe,'furia','raiz','impulso','guardia'), fear=!calm && (foe.hp<=60 || his.type==='guardia' || hasFx(foe,'duda','torpe','expuesto','lento','veneno','desarmado'));return fear?{type:'golpe',bonus:4,mult:1.5,pierce:['bloqueo','aguante']}:{type:'golpe',bonus:calm?-3:0,mult:1};}},
  'vaegon-bolton':{attrs:['destreza'],pro:'Si hiere, se enciende y pega más durante 3 turnos.',con:'Mientras persigue, se cubre peor.',act:(me,foe)=>({type:'golpe',bonus:foe.hp<100?3:0,mult:1.1,hit:[['yo','furia',25,3],['yo','salvaje',3,3]]})},
  'rek-sai-bolton':{attrs:['destreza','constitucion'],pro:'Pelea con frenesí: pega mucho más durante 3 turnos, sobre todo si está herido.',con:'No se cubre: recibe más daño y casi no puede defenderse.',act:me=>({type:'golpe',bonus:2,mult:1.1,gain:[['yo','furia',me.hp<=60?50:30,3],['yo','salvaje',6,3]]})},
  'darian-bolton':{attrs:['carisma','sabiduria'],pro:'Su dulzura hace dudar al rival, y ella aprovecha para clavar a Espina.',con:'Cada vez que la repite, funciona peor.',act:me=>({type:'truco',bonus:4-5*me.uses,shot:1,fx:[['rival','duda',50,1],['rival','torpe',3,1]]})},
  'brandon-i-tully':{attrs:['sabiduria','constitucion'],pro:'Cansa a su presa: cuanto más dura la pelea, más fuerte golpea.',con:'Al principio casi no sirve.',act:(me,foe,his,d)=>({type:'golpe',bonus:Math.min(6,Math.floor(d.turn/2)-1),mult:Math.min(1.8,1+.07*d.turn),hit:[['rival','torpe',2,2]]})},
  'ellyn-tully':{attrs:['destreza'],pro:'Si falla la primera flecha, corrige el pulso y la segunda sale mejor.',con:'Si falla las dos, el orgullo la desconcentra.',act:()=>({type:'golpe',bonus:1,mult:1.3,again:5,miss:[['yo','torpe',4,1]]})},
  'celia-tully':{attrs:['destreza','inteligencia'],pro:'Clava la flecha delante del rival y lo frena en seco.',con:'Protege más de lo que hiere, y luego queda peor cubierta.',act:()=>({type:'guardia',style:'bloqueo',bonus:6,shot:.45,win:[['rival','lento',5,2],['rival','torpe',3,1]],after:[['yo','salvaje',2,1]]})},
  'dragna-hoare':{attrs:['fuerza','constitucion'],pro:'Quien la ataca lo paga: siempre responde con el hacha.',con:'No evita la herida.',act:()=>({type:'guardia',style:'aguante',bonus:2,riposte:1.45,sure:true,idle:'espera'})},
  'garrell-greyjoy':{attrs:['constitucion'],when:me=>me.hp<=45,pro:'Cuando cualquiera estaría acabado, se levanta, se repone y pega mucho más.',con:'Solo con 45 % de vida o menos, y ya no se defiende.',act:()=>({type:'golpe',bonus:3,mult:1.2,heal:24,gain:[['yo','furia',30,3],['yo','salvaje',6,3]]})},
  'august-arryn':{attrs:['destreza','carisma'],own:true,pro:'Napolitano se lanza a la cara del rival y August entra con la espada.',con:'Contra un rival bien cubierto, el halcón no llega.',act:(me,foe,his)=>({type:'golpe',bonus:his.style==='bloqueo'?-3:4,mult:1.25,hit:[['rival','torpe',3,1]]})},
  'rylandd-reyne':{attrs:['fuerza','carisma'],pro:'Se cubre tras el escudo y prepara un solo golpe con todo para el turno siguiente.',con:'Si le rompen la guardia, pierde la calma y ese golpe.',act:()=>({type:'guardia',style:'bloqueo',bonus:5,idle:'carga',win:[['yo','impulso',5,1],['yo','furia',80,1]]})},
  'margaret-reyne':{attrs:['inteligencia','carisma'],own:true,pro:'Ya había comprado a alguien: el rival nota la copa y la correa floja.',con:'Si descubren el soborno, el rival queda prevenido.',act:me=>({type:'truco',bonus:3-4*me.uses,fx:[['rival','veneno',7,3],['rival','torpe',3,2]],fail:[['rival','advertido',3,1]]})},
  'nartex-lannister':{attrs:['inteligencia'],pro:'Le cierra las salidas: durante 3 turnos el rival esquiva y se cubre peor.',con:'Si el plan se le cae, se queda sin saber qué hacer.',act:()=>({type:'truco',bonus:2,shot:.55,fx:[['rival','lento',5,3],['rival','expuesto',20,3]],fail:[['yo','torpe',4,1]]})},
  'arlet-lannister':{attrs:['destreza','carisma'],pro:'Si le sale, es el golpe más fuerte de todos.',con:'Si falla, queda totalmente expuesto.',act:()=>({type:'golpe',bonus:-1,mult:2.1,miss:[['yo','expuesto',60,1],['yo','torpe',3,1]]})},
  'bennar-royce':{attrs:['fuerza','constitucion'],pro:'Agarra al rival y lo lleva al suelo: le hace daño, le traba las piernas y su arma casi no le sirve por 2 turnos.',con:'Con su pierna mala, a un rival ágil o que está esquivando casi nunca lo atrapa.',act:(me,foe,his)=>({type:'golpe',bonus:his.style==='esquiva'?-5:foe.attrs.destreza>=16?0:4,mult:1.1,pierce:['aguante'],hit:[['rival','lento',5,2],['rival','desarmado',40,2]]})},
  'jared-serrett':{attrs:['inteligencia','destreza'],pro:'Deja un hueco a propósito: si el rival ataca, esquiva y cobra.',con:'Si calcula mal, el golpe se lo lleva él.',act:()=>({type:'guardia',style:'contra',bonus:4,riposte:1.55,takes:1.35,idle:'espera',win:[['yo','impulso',2,1]]})},
  'gareth-gardener':{attrs:['constitucion'],pro:'Se planta: durante 3 turnos recibe mucho menos daño y nada le quita la postura.',con:'No puede esquivar ni perseguir, y pega un poco menos.',act:()=>({type:'calma',clean:true,soak:.5,gain:[['yo','raiz',42,3]]})},
  'ceryse-gardener':{attrs:['carisma','inteligencia'],own:true,pro:'Su perro muerde la bota del rival y no lo suelta.',con:'Mientras el perro está ocupado, ella se cubre peor.',act:()=>({type:'truco',bonus:5,shot:.6,fx:[['rival','lento',5,2],['rival','torpe',4,2]],after:[['yo','salvaje',2,2]]})},
  'lucian-hightower':{attrs:['destreza','constitucion'],pro:'Desvía en el último instante golpes que parecían certeros, y sigue en guardia.',con:'Es defensa pura: no hiere a nadie.',act:()=>({type:'guardia',style:'bloqueo',bonus:9,idle:'carga',win:[['yo','guardia',35,2],['yo','impulso',4,2]]})},
  'alice-hightower':{attrs:['destreza','sabiduria'],pro:'Por un instante se mueve como el caballero de sus sueños y da un golpe limpio. Si ya está herida, sale más fuerte.',con:'Dura un parpadeo: al volver en sí se paraliza, y en el turno siguiente tira peor y queda descubierta.',act:me=>({type:'golpe',bonus:me.hp<=60?4:2,mult:me.hp<=60?1.7:1.4,pierce:['bloqueo'],after:[['yo','torpe',5,1],['yo','expuesto',20,1]]})},
  'mace-hightower':{attrs:['inteligencia','carisma'],own:true,pro:'Ya lo había envenenado con una copa: el rival pierde vida y tira peor durante varios turnos.',con:'Funciona mejor al empezar. Más tarde, o la segunda vez, casi nadie acepta nada de sus manos.',act:(me,foe,his,d)=>({type:'truco',bonus:(d.turn<=2?4:0)-5*me.uses,fx:[['rival','veneno',7,4],['rival','torpe',3,2]],fail:[['rival','advertido',3,1]]})},
  'boros-durrandon':{attrs:['fuerza','constitucion'],pro:'Aguanta sin retroceder y responde con un hachazo que derriba.',con:'Siempre le cuesta una herida.',act:(me,foe,his)=>his.type==='golpe'?{type:'guardia',style:'aguante',bonus:3,riposte:1.6,sure:true}:{type:'golpe',bonus:2,mult:1.25,cost:6}},
  'isabella-durrandon':{attrs:['destreza','sabiduria'],pro:'Amaga, se mete en la guardia y clava la daga en el hueco de la armadura.',con:'Quien ya le vio el truco no cae tan fácil.',act:me=>({type:'golpe',bonus:4-5*me.uses,mult:1.45,pierce:['bloqueo','aguante']})},
  'tyene-nymeros-martell':{attrs:['destreza','inteligencia'],own:true,pro:'El veneno le adormece las piernas: 3 turnos casi sin poder esquivar.',con:'Solo funciona si logra cortar piel.',act:()=>({type:'golpe',bonus:2,mult:1,hit:[['rival','lento',6,3],['rival','torpe',3,2]]})},
  'danica-dayne-nymeros-martell':{attrs:['destreza','carisma'],own:true,pro:'Enreda al rival con el látigo, lo saca de su postura y entra con la daga.',con:'Si el rival es más fuerte y aguanta el tirón, la arrastra a ella.',act:(me,foe)=>({type:'golpe',bonus:3,mult:1.3,hit:[['rival','torpe',3,1],['rival','expuesto',15,1]],miss:foe.attrs.fuerza-me.attrs.fuerza>=4?[['yo','desarmado',30,1],['yo','torpe',3,1]]:[]})},
  'aella-dayne':{attrs:['inteligencia','destreza'],own:true,pro:'Un corte basta: el veneno le baja la vida durante 4 turnos.',con:'El corte es pequeño, y contra un rival bien cubierto cuesta encontrar la junta.',act:(me,foe,his)=>({type:'golpe',bonus:his.style==='bloqueo'?-2:4,mult:.6,hit:[['rival','veneno',7,4],['rival','torpe',2,2]]})},
  'nymeria-dayne':{attrs:['sabiduria'],pro:'Sabe lo que el rival va a hacer y responde justo a eso.',con:'Si está desequilibrada o provocada, no lo ve bien.',act:(me,foe,his)=>{const bonus=hasFx(me,'torpe','provocado')?-4:3;return his.type==='golpe'?{type:'guardia',style:'contra',bonus,riposte:1.25,takes:1}:{type:'golpe',bonus,mult:1.3,pierce:['bloqueo','aguante','esquiva','contra']};}},
  npc:{attrs:['fuerza','destreza'],best:true,pro:'Junta todas sus fuerzas en un golpe.',con:'Si falla, queda abierto.',act:()=>({type:'golpe',bonus:1,mult:1.5,miss:[['yo','expuesto',25,1]]})}
};
// Ajuste fino del daño para que todos ganen parecido en Parejo. Sale de simular miles de duelos.
const duelPar={'arion-belaerys':1.09,'vhaella-belaerys':1.02,'vaelor-belaerys':0.89,'samael-i-targaryen':0.7,'jaenara-targaryen':1.33,'maelor-velaryon':1.11,'perzyx-blackfyre':0.92,'ovidia-stark':0.97,'vaegon-bolton':0.99,'rek-sai-bolton':0.99,'darian-bolton':1.06,'brandon-i-tully':0.87,'ellyn-tully':0.75,'celia-tully':1.17,'dragna-hoare':1.01,'garrell-greyjoy':0.82,'august-arryn':0.85,'rylandd-reyne':1.44,'margaret-reyne':1.34,'nartex-lannister':1.1,'arlet-lannister':1.01,'bennar-royce':0.86,'jared-serrett':1.44,'gareth-gardener':1.27,'ceryse-gardener':1.15,'lucian-hightower':1.16,'alice-hightower':0.86,'mace-hightower':1.32,'boros-durrandon':0.78,'isabella-durrandon':1,'tyene-nymeros-martell':1.03,'danica-dayne-nymeros-martell':0.92,'aella-dayne':0.84,'nymeria-dayne':0.83};
const skillName=side=>side.npc?'Golpe de maestro':findHero(side.hero)?.skill?.[0]||'Habilidad especial';
// Rivales de práctica: del que apenas sabe agarrar la espada al que adivina lo que vas a hacer.
const duelNpcs=[
  {name:'Recluta',title:'Nivel 1 · Apenas sabe sostener la espada',attr:9,bonus:-3,wit:0},
  {name:'Guardia',title:'Nivel 2 · Conoce lo básico',attr:11,bonus:-1,wit:.3},
  {name:'Caballero errante',title:'Nivel 3 · Ha ganado sus duelos',attr:13,bonus:0,wit:.55},
  {name:'Campeón de torneos',title:'Nivel 4 · Lee a su rival',attr:14,bonus:2,wit:.8},
  {name:'Leyenda del acero',title:'Nivel 5 · No perdona un error',attr:16,bonus:3,wit:1}
];
const duelModes={parejo:'Parejo',cancion:'La canción de los héroes'};
const duelPlaces=['el patio de armas de un castillo','la arena de un torneo, ya sin público','un claro del bosque, junto al camino','la orilla de un río, sobre la grava','las ruinas de un septo sin techo','un muelle vacío al amanecer','la plaza de una aldea, con las puertas cerradas','una loma seca sobre el campamento'];
function hasFx(side,...ids){return side.fx.some(f=>ids.includes(f.id));}
const fxSum=(side,id)=>side.fx.filter(f=>f.id===id).reduce((n,f)=>n+f.n,0);
const duelist=(heroId,game,mode)=>{
  const hero=findHero(heroId), stats=progressAt(game||{xp:0}), song=mode==='cancion';
  const attrs={...hero.attrs};
  if(song)for(const key of stats.breaks)attrs[key]++;
  // En Parejo todos son nivel 1 con el mismo equipo.
  const worn=game?.equipped||{};
  return {hero:heroId,name:hero.name,house:hero.house,attrs,level:song?stats.level:1,weapon:song?worn.arma||'':'',armor:song?worn.armadura||'':'',keen:song?edgeRules.step*edgeOf(game):0,
    hp:100,fx:[],wait:0,uses:0,shown:false,missed:0,last:null,streak:0,pick:null,edge:0,force:1,par:duelPar[heroId]||1,style:styleOf(heroId)};
};
function duelNpc(level){
  const kind=duelNpcs[level-1], attrs=Object.fromEntries(Object.keys(attributes).map(key=>[key,kind.attr]));
  return {hero:null,npc:level,name:kind.name,house:null,attrs,level:1,weapon:'',armor:'',hp:100,fx:[],wait:0,uses:0,shown:false,missed:0,last:null,streak:0,pick:null,edge:kind.bonus,force:1};
}
// En «La canción de los héroes» el nivel mueve los dados y el equipo mueve el daño, sin llegar a decidirlo solo.
function weighSides([a,b]){
  for(const [me,foe] of [[a,b],[b,a]]){
    if(me.npc || foe.npc)continue;
    const level=(20+me.level)/(20+foe.level), steel=(100+gearPercent(me.weapon)+(me.keen||0))/(100+gearPercent(foe.armor)), base=(100+gearPercent(foe.weapon)+(foe.keen||0))/(100+gearPercent(me.armor));
    me.edge=between(Math.round((me.level-foe.level)/6),-5,5);
    me.force=between(Math.sqrt(level)*Math.sqrt(steel/base),.7,1.45);
  }
}
function newDuel({mode,sides,place=duelPlaces[0]}){
  weighSides(sides);
  return {mode,sides,place,turn:0,log:[],over:null};
}
const adultDuel=d=>d.sides.every(s=>s.npc || canCourt(s.hero));
// Por qué no se puede usar un botón ahora. Vacío si se puede.
function duelBlock(d,index,move){
  const me=d.sides[index];
  if(typeof move!=='string' || !Object.hasOwn(duelMoves,move))return 'Elige una acción.';
  if(move==='seduccion' && (!me.hero && !me.npc || !adultDuel(d)))return 'No está disponible en este duelo.';
  if(move==='especial'){
    if(me.wait>0)return me.wait===1?'Vuelve en 1 turno.':'Vuelve en '+me.wait+' turnos.';
    const skill=duelSkills[me.hero]||duelSkills.npc;
    if(skill.when && !skill.when(me))return 'Todavía no: '+skill.con.split(',')[0].toLowerCase()+'.';
  }
  return '';
}
const guardStyles={defender:{type:'guardia',style:'bloqueo',bonus:6},esquivar:{type:'guardia',style:'esquiva',bonus:6},aguantar:{type:'guardia',style:'aguante',bonus:0},contra:{type:'guardia',style:'contra',bonus:3,riposte:1.35,takes:1.1}};
const trickKinds={distraccion:[['rival','torpe',5,2],['yo','impulso',3,1]],provocacion:[['rival','provocado',35,2],['yo','impulso',2,1]],seduccion:[['rival','duda',45,2],['yo','impulso',2,1]]};
const plainAct=move=>move==='atacar'?{type:'golpe',bonus:0,mult:1}:guardStyles[move]?{...guardStyles[move]}:{type:'truco',bonus:0,fx:trickKinds[move]};
function duelActs(d){
  const [a,b]=d.sides, first=side=>side.pick==='especial'?{type:'golpe'}:plainAct(side.pick);
  // Las habilidades que miran al rival ven lo que él eligió, no su habilidad.
  const act=(me,foe)=>me.pick!=='especial'?styledAct(me,plainAct(me.pick)):{special:true,...(duelSkills[me.hero]||duelSkills.npc).act(me,foe,foe.pick==='especial'?{type:peek(foe,me,d),style:''}:first(foe),d)};
  return [act(a,b),act(b,a)];
}
// Tipo de la habilidad del rival, para no llamarse una a otra sin fin.
function peek(side,other,d){return (duelSkills[side.hero]||duelSkills.npc).act(side,other,{type:'golpe',style:''},d).type;}
function sideMod(me,act){
  const skill=duelSkills[me.hero]||duelSkills.npc;
  return me.pick==='especial'?attrMod(me.attrs,skill.attrs,skill.best):attrMod(me.attrs,duelMoves[me.pick].attrs,duelMoves[me.pick].best);
}
function duelTurn(d,roll){
  const die=()=>1+Math.min(19,Math.floor(roll()*20)), sides=d.sides, acts=duelActs(d), beats=[];
  const res=sides.map((me,i)=>{
    const act=acts[i], repeat=me.last===me.pick && me.pick!=='especial'?Math.min(6,2*me.streak):0;
    let mod=sideMod(me,act)+me.edge+(act.bonus||0)-fxSum(me,'torpe')+fxSum(me,'advertido')-repeat;
    if(act.type!=='guardia')mod+=fxSum(me,'impulso');
    else mod-=fxSum(me,'salvaje')+(hasFx(me,'provocado')?5:0);
    if(act.style==='esquiva')mod-=fxSum(me,'lento')+(hasFx(me,'raiz')?8:0);
    if(act.style==='contra')mod-=Math.ceil(fxSum(me,'lento')/2);
    const n=die();
    return {die:n,mod,total:n+mod,hurt:0,heal:0,gains:[],how:''};
  });
  const gain=(i,list=[])=>{for(const [who,id,n,t] of list)res[who==='yo'?i:1-i].gains.push({id,n,t});};
  // Se salva por ágil o por duro, lo que mejor tenga.
  const guardOf=side=>9+Math.max(duelMod(side.attrs.destreza),duelMod(side.attrs.constitucion))-(hasFx(side,'provocado')?3:0)-(hasFx(side,'expuesto')?2:0);
  // Cuánto quita un golpe que entra.
  const blow=(i,mult,margin,crit)=>{
    const me=sides[i], foe=sides[1-i];
    let hurt=(26+Math.min(12,Math.max(0,margin))*.85)*mult*me.force*(me.par||1)*(crit?1.5:1)*fooled[i];
    // A partir del turno 12 el cansancio abre las guardias y el duelo se decide.
    hurt*=1+.05*Math.max(0,d.turn-11);
    hurt*=1+fxSum(me,'furia')/100;
    if(hasFx(me,'duda'))hurt*=.55;
    hurt*=1-Math.min(60,fxSum(me,'desarmado'))/100;
    if(hasFx(me,'raiz'))hurt*=.85;
    hurt*=1+Math.min(70,fxSum(foe,'expuesto'))/100;
    if(hasFx(foe,'provocado'))hurt*=1.35;
    if(hasFx(foe,'salvaje'))hurt*=1.12;
    hurt*=1-Math.min(60,fxSum(foe,'guardia')+fxSum(foe,'raiz'))/100;
    return Math.max(1,hurt);
  };
  const land=(i,hurt,how,extra={})=>{res[1-i].hurt+=hurt;beats.push({who:i,how,hurt:Math.round(hurt),...extra});};
  const swing=(i,act,r,again=false)=>{
    const j=1-i, his=acts[j], other=res[j], crit=r.die===20, flop=r.die===1, style=his.type==='guardia' && !(act.pierce||[]).includes(his.style)?his.style:'';
    const miss=how=>{
      if(act.again && !again){
        const n=die(), next={...r,die:n,total:n+r.mod+act.again};
        beats.push({who:i,how:'corrige'});r.die2=n;
        return swing(i,{...act,again:0},next,true);
      }
      beats.push({who:i,how});r.how='falla';gain(i,act.miss);
      if(flop)gain(i,[['yo','expuesto',20,1]]);
    };
    const soak=his.soak||1;
    if(flop)return miss('pifia');
    if(!style){
      const wall=guardOf(sides[j]), pierced=his.type==='guardia' && !crit;
      if(!crit && r.total<wall)return miss('falla');
      land(i,blow(i,act.mult*soak,r.total-wall,crit),crit?'perfecto':'acierta',pierced?{pierced:his.style}:{});r.how='acierta';gain(i,act.hit);
      return;
    }
    const diff=r.total-other.total, saved=other.die===20;
    if(style==='aguante'){
      const share=saved?.1:other.die===1?1:other.total>=16?.15:other.total>=10?.32:.5;
      land(i,blow(i,act.mult*share*(his.hold||1),6,crit),'aguantado');r.how='acierta';other.how='aguanta';
      gain(i,act.hit);
      if(!his.riposte)gain(j,[['yo','impulso',4,1],['yo','furia',45,1]]);
      return;
    }
    const through=!saved && (crit || other.die===1 || diff>0);
    if(style==='bloqueo'){
      if(through){land(i,blow(i,act.mult*.6*(his.hold||1),diff,crit),'rompe');r.how='acierta';other.how='cede';gain(i,act.hit);}
      else{miss('bloqueado');other.how='bloquea';gain(j,[['yo','impulso',3,1]]);if(!his.special)gain(j,[['rival','torpe',2,1]]);gain(j,his.win);}
      return;
    }
    if(style==='esquiva'){
      if(through){land(i,blow(i,act.mult,diff,crit),crit?'perfecto':'alcanza');r.how='acierta';other.how='cede';gain(i,act.hit);}
      else{miss('esquivado');other.how='esquiva';gain(j,[['yo','impulso',4,1],['yo','furia',20,1]]);gain(j,his.win);}
      return;
    }
    // Contraataque: o lo lee, o lo paga.
    if(through){land(i,blow(i,act.mult*(his.takes||1),diff,crit),'sorprende');r.how='acierta';other.how='cede';gain(i,act.hit);}
    else{miss('leido');other.how='contraataca';land(j,blow(j,his.riposte,-diff,saved),'devuelve');gain(j,his.win);}
  };
  // Los trucos van primero: si salen, el golpe del rival de este mismo turno también pierde fuerza.
  const fooled=[1,1];
  for(const i of [0,1]){
    const act=acts[i], r=res[i], foe=sides[1-i];
    if(act.type!=='truco')continue;
    const will=9+duelMod(foe.attrs.sabiduria)+fxSum(foe,'advertido')+(sides[i].tricks?.[sides[i].pick]||0), done=r.die===20 || (r.die!==1 && r.total>=will);
    r.how=done?'convence':'falla';
    beats.push({who:i,how:done?'convence':'no cuela'});
    if(done){
      fooled[1-i]=.45;
      gain(i,(act.fx||[]).map(([w,id,n,t])=>[w,id,n,r.die===20?t+1:t]));
    }else{gain(i,act.fail);if(r.die===1)gain(i,[['yo','expuesto',20,1]]);}
  }
  for(const i of [0,1]){
    const act=acts[i], r=res[i];
    if(act.heal)r.heal+=act.heal;
    if(act.cost)r.hurt+=act.cost;
    if(act.type==='golpe')swing(i,act,r);
  }
  for(const i of [0,1]){
    const act=acts[i], r=res[i], his=acts[1-i], foe=sides[1-i];
    if(act.type==='truco' && act.shot && r.how==='convence')land(i,blow(i,act.shot,2,false),'aprovecha');
    if(act.type==='guardia'){
      const hit=his.type==='golpe';
      if(hit && act.riposte && act.sure && r.die!==1)land(i,blow(i,act.riposte,3,r.die===20),'responde');
      if(!hit){
        r.how=act.idle==='carga'?'prepara':'espera';beats.push({who:i,how:r.how});
        if(act.idle==='carga')gain(i,act.win);
        if(!act.special && act.style!=='contra'){r.heal+=8;gain(i,[['yo','impulso',2,1]]);}
        if(act.idle==='espera')r.keep=true;
      }
      if(act.shot && r.how!=='cede' && r.die!==1){
        const wall=guardOf(foe);
        if(r.total>=wall || r.die===20)land(i,blow(i,act.shot,r.total-wall,r.die===20),'dispara');
      }
    }
    if(act.type==='calma'){r.how='se repone';beats.push({who:i,how:act.heal?'repone':'planta'});}
    gain(i,act.gain);gain(i,act.after);
  }
  // Lo que duraba un turno se acaba; lo nuevo empieza en el siguiente.
  const before=sides.map(s=>s.hp), raw=[0,0];
  sides.forEach((me,i)=>{
    const act=acts[i], r=res[i], poison=fxSum(me,'veneno');
    if(poison && !act.clean){r.poison=poison;beats.push({who:1-i,how:'veneno',hurt:poison});}
    // Nadie cae de un solo golpe estando entero.
    r.hurt=Math.min(duelRules.top,r.hurt);
    raw[i]=me.hp+r.heal-r.hurt-(act.clean?0:poison);
    me.hp=Math.max(0,Math.min(100,Math.round(raw[i])));
    if(raw[i]>0 && me.hp<1)me.hp=1;
    const rooted=hasFx(me,'raiz') || r.gains.some(g=>g.id==='raiz'), bad=['torpe','expuesto','lento','provocado','duda'];
    me.fx=(act.clean?me.fx.filter(f=>!bad.includes(f.id) && f.id!=='veneno'):me.fx).map(f=>({...f,t:f.t-1})).filter(f=>f.t>0);
    for(const g of r.gains){
      if(rooted && bad.includes(g.id))continue;
      const same=me.fx.find(f=>f.id===g.id);
      if(same){same.t=Math.max(same.t,g.t);same.n=Math.max(same.n,g.n);}else me.fx.push({...g});
    }
    me.streak=me.last===me.pick?me.streak+1:1;me.last=me.pick;
    if(me.style==='normal' && me.pick==='atacar')me.grit=res[i].how==='falla';
    if(me.pick==='especial'){me.shown=true;if(!r.keep){me.uses++;me.wait=duelRules.special-1;}}
    else if(me.wait>0)me.wait--;
    // Un truco que ya se vio cuesta más cada vez.
    if(acts[i].type==='truco' && me.pick!=='especial')me.tricks={...me.tricks,[me.pick]:(me.tricks?.[me.pick]||0)+1};
  });
  d.turn++;
  const entry={n:d.turn,sides:sides.map((me,i)=>({move:me.pick,die:res[i].die,die2:res[i].die2,mod:res[i].mod,total:res[i].total,how:res[i].how,lost:Math.max(0,before[i]-me.hp),won:Math.max(0,me.hp-before[i]),hp:me.hp,...(acts[i].copied?{copied:true}:{})})),beats,text:null,author:''};
  d.log.push(entry);
  for(const me of sides){me.pick=null;}
  const [a,b]=sides;
  if(a.hp<=0 || b.hp<=0)d.over={winner:a.hp<=0 && b.hp<=0?(raw[0]===raw[1]?null:raw[0]>raw[1]?0:1):a.hp>0?0:1,why:'vida'};
  else if(d.turn>=duelRules.turns)d.over={winner:a.hp===b.hp?null:a.hp>b.hp?0:1,why:'turnos'};
  return entry;
}
// Cuánto vale cada estado, en puntos de vida, para quien lo lleva.
const fxWorth={impulso:1.2,furia:.15,guardia:.13,raiz:.12,advertido:.8,torpe:-1.3,expuesto:-.16,provocado:-.22,duda:-.15,veneno:-1,lento:-.5,salvaje:-.6,desarmado:-.15};
const sideWorth=s=>s.hp+s.fx.reduce((n,f)=>n+fxWorth[f.id]*f.n*f.t,0);
// El rival de práctica prueba mentalmente varias salidas y, según su nivel, acierta más o menos.
function npcPick(d,index,roll){
  const me=d.sides[index], foe=d.sides[1-index], wit=me.npc?duelNpcs[me.npc-1].wit:.75, mine=Object.keys(duelMoves).filter(m=>!duelBlock(d,index,m)), any=list=>list[Math.min(list.length-1,Math.floor(roll()*list.length))];
  if(roll()>=wit)return roll()<.45?'atacar':any(mine);
  const his=Object.keys(duelMoves).filter(m=>!duelBlock(d,1-index,m)), habit=d.log.map(t=>t.sides[1-index].move).filter(m=>his.includes(m)).slice(-6);
  let best=mine[0], top=-Infinity;
  for(const move of mine){
    let sum=0;
    for(let k=0;k<(me.npc?14:8);k++){
      const copy=structuredClone({...d,log:[]});
      copy.sides[index].pick=move;
      copy.sides[1-index].pick=habit.length && roll()<.55?any(habit):roll()<.35?'atacar':any(his);
      duelTurn(copy,roll);
      sum+=sideWorth(copy.sides[index])-sideWorth(copy.sides[1-index])+(copy.over?.winner===index?30:copy.over?.winner===1-index?-30:0);
    }
    if(sum>top){top=sum;best=move;}
  }
  return best;
}
// ----- Lo que pasó, en palabras. Sirve a la IA como hechos y a la página si la IA no está.
const duelHarm=n=>n<=0?'apenas un roce':n<8?'un roce':n<18?'una herida leve':n<30?'una herida':n<44?'una herida seria':'un golpe tremendo';
const duelHealth=hp=>hp>=88?'casi sin daño':hp>=62?'con algunos golpes encima':hp>=38?'con heridas y cansancio':hp>=16?'muy mal':hp>0?'a punto de caer':'fuera de combate, ya no puede seguir';
const duelWords={
  acierta:['{A} atacó y acertó: {h} para {B}.','{A} encontró el hueco y le dejó a {B} {h}.','El acero de {A} llegó a su sitio: {h} para {B}.'],
  perfecto:['{A} clavó un golpe perfecto: {h} para {B}.','A {A} le salió el golpe que todos sueñan: {h} para {B}.'],
  falla:['{A} atacó y falló.','El golpe de {A} solo cortó el aire.','{A} lanzó el golpe y {B} ya no estaba allí.'],
  pifia:['{A} atacó muy mal y perdió el equilibrio.','A {A} le falló el pie en el peor momento y quedó al descubierto.'],
  bloqueado:['{A} atacó, pero {B} lo bloqueó.','{B} puso la guardia a tiempo y el golpe de {A} murió ahí.'],
  esquivado:['{A} atacó, pero {B} lo esquivó.','{B} se apartó por un dedo y el golpe de {A} pasó de largo.'],
  leido:['{A} atacó, pero {B} le leyó el golpe.','{B} vio venir el golpe de {A} antes de que saliera.'],
  rompe:['{A} le rompió la guardia a {B}: {h}.','{B} se cubrió, pero la fuerza de {A} pudo más: {h}.'],
  alcanza:['{B} quiso esquivar, pero {A} lo alcanzó igual: {h}.','{B} se movió tarde y {A} le dejó {h}.'],
  sorprende:['{B} quiso contraatacar, llegó tarde y recibió {h}.','{A} fue más rápido que el contraataque de {B}: {h}.'],
  devuelve:['{A} devolvió el golpe: {h} para {B}.','{A} respondió en el mismo movimiento y le dejó a {B} {h}.'],
  responde:['{A} respondió al momento: {h} para {B}.','Todavía con el golpe encima, {A} le cobró a {B} {h}.'],
  aguantado:['{B} aguantó a pie firme el golpe de {A}: {h}.','{B} recibió el golpe de {A} sin dar un paso atrás: {h}.'],
  distraccion:['{A} distrajo a {B}, que perdió el ritmo.','Un gesto de {A} bastó para que {B} mirara donde no debía.'],
  provocacion:['{A} provocó a {B}, que perdió la calma.','Las palabras de {A} hicieron daño, y {B} empezó a pelear con rabia.'],
  seduccion:['{A} logró que {B} dudara y bajara la guardia.','{A} sonrió, y {B} tardó un instante de más en volver a la pelea.'],
  especial:['{A} usó su habilidad «{s}» y funcionó.'],
  'no cuela':['{A} lo intentó con {m}, pero {B} no cayó.','{B} no hizo caso a {m} de {A}.'],
  aprovecha:['{A} aprovechó el momento: {h} para {B}.'],
  dispara:['{A} hirió a {B} sin dejar de moverse: {h}.'],
  espera:['{A} esperó un golpe que no llegó.','{A} se quedó en guardia, pero nadie fue a buscar la pelea.'],
  prepara:['{A} se cubrió y preparó el siguiente golpe.'],
  repone:['{A} respiró hondo, se repuso y recuperó la calma.'],
  planta:['{A} se plantó en el sitio. No hay quien lo mueva de ahí.'],
  corrige:['{A} falló el primer intento y corrigió al momento.'],
  veneno:['El veneno siguió debilitando a {B}.']
};
const tryWords={distraccion:'la distracción',provocacion:'la provocación',seduccion:'la seducción',especial:'su habilidad'};
// En la pelea basta el nombre de pila.
const callName=side=>side.npc?(side.name.startsWith('Leyenda')?'la ':'el ')+side.name.toLowerCase():side.name.split(' ')[0];
const wholeName=side=>side.npc?callName(side):side.name;
const upper=text=>text.replace(/^(—?)(\p{L})/u,(all,dash,c)=>dash+c.toUpperCase());
function duelSentence(d,entry,beat,variant=0){
  const me=d.sides[beat.who], foe=d.sides[1-beat.who], move=entry.sides[beat.who].move, key=beat.how==='convence'?move:beat.how, list=duelWords[key]||duelWords.especial;
  return upper(list[variant%list.length].replaceAll('{A}',callName(me)).replaceAll('{B}',callName(foe)).replaceAll('{h}',duelHarm(beat.hurt||0)).replaceAll('{s}',skillName(me)).replaceAll('{m}',tryWords[move]||'eso').replaceAll(' a el ',' al ').replaceAll(' de el ',' del '));
}
// Hechos de un turno para la IA, sin cifras.
function duelFacts(d,entry){
  const lines=[], [a,b]=d.sides, chose=i=>{const s=d.sides[i], t=entry.sides[i], move=t.move;return upper(wholeName(s))+' eligió '+(move==='especial'?'su movimiento propio «'+skillName(s)+'»':duelMoves[move].name.toLowerCase())+(t.die===20?' y le salió perfecto':t.die===1?' y le salió fatal':'')+'.';};
  lines.push(chose(0),chose(1),'LO QUE PASÓ, EN ESTE ORDEN:',...entry.beats.map(beat=>'- '+duelSentence(d,entry,beat)));
  for(const s of d.sides){const bad=s.fx.filter(f=>['torpe','expuesto','provocado','duda','veneno','lento','desarmado'].includes(f.id)).map(f=>duelStates[f.id].toLowerCase());if(bad.length)lines.push(upper(wholeName(s))+' queda así: '+bad.join(', ')+'.');}
  lines.push('CÓMO ESTÁN AHORA: '+d.sides.map((s,i)=>upper(wholeName(s))+', '+duelHealth(entry.sides[i].hp)).join('. ')+'.');
  if(d.over && entry===d.log.at(-1))lines.push('EL DUELO TERMINA AQUÍ: '+duelEnd(d));
  return lines.join('\n');
}
const duelEnd=d=>{
  const {winner,why}=d.over, won=winner===null?null:d.sides[winner], lost=winner===null?null:d.sides[1-winner];
  if(why==='traicion')return d.over.text?d.over.text.replace(/\.$/,'')+'.':'los soldados entraron y se acabó el duelo.';
  if(!won)return 'empate, ninguno pudo con el otro.';
  return wholeName(won)+' gana'+({vida:': '+wholeName(lost)+' ya no puede seguir.',rinde:': '+wholeName(lost)+' se rinde.',ausente:': '+wholeName(lost)+' abandona el duelo.',turnos:' por aguantar mejor.'}[why]||'.');
};
// Texto de reserva: el mismo turno contado por la página.
function duelText(d,entry){
  if(!entry.n)return wholeName(d.sides[0])+' y '+wholeName(d.sides[1])+' se miden en '+d.place+'. Nadie dice nada. Los dos saben a qué vinieron.';
  const text=entry.beats.map((beat,i)=>duelSentence(d,entry,beat,entry.n+i+beat.who)).join(' ');
  return text+(d.over && entry===d.log.at(-1)?' '+duelEnd(d).replace(/^./,c=>c.toUpperCase()):'');
}
function duelSummary(d){
  const hits=d.log.flatMap(e=>e.beats.filter(b=>b.hurt).map(b=>({...b,n:e.n,e}))), top=hits.sort((a,b)=>b.hurt-a.hurt)[0], turns=d.log.length;
  return [wholeName(d.sides[0])+' y '+wholeName(d.sides[1])+' se midieron en '+d.place+'.',top?'El golpe más fuerte: '+duelSentence(d,top.e,top):'','El duelo duró '+turns+(turns===1?' turno: ':' turnos: ')+duelEnd(d)].filter(Boolean).join(' ');
}
// ===== Caminos del mapa =====
// Tierra (t), mar (m) y marco (x) en casillas de 8 puntos del atlas, por tramos.
const terrain=(()=>{
  const out=new Uint8Array(192*128);
  let at=0;
  for(const [,kind,count] of 'x398t34x88t13m5x52t33m1x88t7m11x52m4t28m2x88t6m12x52m4t28m2x88t5m13x52m5t28m1x88t4m14x40t9m10t25m8t2x80t5m13x40t8m13t22m9t3x79t3m15x40t5m9t1m4t23m11t2x79t2m14t2x40t4m10t27m13t1x79t1m15t2x40t4m11t26m14x79m17t1x40t4m11t25m15x79m17t1x40t3m11t25m16x79m17t1x40t3m13t23m16x79m18x40t2m18t19m16x79m18x40t2m18t20m15x79m18x40t2m16t23m15t2m11t6m9t6x9t5m10t5m11t2m18t1m1x40t1m17t22m30t4m12t4x9t4m12t3m34x40t1m17t23m3t1m26t2m14t1m1t1x9m53x40t1m16t28m2t2m1t1m21t1m17x9m53x40m17t27m4t4m38x9m53x40m19t10m1t15m3t4m38x9m53x40t1m20t6m3t16m1t4m39x8m32t1m21x40m23t4m2t17m2t3m78t4m19x40m24t2m4t16m81t6m19x40t1m31t14m77t10m19x40t1m31t14m3t3m70t10m20x40t1m29t22m69t10m21x40t1m29t22m69t9m22x40t2m18t3m6t23m69t5m2t1m23x40t2m18t4m1t27m69t3m12t2m14x40t2m19t30m71t1m13t2m14x40t1m20t28m1t1m84t3m14x40m20t29m86t2m15x40t1m20t26m105x40t1m20t27m78t2m24x40t1m16t30m79t2m24x40t1m16t31m78t2m2t2m20x40t2m14t32m77t8m3t1m15x40t2m14t33m11t2m61t10m3t3m13x40t2m14t33m11t6m24t4m22t1m5t19m11x40t2m14t34m9t7m3t2m19t5m21t2m1t22m5t2m4x40t2m16t28m14t6m3t1m2t3m14t6m6t2m12t28m3t2m4x40t2m16t27m15t7m2t7m2t1m8t8m5t4m10t30m2t2m4x40t1m18t18m1t7m15t7m2t7m1t3m6t9m4t5m3t2m3t32m1t2m5x40m20t17m1t6m16t7m1t12m4t12m2t6m3t2m3t35m5x40m16t1m5t15m2t1m20t19m3t23m2t40m5x40m15t21m23t20m2t24m2t40m5x40m15t20m24t90m3x40m15t20m7t2m15t91m2x40m15t6m3t11m5t5m14t93x40m25t20m13t94x40m27t17m2t2m10t94x40m27t23m8t94x40m18t1m7t22m10t94x40m18t2m2t1m5t19m2t1m9t93x40m28t22m11t91x40m22t2m3t20m12t93x40m22t15m1t1m1t3m2t1m3t1m10t92x40m22t16m3t1m6t2m12t90x40m22t17m7t4m12t90x40m21t28m12t91x40m21t28m11t92x40m20t28m12t92x40m18t30m14t90x40m18t29m18t87x40m17t32m16t87x40m16t33m16t87x40m19t29m10t94x40m18t30m10t94x40t1m17t31m9t46m4t44x40t1m16t32m10t43m5t45x40t1m16t32m9t41m7t46x40t1m16t30m1t2m8t1m3t36m7t47x40t1m15t31m1t2m14t33m9t46x40t1m16t30m2t1m17t3m1t12m1t9m2t1m11t45x40t1m17t28m15t1m11t8m2t9m3t1m11t45x40t1m18t31m10t2m12t4m5t9m14t46x40m18t32m35t7m9t4m1t46x40t1m19t30m35t7m6t1m2t51x40t1m17t31m35t11m4t1m2t50x40t1m16t32m34t13m3t1m2t1m2t21m2t6m1t17x40m17t20m6t4m36t12m7t1m2t15m1t4m3t2m4t5m1t12x40m15t21m7t1m5t2m31t1m1t11m7t1m2t13m3t2m11t3m3t12x40m15t20m13t2m35t9m5t1m2t1m2t13m14t6m5t9x40m15t24m8t2m32t1m8t4m8t1m3t10m15t7m6t8x40m15t27m2t5m32t1m1t1m7t3m12t10m13t10m6t7x40m18t31m34t2m2t1m5t2m12t8m14t9m8t6x40m18t30m34t3m1t1m1t2m3t2m16t4m14t9m10t4x40m19t28m35t3m1t5m1t2m17t4m15t8m10t4x40m14t2m3t3m2t21m37t2m2t4m2t2m14t1m22t7m14x40m15t2m7t20m36t1m1t2m2t5m1t2m13t3m21t7m14x40m15t1m8t13m2t3m39t1m1t1m2t4m2t2m14t1m22t8m13x40m26t1m54t1m3t5m1t2m39t8m12x40m85t6m37t1m3t8m12x40m42t2m42t4m35t2m5t8m12x40m41t6m78t2m6t7m12x40m42t5m78t2m7t6m12x40m45t2m78t2m7t5m13x40m46t2m70t6m11t4m6t1m6x40m47t2m69t6m13t1m6t1m4t1m2x40m46t4m68t5m22t1m2t2m2x40m9x17m20t2m1t2m35t2m4t1m24t5m24t3m3x40m9x17m22t3m36t1m2t1m5t5m12t2m1t6m2t3m25x40m9x17m18t6m37t1m7t7m10t10m2t3m10t2m13x40m9x17m19t2m4t1m21t2m16t1m3t8m3t16m1t4m10t1m14x40m9x17m23t3m20t1m14t2m2t2m2t26m2t4m25x40m9x17m21t6m34t2m5t26m4t1m27x40m9x17m19t9m31t5m4t25m33x40m9x17m14t1m3t7m1t3m30t34m33x40t1m8x17m14t1m3t4m6t3m29t33m33x40t1m8x17m17t4m40t34m31x40t1m8x17m17t3m41t34m31x40t2m7x17m17t3m42t34m3t1m26x40t3m6x17m18t1m44t38m24t1x47m2x17m63t39m23t1x47m2x17m63t39m23t1x47m2x17m60t1m1t43m20t1x47m2x17m60t45m21x47m2x17m59t46m21x47m46t2m25t2m2t48m20x47m45t5m21t55m4t1m2t2m5t1m4x47m44t7m5t4m10t57m2t2m2t5m2t3m2x47t5m41t6m2t8m2t2m3t62m2t4m4t3m1x47t8m37t100x422'.matchAll(/([tmx])(\d+)/g)){out.fill('tmx'.indexOf(kind),at,at+Number(count));at+=Number(count);}
  // Isla del Oso y Piedraverde.
  for(const cell of [5208,5209,5210,5400,5401,5402,15414,15415,15606,15607,15798,15799])out[cell]=0;
  return out;
})();
const gridW=192, gridH=128, cellOf=p=>between(Math.floor(p.y/8),0,gridH-1)*gridW+between(Math.floor(p.x/8),0,gridW-1);
// Un barco busca el mar y se separa de la costa; a caballo se busca tierra y solo se embarca si hace falta.
const roadCosts={};
function costsFor(mode){
  return roadCosts[mode]??=Float32Array.from(terrain,(kind,i)=>{
    if(kind===2)return 60;
    if(mode!=='barco')return kind===1?(mode==='tierra'?20:2.6):1;
    if(kind===0)return 4.5;
    const x=i%gridW, coast=[-1,1,-gridW,gridW].some(step=>terrain[i+step]===0 && Math.abs((i+step)%gridW-x)<=1);
    return coast?1.7:1;
  });
}
function findRoad(a,b,mode){
  const cost=costsFor(mode), start=cellOf(a), goal=cellOf(b), best=new Float32Array(gridW*gridH).fill(Infinity), came=new Int32Array(gridW*gridH).fill(-1);
  const guess=i=>{const dx=Math.abs(i%gridW-goal%gridW), dy=Math.abs((i/gridW|0)-(goal/gridW|0));return Math.max(dx,dy)+.414*Math.min(dx,dy);};
  const heap=[[guess(start),start]];
  const push=item=>{let i=heap.push(item)-1;while(i){const up=(i-1)>>1;if(heap[up][0]<=heap[i][0])break;[heap[up],heap[i]]=[heap[i],heap[up]];i=up;}};
  const pop=()=>{const top=heap[0], last=heap.pop();if(heap.length){heap[0]=last;let i=0;for(;;){let k=2*i+1;if(k>=heap.length)break;if(k+1<heap.length && heap[k+1][0]<heap[k][0])k++;if(heap[i][0]<=heap[k][0])break;[heap[k],heap[i]]=[heap[i],heap[k]];i=k;}}return top;};
  const shut=new Uint8Array(gridW*gridH);
  best[start]=0;
  while(heap.length){
    const [,i]=pop();
    if(i===goal)break;
    if(shut[i])continue;
    shut[i]=1;
    const x=i%gridW, y=i/gridW|0;
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
      if((!dx && !dy) || x+dx<0 || y+dy<0 || x+dx>=gridW || y+dy>=gridH)continue;
      const j=i+dy*gridW+dx, sum=best[i]+(cost[i]+cost[j])/2*(dx && dy?1.414:1);
      if(sum<best[j]){best[j]=sum;came[j]=i;push([sum+guess(j),j]);}
    }
  }
  const cells=[];
  for(let i=goal;i>=0;i=came[i])cells.push({x:i%gridW*8+4,y:(i/gridW|0)*8+4});
  const path=cells.reverse();
  path[0]={x:a.x,y:a.y};path[path.length-1]={x:b.x,y:b.y};
  return path;
}
// Curva suave entre dos puntos. «lane» separa a quienes van por el mismo camino.
const roadPaths=new Map();
function roadPath(a,b,mode,lane=0){
  const key=[a.x,a.y,b.x,b.y,mode,lane].join();
  if(roadPaths.has(key))return roadPaths.get(key);
  // La vuelta usa el mismo camino que la ida.
  const flip=a.x>b.x || (a.x===b.x && a.y>b.y), p=flip?b:a, q=flip?a:b, gap=Math.hypot(q.x-p.x,q.y-p.y);
  let points;
  if(mode==='volar' || gap<18){
    const bend=mode==='volar'?-.1:0;
    points=Array.from({length:25},(_,i)=>{const t=i/24, lift=4*t*(1-t)*gap*bend;return {x:p.x+(q.x-p.x)*t-(q.y-p.y)/gap*lift*-1,y:p.y+(q.y-p.y)*t+Math.abs(q.x-p.x)/gap*lift};});
  }else{
    points=findRoad(p,q,mode);
    for(let round=0;round<3;round++)points=points.map((point,i)=>{
      const reach=Math.min(3,i,points.length-1-i);
      let x=0,y=0;
      for(let k=-reach;k<=reach;k++){x+=points[i+k].x;y+=points[i+k].y;}
      return {x:x/(2*reach+1),y:y/(2*reach+1)};
    });
  }
  if(lane)points=points.map((point,i)=>{
    const before=points[Math.max(0,i-2)], after=points[Math.min(points.length-1,i+2)], size=Math.hypot(after.x-before.x,after.y-before.y)||1, off=lane*7*Math.sin(Math.PI*i/(points.length-1))**.5;
    return {x:point.x-(after.y-before.y)/size*off,y:point.y+(after.x-before.x)/size*off};
  });
  if(flip)points=points.reverse();
  const marks=[0];
  for(let i=1;i<points.length;i++)marks.push(marks[i-1]+Math.hypot(points[i].x-points[i-1].x,points[i].y-points[i-1].y));
  const road={points,marks,length:marks.at(-1)||1,d:'M'+points.map(({x,y})=>x.toFixed(1)+' '+y.toFixed(1)).join('L')};
  if(roadPaths.size>300)roadPaths.clear();
  roadPaths.set(key,road);
  return road;
}
function alongRoad(road,share){
  const goal=road.length*between(share,0,1);
  let i=1;
  while(i<road.marks.length-1 && road.marks[i]<goal)i++;
  const a=road.points[i-1], b=road.points[i], t=(goal-road.marks[i-1])/((road.marks[i]-road.marks[i-1])||1);
  return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,left:b.x<a.x-.05};
}
// Un camino con paradas: tramo a tramo, siempre por el mejor terreno. A caballo rodea las bahías, salvo que el rodeo sea enorme.
function stepPath(a,b,mode){
  const road=roadPath(a,b,mode);
  if(mode!=='caballo')return road;
  const dry=roadPath(a,b,'tierra');
  return dry.length>2.5*road.length?road:dry;
}
const viaPaths=new Map();
function roadVia(points,mode,lane=0){
  if(points.length<3)return roadPath(points[0],points[1],mode,lane);
  const key=[points.map(p=>p.x+' '+p.y).join(),mode].join();
  let road=viaPaths.get(key);
  if(road)return road;
  const parts=points.slice(1).map((p,i)=>stepPath(points[i],p,mode).points), all=parts.flatMap((part,i)=>i?part.slice(1):part), marks=[0];
  for(let i=1;i<all.length;i++)marks.push(marks[i-1]+Math.hypot(all[i].x-all[i-1].x,all[i].y-all[i-1].y));
  road={points:all,marks,length:marks.at(-1)||1,d:'M'+all.map(({x,y})=>x.toFixed(1)+' '+y.toFixed(1)).join('L')};
  if(viaPaths.size>200)viaPaths.clear();
  viaPaths.set(key,road);
  return road;
}
const legRoad=(leg,a,b,mode,lane=0)=>roadVia([a,...(leg.via||[]),b],mode,lane);
// ===== Planificación =====
// Caminos guardados desde el castillo propio: hasta 3 por reino de destino.
const routeRules={realm:3,stops:8,...settings.routes};
const pathMode=mode=>['barco','volar'].includes(mode)?mode:'caballo';
const routesOf=game=>Array.isArray(game?.routes)?game.routes:[];
// El mismo camino sirve para volver.
function routeFor(game,id,from,to){
  const route=routesOf(game).find(r=>r.id===id);
  if(route?.from===from && route.to===to)return route;
  return route?.from===to && route.to===from?{...route,via:[...route.via].reverse()}:null;
}
// Cuántas veces es más largo que el camino normal. Nunca es más corto.
const routeStretch=(from,to,mode,via)=>(floodOn(from,to,pathMode(mode),via)?eventRules.detour:1)*pathStretch(from,to,mode,via);
const pathStretch=(from,to,mode,via)=>via?.length?Math.max(1,roadVia([spotById(from),...via,spotById(to)],pathMode(mode)).length/roadPath(spotById(from),spotById(to),pathMode(mode)).length):1;
const stretched=(hours,times)=>times>1?Math.ceil(12*hours*times-1e-6)/12:hours;
const stopFits=(p,mode)=>{const kind=terrain[cellOf(p)];return p.x>12 && p.x<1236 && p.y>10 && p.y<1012 && (mode==='volar'?kind!==2:mode==='barco'?kind===1:kind===0);};
// Dirección de un tramo, en palabras.
const compass=['este','sureste','sur','suroeste','oeste','noroeste','norte','noreste'];
const headingOf=(a,b)=>compass[(Math.round(Math.atan2(b.y-a.y,b.x-a.x)/(Math.PI/4))+8)%8];
// De qué reino es la tierra que hay debajo. En el mar y en las tierras de nadie, de ninguno.
function realmAt(p){
  if(terrain[cellOf(p)]!==0)return null;
  let near=70, realm=null;
  for(const spot of [...castles,...waypoints]){const far=Math.hypot(spot.x-p.x,spot.y-p.y);if(far<near){near=far;realm=spot.realm;}}
  return realm;
}
// Reinos que cruza un vuelo, con el momento en que entra y hacia dónde va en cada uno.
const skyMemo=new Map();
function skiesOf(points){
  const key=points.map(p=>p.x+' '+p.y).join();
  if(skyMemo.has(key))return skyMemo.get(key);
  const road=roadVia(points,'volar'), n=Math.max(4,Math.ceil(road.length/6)), out=[];
  for(let i=0;i<=n;i++){
    const spot=alongRoad(road,i/n), realm=realmAt(spot), last=out.at(-1);
    if(last && last.realm===realm){last.to=spot;last.count++;}
    else out.push({realm,share:i/n,from:spot,to:spot,count:1});
  }
  const seen=out.filter((part,i)=>part.realm && (part.count>1 || !i)).map(part=>({realm:part.realm,share:part.share,heading:headingOf(part.count>2?part.from:points[0],part.count>2?part.to:points.at(-1))}));
  if(skyMemo.size>200)skyMemo.clear();
  skyMemo.set(key,seen);
  return seen;
}
// ===== Guarniciones, defensas, puestos y espías =====
// Cada casa puede tener 3 vigías en cada reino, y 3 campamentos y 3 flotas en el suyo. Tardan una hora en estar listos, o lo que tarde la gente en llegar.
// «eye» y «sail» son hasta dónde ven un vigía y una flota, en puntos del mapa. Lo demás, el riesgo de que tumben al vigía.
const postRules={vigia:3,campamento:3,flota:3,trampa:3,hours:1,sight:90,eye:26,sail:44,men:10,notes:40,edge:5,marks:24,caught:12,lone:1.5,horse:15,wings:25,worst:70,...settings.posts};
const fleetModes={vigila:{name:'Vigila',text:'Avisa al castillo de lo que pase por el mar. No ataca.'},hostil:{name:'Hostil',text:'Ataca a los barcos no registrados que pasen cerca. No avisa de los demás.'},ambas:{name:'Ambas',text:'Avisa de lo que pase y ataca a los barcos no registrados.'}};
const campModes={vigila:{name:'Vigila',text:'Avisa a tu casa de quien pase cerca. No ataca.'},ambas:{name:'Ataca',text:'Sale al encuentro de los grupos que pasen a saquear. También avisa.'}};
// Riesgo de que descubran a un espía, en %. Cada vigía cerca del castillo lo sube y un Pícaro lo baja.
const spyRules={risk:35,watch:20,rogue:15,low:10,high:80,stay:1,reports:8,...settings.spies};
const planRules={layout:700,orders:900,points:10,open:6,...settings.plans};
const postNames={vigia:'Vigía',campamento:'Campamento',flota:'Flota',trampa:'Punto trampa'};
// Lo que se prepara en un punto trampa. «n» es lo que le quita a quien ataca en ese frente.
const trapRules={max:3,hours:1,choose:6,surprise:3,ground:-2,slope:-2,width:2,hurt:1.6,top:.65,start:.02,crit:20,name:40,plan:1,main:.6,cross:18,...settings.traps};
const trapKinds={
  derrumbe:{name:'Derrumbe',price:3000,land:true,text:'Una vez por batalla sueltas las rocas sobre el paso. Mata a mucha gente.',find:/derrumb|desprend|avalanch|alud|\brocas?\b|peñasc/i},
  foso:{name:'Fosos',price:1500,land:true,front:'paso',n:-2,text:'−2 a quien ataque el paso.',find:/\bfosos?\b|zanja/i},
  pinchos:{name:'Pinchos',price:1500,land:true,horse:true,n:-2,text:'−2 a quien ataque con caballería.',find:/pincho|estaca|abrojo|p[uú]as/i},
  barricada:{name:'Barricada',price:1500,land:true,front:'salida',n:-2,text:'−2 a quien intente salir de allí.',find:/barricad|empalizad|troncos?\b/i},
  cadena:{name:'Cadena',price:3000,sea:true,front:'bocana',n:-3,text:'−3 a los barcos que intenten pasar.',find:/cadena/i},
  maderos:{name:'Maderos hundidos',price:1500,sea:true,front:'bocana',n:-2,text:'−2 a los barcos que intenten pasar.',find:/madero|hundid|estaca/i}
};
const trapFire=/fuego|incendi|\bard[ea]|\bquem|antorcha|barril/i;
// Las trampas que ya están listas en un punto.
const trapsReady=(post,at)=>(post?.arm||[]).filter(a=>at>=a.ready && Object.hasOwn(trapKinds,a.kind)).map(a=>a.kind);
const allPosts=rows=>rows.flatMap(p=>p.hero?(p.game?.posts||[]).map(post=>({...post,hero:p.hero,house:heroHouseOf(p.hero)})):[]);
// Un vigía que perdió su puesto ya no cuenta, aunque su casa todavía no lo sepa.
const postsOf=rows=>allPosts(rows).filter(post=>!post.lost);
// Lo que tarda un aviso en llegar al castillo: al momento en tu reino y hasta 2 horas desde el más lejano.
const newsRules={near:.25,far:2,...settings.news}, newsMemo={};
function newsHours(house,id){
  const point=pointById(id), home=castleOfHouse(house);
  if(!point || !home || point.realm===home.realm)return 0;
  const far=p=>Math.hypot(p.x-home.x,p.y-home.y);
  newsMemo[house]??=waypoints.filter(p=>p.realm!==home.realm).map(far).reduce(([a,b],d)=>[Math.min(a,d),Math.max(b,d)],[Infinity,0]);
  const [low,high]=newsMemo[house];
  return Math.round(12*(newsRules.near+(newsRules.far-newsRules.near)*between((far(point)-low)/Math.max(1,high-low),0,1)))/12;
}
// Manda en un castillo, o en los caminos de sus tierras.
const governs=(heroId,id)=>{const spot=heroId && spotById(id);return !!spot && castlesOf(heroId).some(c=>c.id===(spot.near||spot.id));};
const kingOver=(heroId,house)=>isKing(heroId) && landOfHouse(house)===homeRealm(heroId);
// Un puesto ajeno en tus tierras no lo conoces: solo te enteras si peleas por él.
const knowsPost=(heroId,post)=>!!heroId && (post.house===heroHouseOf(heroId) || kingOver(heroId,post.house) || (governs(heroId,post.point) && governs(post.hero,post.point)));
// De qué puesto es la gente que hay en un punto: puede haber dos casas sin saberlo.
const mansPost=(heroId,post)=>heroHouseOf(heroId)===post.house || kingOver(heroId,post.house) || (['campamento','trampa'].includes(post.kind) && governs(heroId,post.point) && governs(post.hero,post.point));
// Un rey pide a las casas de su reino, y cada casa a sus vasallos.
const lordOver=(heroId,house)=>!!heroId && heroHouseOf(heroId)!==house && (kingOver(heroId,house) || (leaderOf(heroHouseOf(heroId))===heroId && !!vassalsOf[heroHouseOf(heroId)]?.includes(house)));
function campAt(rows,heroId,id,now=Date.now()){
  return typeof id==='string' && postsOf(rows).some(post=>['campamento','trampa'].includes(post.kind) && post.point===id && now>=post.ready && knowsPost(heroId,post))?pointById(id):null;
}
// Al castillo principal las tropas llegan al momento: viven allí. Dentro del reino tardan la mitad que un envío.
function guardHours(heroId,id){
  const seat=castleOfHouse(heroHouseOf(heroId)).id;
  return seat===id?0:stretched(Math.max(.25,Math.round(4*marchHours(seat,id)*(realmOf(seat)===realmOf(id)?.5:1))/4),routeStretch(seat,id,'caballo'));
}
const warAim=war=>war.castle||castleOfHouse(war.house)?.id;
const besieged=(rows,id,now=Date.now())=>occupied(rows,id) || rows.some(p=>{const w=p.game?.campaign;return w && !w.waiting && now>=w.arrive && warAim(w)===id;});
// Todo lo que hay en un castillo o campamento: lo que dejó cada uno y, en la sede, lo que prestan los aliados.
function garrisonOf(rows,id,viewer=null,road=false){
  const known=viewer && pointById(id)?allPosts(rows).filter(post=>post.point===id && knowsPost(viewer,post)):null;
  const castle=castleById(id), seat=!!castle && castleOfHouse(castle.house)?.id===id, out={units:{},recruits:{},beasts:[],groups:[]};
  for(const p of rows)if(p.hero)for(const m of p.game?.moves||[]){
    const guard=m.kind==='guard' && m.castle===id && m.status!=='back', ally=seat && m.kind==='aid' && m.status==='there' && m.house===castle.house;
    if((!guard && !ally) || (known && !known.some(post=>mansPost(p.hero,post))))continue;
    out.groups.push({id:m.id,hero:p.hero,status:m.status,load:loadList(m,p),men:headCount([{move:m}])+(pointById(id)?(m.beasts||[]).length:0),...(m.status==='going'?{arrive:m.arrive}:{}),...(ally?{ally:true}:{})});
    if(m.status!=='there' && !(road && m.status==='going'))continue;
    for(const [unit,n] of Object.entries(m.units||{}))out.units[unit]=(out.units[unit]||0)+n;
    for(const g of m.recruits||[])out.recruits[g.species]=(out.recruits[g.species]||0)+g.count;
    out.beasts.push(...(m.beasts||[]).map(beast=>stableOf(p.hero,p.game).find(entry=>entry.id===beast)).filter(Boolean).map(entry=>({name:entry.name,species:entry.species})));
  }
  return out;
}
const garrisonText=g=>[unitList(g.units),...Object.entries(g.recruits).map(([species,n])=>recruitLabel(species,n)),...g.beasts.map(b=>b.name===b.species?b.species.toLowerCase():b.name+' ('+b.species.toLowerCase()+')')].filter(Boolean).join(', ');
// La defensa más reciente entre quienes mandan en ese castillo.
const planOf=(rows,id)=>rows.filter(p=>p.hero && p.game?.plans?.[id] && governs(p.hero,id)).map(p=>({...p.game.plans[id],by:p.hero})).sort((a,b)=>b.at-a.at)[0]||null;
const cleanText=(value,limit)=>String(value??'').replace(/[<>\u0000-\u0008\u000b-\u001f]/g,'').replace(/[ \t]+/g,' ').replace(/\n{3,}/g,'\n\n').trim().slice(0,limit);
function cleanPlan(plan){
  const points=(Array.isArray(plan?.points)?plan.points:[]).slice(0,planRules.points).map(p=>({place:cleanText(p?.place,60),text:cleanText(p?.text,320)})).filter(p=>p.text);
  return {summary:cleanText(plan?.summary,320),points,open:(Array.isArray(plan?.open)?plan.open:[]).slice(0,planRules.open).map(text=>cleanText(text,140)).filter(Boolean)};
}
// Sin IA, la defensa se guarda ordenada por frases.
function plainPlan(layout,orders){
  const tidy=text=>text.replace(/^\s*(?:[-–—•*]+\s*|\d{1,2}[.)]\s+)/,'').replace(/;$/,'.').trim();
  const points=cleanText(orders,planRules.orders).split(/\n+/).map(tidy).flatMap(line=>{
    const [,place,text]=line.match(/^([^:.\d]{2,60}):\s*(\S.*)$/)||[];
    return place?[{place:place.trim(),text}]:line.split(/(?<=[.;!?])\s+/).map(part=>({place:'',text:tidy(part)}));
  }).filter(p=>p.place || p.text.length>2).slice(0,planRules.points);
  return {summary:'',points,open:[]};
}
// Cifras que no cuadran con lo que hay de verdad en el castillo.
const troopWords=[['infanteria','units',/^(infanter|soldado|lancer|espadach)/],['arqueros','units',/^(arquer|ballester)/],['caballeria','units',/^(caballer|jinete)/],['catapulta','units',/^catapult/],['escorpion','units',/^escorpi/],['ariete','units',/^ariete/],
  ['trebuquete','units',/^trebu/],['barril','units',/^barril/],['galeon','units',/^gale[oó]n/],['destructor','units',/^destructor/],['barco','units',/^barco/],
  ['Orco','recruits',/^orco/],['Minotauro','recruits',/^minotaur/],['Centauro','recruits',/^centaur/],['Sátiro guerrero','recruits',/^(s[aá]tir|faun)/],['Gigante norteño','recruits',/^gigante/],['Elefantauro','recruits',/^elefantaur/],['Zorgon','recruits',/^zorgon/],['Ogro','recruits',/^ogros?$/],['Kenku','recruits',/^kenku/],['Cancer aculeatus','recruits',/^(cangrej|cancer)/],['Hijo del Bosque','recruits',/^hijos?$/],['Hombre atigrado','recruits',/^atigrad/],['Jinete de unicornio','recruits',/^unicorn/],['Jinete de lagarto león','recruits',/^lagart/],['Sirenas','recruits',/^sirena/],['Los Profundos','recruits',/^profundo/]];
function planWarnings(plan,garrison,where='en el castillo'){
  const said={}, text=(plan?.points||[]).map(p=>p.place+': '+p.text).join('\n').toLowerCase().replace(/jinetes? de (unicorn|lagart)/g,'$1').replace(/hombres? atigrad/g,'atigrad').replace(/hombres? cuervos?/g,'kenku').replace(/hombres? lagartos?/g,'zorgon').replace(/escorpi[oó]n(?:es)? gigantes?/g,'monturas');
  for(const [,digits,mil,word] of text.matchAll(/(\d[\d.,]*)\s*(mil\b)?\s*(?:de\s+|los\s+|las\s+)*(\p{L}+)/gu)){
    const kind=troopWords.find(([, ,test])=>test.test(word));
    if(kind)said[kind[0]]=(said[kind[0]]||0)+Number(digits.replace(/\D/g,''))*(mil?1000:1);
  }
  return troopWords.filter(([id,group])=>said[id]>(garrison[group][id]||0)).map(([id,group])=>{
    const have=garrison[group][id]||0, name=group==='units'?unitWords[id][1]:recruitWord(id,2);
    return 'La defensa nombra '+number.format(said[id])+' '+name+' y '+where+' '+(have?'hay '+number.format(have):'no hay')+'.';
  });
}
// ===== Lo que pasa cerca de los vigías y las flotas =====
// Cada viaje del mapa sigue un camino. Cuando pasa junto a un vigía o una flota, ellos lo ven a esa hora.
const crownOver=(house,other)=>Object.entries(realmKings).some(([realm,id])=>heroHouseOf(id)===house && landOfHouse(house)===realm && landOfHouse(other)===realm);
// Barcos conocidos de una casa: los suyos, los de sus aliados, los de su señor, los de su rey y los de sus vasallos. Los demás no están registrados.
const knownShip=(house,other)=>house===other || areAllies(house,other) || isVassal(house,other) || crownOver(house,other) || crownOver(other,house);
const legPoint=(key,hero)=>spotById(key)||missionById(key)||(seatOf(key)?seatFor(key,hero):null)||tournaments.find(t=>t.id===key)||[...missions,...tournaments].find(place=>place.name===key)||null;
// «hacia las Tierras Rojas», «del Reino de la Roca».
const theLand=name=>(/^(Tierras|Islas|Mil)/.test(name)?'las ':/^(Reino|Valle|Mar|P[aá]ramo)/.test(name)?'el ':'')+name.replace(/^El /,'el ');
const toLand=realm=>('a '+theLand(landName(realm))).replace(/^a el /i,'al ');
const ofLand=name=>('de '+theLand(name)).replace('de el ','del ');
// Cuánta gente va, si llevan bestias, caballería o algo que vuele.
function loadOf(row,units,recruits,beasts){
  const load={men:0,beasts:0,horse:(units?.caballeria||0)>0,wings:false}, stable=beasts?.length?stableOf(row.hero,row.game):[];
  for(const unit of armyUnits.troops)if(unit.id!=='suministros')load.men+=units?.[unit.id]||0;
  for(const group of recruits||[])load.men+=group.count;
  for(const id of beasts||[]){const beast=stable.find(entry=>entry.id===id);if(beast){load.beasts++;if(['Dragón','Grifo'].includes(kindOf(beast.species)?.name))load.wings=true;}}
  return load;
}
const joinLoads=list=>list.reduce((sum,l)=>({men:sum.men+l.men,beasts:sum.beasts+l.beasts,horse:sum.horse||l.horse,wings:sum.wings||l.wings}),{men:0,beasts:0,horse:false,wings:false});
const crowdText=men=>{const step=10**Math.max(1,Math.floor(Math.log10(Math.max(men,1))));return men<50?'menos de 50 soldados':'unos '+number.format(Math.round(men/step)*step)+' soldados';};
function kitLoad(row,kit){
  const stable=stableOf(row.hero,row.game);
  return loadOf(row,kit?.troops,Object.entries(kit?.recruits||{}).map(([id,count])=>({count,species:stable.find(entry=>entry.id===id)?.species})),kitBeasts(kit));
}
// Todo lo que está en camino, con sus tramos y sus horas.
function moversOf(rows){
  const out=[], hour=36e5, raids=new Set(), byHero=id=>rows.find(p=>p.hero===id), leg=(from,to,start,end,at=0,back=false,via=null)=>({from,to,start,end,at,back,...(via?.length?{via:back==='r'?[...via].reverse():via}:{}),...(back==='r'?{back:true}:{})});
  const add=(key,kind,heroes,mode,legs,load,more={})=>out.push({key,kind,heroes,houses:[...new Set(heroes.map(heroHouseOf))],mode,legs:legs.filter(l=>l.from!==l.to && l.end>l.start),load,...more});
  const share=(turned,start,way)=>Math.max(0,1-(turned-start)/Math.max(1,way));
  for(const row of rows){
    const raid=row.hero && row.game?.raid;
    if(raid && !raid.waiting && !raids.has(raid.id)){
      raids.add(raid.id);
      const trip=raid.power?.trip, start=raid.date, bags=ids=>joinLoads(ids.map(id=>byHero(id)).filter(Boolean).map(p=>kitLoad(p,raid.kits?.[p.hero])));
      if(raid.kind==='tournament'){
        const venue=tournaments.find(t=>t.id===raid.venue), home=homeRealm(row.hero), end=tournamentEnd(raid), way=(end-start-tournamentRules.hours*hour)/2;
        if(venue && venue.realm!==home && way>6e4)add(raid.id,'torneo',[row.hero],'caballo',[leg(home,venue.id,start,start+way),leg(venue.id,home,end-way,end,0,true)],joinLoads([]));
      }else if(raid.kind==='ambush' && trip && raid.near){
        const home=homeRealm(row.hero), meet=start+trip.way*hour;
        add(raid.id,'asalto',[row.hero],'caballo',raid.turned?[leg(raid.near,home,raid.turned.at,raid.turned.home,share(raid.turned.at,start,trip.way*hour),true)]:
          [leg(home,raid.near,start,meet),leg(raid.near,home,meet,meet+trip.back*hour,0,true)],bags([row.hero]),{raid});
      }else if(!raid.kind && trip && missionById(raid.mission)){
        const there=start+trip.way*hour, leave=there+trip.stay*hour, mode=missionById(raid.mission).ship?'barco':'caballo';
        for(const group of trip.groups||[{realm:trip.realm,heroes:raid.heroes,back:trip.back}]){
          const heroes=group.heroes.filter(id=>!raid.done?.includes(id)), realm=group.realm||homeRealm(heroes[0]);
          if(!heroes.length)continue;
          add(raid.id+':'+realm,'expedicion',heroes,mode,raid.turned?[leg(raid.mission,realm,raid.turned.at,raid.turned.home,share(raid.turned.at,start,trip.way*hour),true)]:
            [leg(realm,raid.mission,start,there),leg(raid.mission,realm,leave,leave+group.back*hour,0,true)],bags(heroes),{raid});
        }
      }
    }
    if(!row.hero)continue;
    const trip=row.game?.travel;
    if(trip)add(trip.id+(trip.turned?':t':''),'viaje',[row.hero],trip.mode,[leg(trip.seat||trip.from,trip.castle||trip.to,trip.start,trip.arrive,trip.turned?Math.max(0,1-(trip.arrive-trip.start)/(trip.way*hour)):0,!!trip.turned,trip.via)],joinLoads([]),{army:!!trip.army});
    const seat=castleOfHouse(heroHouseOf(row.hero))?.id;
    for(const move of row.game?.moves||[]){
      if(move.kind==='sack')continue;
      const to=move.castle||castleOfHouse(move.house)?.id||move.realm, load=loadOf(row,move.units,move.recruits,move.beasts), kind={war:'guerra',front:'guerra',guard:'guarnicion',aid:'ayuda'}[move.kind];
      if(!kind || !['going','back'].includes(move.status))continue;
      if(move.kind==='front'){const back=move.status==='back';add(move.id+(back?':b':''),kind,[row.hero],move.sea?'barco':'caballo',[leg(move.from,back?move.to:move.castle,back?move.turned:move.start,back?move.home:move.arrive,0,back)],load,back?{back:true}:{});continue;}
      if(move.status==='back'){
        const turned=move.turned??move.arrive;
        add(move.id+':b',kind,[row.hero],move.sea?'barco':'caballo',[leg(to,seat,turned,move.home,turned<move.arrive?share(turned,move.start,move.arrive-move.start):0,'r',move.via)],load,{back:true});
      }else if(move.gather){
        // Primero cada uno va al punto de reunión; desde allí marchan juntos.
        add(move.id,kind,[row.hero],'caballo',[leg(seat,capitalOf(move.gather).id,move.start,move.meet)],load,{muster:true});
        const war=row.game.campaign;
        if(war?.id===move.war)add('w'+war.id,kind,war.heroes,'caballo',[leg(capitalOf(move.gather).id,to,move.together,move.arrive)],
          joinLoads(war.heroes.map(byHero).filter(Boolean).map(p=>{const m=p.game.moves?.find(m=>m.war===war.id);return m?loadOf(p,m.units,m.recruits,m.beasts):joinLoads([]);})),{war});
      }else add(move.id,kind,[row.hero],move.sea?'barco':'caballo',[leg(seat,to,move.start,move.arrive,0,false,move.via)],load,move.kind==='war'?{war:rows.find(p=>p.game?.campaign?.id===move.war)?.game.campaign,move:move.id}:{});
    }
  }
  return out;
}
// El momento en que un camino pasa más cerca de un punto. Para una flota solo cuenta lo que va por mar o volando.
const passMemo=new Map();
function passOf(a,b,mode,point,sea,via=[]){
  const key=[a.x,a.y,b.x,b.y,mode,point.id,...via.map(p=>p.x+' '+p.y)].join();
  let hit=passMemo.get(key);
  if(hit)return hit;
  const road=roadVia([a,...via,b],mode);
  hit={far:Infinity,share:0,wet:false};
  for(const [i,p] of road.points.entries()){
    // A caballo solo cuenta como mar un tramo de verdad, no una esquina de la costa.
    const wet=(mode==='barco'?[p]:[road.points[Math.max(0,i-1)],p,road.points[Math.min(road.points.length-1,i+1)]]).every(q=>terrain[cellOf(q)]===1);
    if(sea && !wet && mode!=='volar')continue;
    const far=Math.hypot(p.x-point.x,p.y-point.y);
    if(far<hit.far)hit={far,share:road.marks[i]/road.length,wet:wet && mode!=='volar'};
  }
  if(passMemo.size>20000)passMemo.clear();
  passMemo.set(key,hit);
  return hit;
}
function passesBy(rows,now){
  const manned=post=>rows.some(p=>p.hero && mansPost(p.hero,post) && (p.game.moves||[]).some(m=>m.kind==='guard' && m.castle===post.point && m.status==='there'));
  const posts=postsOf(rows).filter(p=>p.kind!=='trampa' && pointById(p.point) && now>=p.ready && (p.kind!=='campamento' || manned(p))), out=[];
  if(!posts.length)return out;
  for(const mover of moversOf(rows))for(const [i,leg] of mover.legs.entries()){
    if(now<leg.start || mover.mode==='volar')continue;
    const a=legPoint(leg.from,mover.heroes[0]), b=legPoint(leg.to,mover.heroes[0]), key=mover.key+':'+i;
    if(!a || !b || (a.x===b.x && a.y===b.y))continue;
    for(const post of posts){
      if(mover.houses.includes(post.house) || post.seen?.includes(key) || (mover.kind==='guarnicion' && [leg.from,leg.to].includes(post.point)))continue;
      const point=pointById(post.point), fleet=post.kind==='flota', hit=passOf(a,b,mover.mode,point,fleet,leg.via);
      let at=hit.far<=(fleet?postRules.sail:postRules.eye) && hit.share>=leg.at?leg.start+(hit.share-leg.at)/Math.max(.001,1-leg.at)*(leg.end-leg.start):null;
      // Un ejército que va contra tu castillo también lo ven los vigías que están cerca de ese castillo.
      const aim=!fleet && mover.war && !leg.back && !mover.muster && castleById(leg.to);
      if(aim && governs(post.hero,aim.id) && Math.hypot(point.x-aim.x,point.y-aim.y)<=postRules.sight)at=Math.min(at??Infinity,(leg.start+leg.end)/2);
      if(at===null || at>now || at<post.ready)continue;
      const spot=alongRoad(legRoad(leg,a,b,mover.mode),leg.at+(1-leg.at)*(at-leg.start)/(leg.end-leg.start));
      out.push({at,post,mover,leg,key,wet:hit.wet && hit.far<=postRules.sail,spot:{x:Math.round(spot.x),y:Math.round(spot.y)}});
    }
  }
  return out.sort((a,b)=>a.at-b.at);
}
const menOf=(rows,book,point,post=null)=>rows.flatMap(p=>p.hero && (!post || mansPost(p.hero,post))?(book.row(p.id).game.moves||[]).filter(m=>m.kind==='guard' && m.castle===point && m.status!=='back' && !m.lost).map(move=>({row:p,move})):[]);
const postCount=groups=>headCount(groups)+groups.reduce((n,{move})=>n+(move.beasts||[]).length,0);
const soldiersIn=groups=>groups.reduce((n,{move})=>n+armyUnits.troops.reduce((sum,u)=>sum+(u.id==='suministros'?0:move.units?.[u.id]||0),0),0);
const headCount=groups=>groups.reduce((sum,{move})=>sum+Object.values(move.units||{}).reduce((n,v)=>n+v,0)+(move.recruits||[]).reduce((n,g)=>n+g.count,0),0);
// Riesgo de que tumben al vigía antes de avisar, en %. Baja con más hombres; sube si traen caballería o algo que vuele.
const catchRisk=(men,load)=>Math.min(postRules.worst,Math.round(postRules.caught+postRules.lone*(postRules.men-Math.max(1,men))+(load.horse?postRules.horse:0)+(load.wings?postRules.wings:0)));
// Lo que cuenta el aviso: cuántos, hacia dónde y nada más. Nunca dice quién era.
function passText({mover,leg},house){
  const {load,kind}=mover, men=load.men?crowdText(load.men):'', to=castleById(leg.to), place=to?(governsHouse(house,to)?to.name:landName(to.realm)):pointById(leg.to)?landName(pointById(leg.to).realm):missionById(leg.to)?.name||landName(leg.to)||tournaments.find(t=>t.id===leg.to)?.name||leg.to;
  const who=kind==='guerra'?'un ejército'+(men?' de '+men:''):kind==='asalto'?'un grupo armado'+(men?' de '+men:''):kind==='expedicion'?'una expedición'+(men?' de '+men:''):['ayuda','guarnicion'].includes(kind)?'una columna'+(men?' de '+men:' con carga'):
    mover.army?'un ejército de paso':mover.mode==='volar'?'alguien volando':mover.mode==='barco'?'un barco solo':'un viajero solo';
  return 'Pasó '+who+(load.beasts?', con bestias':'')+'. '+(leg.back?'Volvía hacia ':'Iba hacia ')+(to && governsHouse(house,to)?place:theLand(place))+'.';
}
const governsHouse=(house,castle)=>castle.house===house || crownOver(house,castle.house);
const threat=mover=>['guerra','asalto'].includes(mover.kind) && !mover.back;
// Fuerza en el mar: sus barcos suman todos, no solo el mejor.
const shipPower=units=>armyUnits.ships.reduce((sum,unit)=>sum+(units?.[unit.id]||0)*unit.power,0);
const seaTarget={id:'mar',ship:true,landing:false,beasts:[]};
function seaForce(row,move){
  const group=(move.recruits||[]).map((g,i)=>({id:'a-bordo-'+i,species:g.species,count:g.count,xp:g.xp||0})), pick=list=>Object.fromEntries(list.map(u=>[u.id,move.units?.[u.id]||0]));
  const kit={...emptyKit(),troops:pick(armyUnits.troops),siege:pick(armyUnits.siege),ships:pick(armyUnits.ships),beasts:move.beasts||[],recruits:Object.fromEntries(group.map(g=>[g.id,g.count]))};
  const game=move.person?row.game:{...row.game,xp:0,equipped:{}}, part=memberPower({...row,game:{...game,stable:[...stableOf(row.hero,row.game),...group]}},kit,seaTarget,0,{resonance:0});
  const best=Math.max(0,...armyUnits.ships.filter(u=>kit.ships[u.id]>0).map(u=>u.power)), raw=part.hero+part.mount+part.army+part.naval, scale=raw?part.total/raw:1;
  return ((move.person?part.hero:0)+part.mount+part.army+shipPower(move.units)*(best?part.naval/best:1))*scale;
}
// Bajas de una marcha o de un grupo. Los suministros y las bestias no se pierden.
function wound(copy,id,rate){
  const move=copy.game.moves.find(m=>m.id===id), units={...move.units}, lost={}, fallen={};
  for(const [unit,n] of Object.entries(units)){
    const gone=unit==='suministros'?0:Math.min(n,Math.round(n*rate));
    if(gone){lost[unit]=gone;units[unit]-=gone;if(!units[unit])delete units[unit];}
  }
  const recruits=(move.recruits||[]).map(g=>{const gone=Math.min(g.count,Math.round(g.count*rate));if(gone)fallen[g.species]=(fallen[g.species]||0)+gone;return {...g,count:g.count-gone};}).filter(g=>g.count>0);
  copy.game=ledgerOf(copy.game,lost,-1);
  setMove(copy,id,{units,recruits});
  return {units:lost,recruits:fallen};
}
function woundKit(copy,kit,rate){
  const next={...kit}, lost={}, fallen={};
  for(const group of ['troops','siege','ships']){
    next[group]={...kit[group]};
    for(const [unit,n] of Object.entries(next[group])){
      const gone=unit==='suministros'?0:Math.min(n,Math.round(n*rate));
      if(gone){lost[unit]=gone;next[group][unit]-=gone;}
    }
  }
  const stable=stableOf(copy.hero,copy.game).map(entry=>({...entry}));
  next.recruits={...kit.recruits};
  for(const [id,n] of Object.entries(next.recruits)){
    const entry=stable.find(g=>g.id===id), gone=Math.min(n,Math.round(n*rate));
    if(!entry || !gone)continue;
    fallen[entry.species]=(fallen[entry.species]||0)+gone;entry.count-=gone;next.recruits[id]-=gone;
  }
  copy.game={...ledgerOf(copy.game,lost,-1),stable:stable.filter(entry=>!isRecruit(entry.species) || entry.count>0)};
  return {kit:next,units:lost,recruits:fallen};
}
const joinLost=list=>list.reduce((sum,part)=>{for(const group of ['units','recruits'])for(const [id,n] of Object.entries(part[group]))sum[group][id]=(sum[group][id]||0)+n;return sum;},{units:{},recruits:{}});
const lostText=({units,recruits})=>[unitList(units),...Object.entries(recruits).map(([species,n])=>recruitLabel(species,n))].filter(Boolean).join(', ')||'ninguna';
// Bajas de la flota. Si se queda sin barcos, los que quedan vuelven a casa y el puesto se pierde.
function bleedFleet(rows,book,post,rate,at){
  const groups=menOf(rows,book,post.point,post).filter(({move})=>move.status==='there' || move.arrive<=at), lost=joinLost(groups.map(({row,move})=>wound(book.edit(row),move.id,rate)));
  const left=menOf(rows,book,post.point,post), sunk=!left.some(({move})=>armyUnits.ships.some(u=>move.units?.[u.id]>0));
  if(sunk){
    for(const {row,move} of left)if(loadedMove(move))turnBack(book.edit(row),move,at);else dropMove(book.edit(row),move);
    const owner=book.edit(rows.find(p=>p.hero===post.hero));
    owner.game.posts=(owner.game.posts||[]).filter(p=>p.id!==post.id);
  }
  return {lost,sunk};
}
// Una noticia sale del puesto y tarda en llegar. Mientras tanto espera en la cuenta de quien la va a leer.
function sendNews(book,row,due,now,{text=null,note=null}){
  const copy=book.edit(row);
  if(due>now){copy.game.mail=[...(copy.game.mail||[]),{id:crypto.randomUUID(),due:Math.round(due),text,note}].slice(-60);return;}
  if(note)copy.game.sights=[...(copy.game.sights||[]),note].slice(-postRules.notes);
  if(text){copy.game=ravenTo(copy.game,text);copy.game.ravens.at(-1).at=Math.round(due);}
}
function mailTick(rows,book,now){
  for(const row of rows){
    const ready=(row.game?.mail||[]).filter(m=>m.due<=now).sort((a,b)=>a.due-b.due);
    if(!ready.length)continue;
    const copy=book.edit(row);
    copy.game.mail=copy.game.mail.filter(m=>m.due>now);
    for(const m of ready)sendNews(book,row,m.due,now,m);
  }
}
// Fuerza en tierra de lo que hay en un puesto. El héroe no va a los vigías.
function landForce(row,move){
  const group=(move.recruits||[]).map((g,i)=>({id:'puesto-'+i,species:g.species,count:g.count,xp:g.xp||0})), troops=Object.fromEntries(armyUnits.troops.map(u=>[u.id,move.units?.[u.id]||0]));
  const kit={...emptyKit(),troops,beasts:move.beasts||[],recruits:Object.fromEntries(group.map(g=>[g.id,g.count]))};
  const part=memberPower({...row,game:{...row.game,xp:0,equipped:{},stable:[...stableOf(row.hero,row.game),...group]}},kit,{id:'puesto',beasts:[]},0,{resonance:0}), raw=part.hero+part.mount+part.army+part.naval;
  return (part.mount+part.army)*(raw?part.total/raw:1);
}
// Los que se perdieron: soldados y reclutas no vuelven; las bestias regresan solas al establo.
function loseMen(book,groups){
  for(const {row,move} of groups){const copy=book.edit(row);copy.game=ledgerOf(copy.game,move.units||{},-1);copy.game.moves=copy.game.moves.filter(m=>m.id!==move.id);}
}
const dropPost=(rows,book,post)=>{const copy=book.edit(rows.find(p=>p.hero===post.hero));copy.game.posts=(copy.game.posts||[]).filter(p=>p.id!==post.id);};
const setPost=(rows,book,post,diff)=>{const copy=book.edit(rows.find(p=>p.hero===post.hero));copy.game.posts=(copy.game.posts||[]).map(p=>p.id===post.id?{...p,...diff}:p);};
// Un vigía llega a su punto. Si allí hay otro de una casa que no es amiga, pelean por el puesto.
function postTick(rows,book,now,roll){
  const live=()=>postsOf(rows.map(r=>book.row(r.id))).filter(p=>p.kind==='vigia' && pointById(p.point));
  const family=house=>rows.filter(p=>p.hero && heroHouseOf(p.hero)===house);
  for(const post of live().filter(p=>!p.held && now>=p.ready).sort((a,b)=>a.ready-b.ready)){
    const rival=live().find(p=>p.id!==post.id && p.point===post.point && p.held && p.house!==post.house), place=placeName(post.point), late=post.ready+newsHours(post.house,post.point)*36e5;
    if(!rival){setPost(rows,book,post,{held:true});continue;}
    const mine=menOf(rows,book,post.point,post), theirs=menOf(rows,book,post.point,rival);
    if(knownShip(rival.house,post.house)){
      for(const {row,move} of mine)if(move.way)turnBack(book.edit(row),move,now);else dropMove(book.edit(row),move);
      dropPost(rows,book,post);
      for(const p of family(post.house))sendNews(book,p,late,now,{text:'Ese sitio, en '+place+', ya lo vigila una casa amiga. Tus hombres vuelven.'});
      continue;
    }
    const guards=theirs.filter(({move})=>move.status==='there' || move.arrive<=post.ready);
    const attack=mine.reduce((sum,{row,move})=>sum+landForce(book.row(row.id),move),0), guard=guards.reduce((sum,{row,move})=>sum+landForce(book.row(row.id),move),0)*(1+postRules.edge/100);
    const won=!guards.length || (mine.length>0 && roll()*100<winChance(attack,Math.max(.1,guard)));
    // Quien gana también puede perder gente, pero siempre queda un soldado en el puesto.
    const toll=(groups,side,power,against)=>{
      const rate=roll()*victoryLossCap(power,Math.max(.1,against)), after=soldiersIn(groups.map(({move})=>({move:{units:Object.fromEntries(Object.entries(move.units||{}).map(([id,n])=>[id,n-Math.round(n*rate)]))}})));
      return after>0?lostText(joinLost(groups.map(({row,move})=>wound(book.edit(row),move.id,rate)))):'ninguna';
    };
    if(won){
      const hurt=toll(mine,post,attack,guard);
      for(const {row,move} of mine)setMove(book.edit(row),move.id,{told:true});
      setPost(rows,book,rival,{lost:post.ready});
      for(const {row,move} of theirs)setMove(book.edit(row),move.id,{lost:rival.id});
      setPost(rows,book,post,{held:true});
      for(const p of family(post.house))sendNews(book,p,late,now,{text:'Había un vigía de otra casa en '+place+'. Tus hombres ganaron y se quedaron con el puesto. Tus bajas: '+hurt+'.'});
      continue;
    }
    const hurt=toll(guards,rival,guard,attack), due=post.ready+newsHours(rival.house,rival.point)*36e5, text='La Casa '+post.house+' intentó poner un vigía en '+place+'. Tus hombres defendieron el puesto. Tus bajas: '+hurt+'.';
    // Quien los mandó no lo sabe hasta que la noticia recorre el camino.
    setPost(rows,book,post,{held:true,lost:post.ready,fall:late});
    for(const {row,move} of mine)setMove(book.edit(row),move.id,{lost:post.id});
    for(const p of family(rival.house))sendNews(book,p,due,now,{text,...(p.hero===rival.hero?{note:{id:crypto.randomUUID(),at:Math.round(post.ready),point:rival.point,post:'vigia',kind:'batalla',text}}:{})});
  }
  for(const post of allPosts(rows.map(r=>book.row(r.id))).filter(p=>p.fall<=now)){
    loseMen(book,lostMen(rows,book,post));dropPost(rows,book,post);
    for(const p of family(post.house))sendNews(book,p,post.fall,now,{text:'Los hombres que mandaste a vigilar en '+placeName(post.point)+' no volvieron.'});
  }
}
const lostMen=(rows,book,post)=>rows.flatMap(p=>(book.row(p.id).game?.moves||[]).filter(m=>m.lost===post.id).map(move=>({row:p,move})));
// Al mirar el puesto se descubre que ya no es suyo.
function findLost(rows,book,post,reader){
  const place=placeName(post.point), groups=lostMen(rows,book,post), gone=lostText(joinLost(groups.map(({move})=>({units:move.units||{},recruits:Object.fromEntries((move.recruits||[]).map(g=>[g.species,g.count]))}))));
  loseMen(book,groups);dropPost(rows,book,post);
  const copy=book.edit(reader);
  copy.game=ravenTo(copy.game,'Tu vigía en '+place+' ya no está: otra casa ocupa ese puesto. Perdiste: '+gone+'.');
}
// Un dragón o un grifo no se esconde: lo ven todos en cada reino que cruza, pero nadie sabe de quién es.
function skyTick(rows,book,now){
  for(const row of rows){
    const trip=row.hero && row.game?.travel;
    if(trip?.mode!=='volar')continue;
    const a=legPoint(trip.seat||trip.from,row.hero), b=legPoint(trip.castle||trip.to,row.hero), at0=trip.turned?Math.max(0,1-(trip.arrive-trip.start)/(trip.way*36e5)):0, seen=[...(trip.seen||[])], before=seen.length;
    if(!a || !b || (a.x===b.x && a.y===b.y))continue;
    for(const part of skiesOf([a,...(trip.via||[]),b])){
      const at=trip.start+Math.max(0,part.share-at0)/Math.max(.001,1-at0)*(trip.arrive-trip.start), key=(trip.turned?'v':'i')+part.realm;
      if(part.share<at0-.02 || at>Math.min(now,trip.arrive) || seen.includes(key))continue;
      seen.push(key);
      const text='Se vio '+(trip.wing==='Grifo'?'un grifo':'un dragón')+' que venía '+ofLand(landName(trip.turned?trip.to:trip.from))+', con rumbo al '+part.heading+'.';
      for(const p of rows)if(p.hero && homeRealm(p.hero)===part.realm && heroHouseOf(p.hero)!==heroHouseOf(row.hero))sendNews(book,p,Math.min(at,now),now,{text});
    }
    if(seen.length>before){const copy=book.edit(row);copy.game.travel={...copy.game.travel,seen};}
  }
}
const flagless=mover=>mover.kind==='viaje' && !mover.army?' No llevaba estandarte.':' No llevaban estandarte.';
const troopOf=key=>key.replace(/(:t|:b)?:\d+$/,'');
function watchTick(rows,book,now,roll){
  const gone=new Set(), stopped=new Set();
  const write=(row,text,due=now)=>sendNews(book,row,due,now,{text});
  const family=house=>rows.filter(p=>p.hero && heroHouseOf(p.hero)===house);
  for(const e of passesBy(rows,now)){
    const {post,mover,leg}=e, point=pointById(post.point), owner=rows.find(p=>p.hero===post.hero), friend=mover.houses.some(house=>knownShip(post.house,house)), place=placeName(post.point);
    if(gone.has(post.id) || stopped.has(mover.key))continue;
    const copy=book.edit(owner);
    copy.game.posts=(copy.game.posts||[]).map(p=>p.id===post.id?{...p,seen:[...(p.seen||[]),e.key].slice(-80)}:p);
    const due=e.at+newsHours(post.house,post.point)*36e5, veiled=['viaje','ayuda'].includes(mover.kind);
    const note=(text,kind='paso')=>sendNews(book,owner,due,now,{note:{id:crypto.randomUUID(),at:Math.round(e.at),point:post.point,post:post.kind,kind,key:e.key,...(mover.kind==='expedicion'?{}:{spot:e.spot}),text}});
    if(post.kind==='vigia' && threat(mover) && !leg.back && !friend){
      const groups=menOf(rows,book,post.point,post);
      if(roll()*100<catchRisk(postCount(groups),mover.load)){
        // Lo tumban antes de avisar: no llega nada y esos hombres se pierden.
        loseMen(book,groups);
        const mine=book.edit(owner);mine.game.posts=mine.game.posts.filter(p=>p.id!==post.id);
        gone.add(post.id);
        continue;
      }
    }
    if(post.kind!=='flota' || post.mode!=='hostil'){
      const told=family(post.house).some(p=>{const {sights=[],mail=[]}=book.row(p.id).game;return sights.some(s=>s.key===e.key) || mail.some(m=>m.note?.key===e.key);}), sender={flota:'Tu flota en ',campamento:'Tu campamento en ',vigia:'Tu vigía en '}[post.kind];
      if(!told)note(passText(e,post.house));
      if(threat(mover) && !leg.back && !friend){
        const aim=mover.war && castleById(leg.to), mine=aim && governs(post.hero,aim.id);
        if(mine){
          const chief=rows.find(p=>p.game?.campaign?.id===mover.war.id), war=chief && book.row(chief.id).game.campaign;
          if(war && (!war.spotted || war.spotted>due+6e4)){
            book.edit(chief).game.campaign={...war,spotted:due};
            for(const p of strongholds(rows,aim.id))if(!war.heroes.includes(p.hero))write(p,'Tus vigías ven un ejército que va hacia '+aim.name+': '+crowdText(mover.load.men)+(mover.load.beasts?', con bestias':'')+'. No llevan estandarte.',due);
          }
        }else if(!told)for(const p of family(post.house))write(p,sender+place+' avisa: '+passText(e,post.house)+flagless(mover),due);
      }else if(veiled && !told && !friend)for(const p of family(post.house))write(p,sender+place+' avisa: '+passText(e,post.house)+flagless(mover),due);
    }
    // Orden de atacar: solo a barcos no registrados, y nunca a un viajero solo.
    if(post.kind!=='flota' || post.mode==='vigila' || !e.wet || friend || mover.back)continue;
    if(!(mover.kind==='expedicion' || (threat(mover) && !leg.back && !mover.muster)) || mover.raid?.turned)continue;
    const groups=menOf(rows,book,post.point,post).filter(({move})=>move.status==='there' || move.arrive<=e.at), force=Math.round(groups.reduce((sum,{row,move})=>sum+seaForce(row,move),0));
    if(!groups.some(({move})=>shipPower(move.units)>0) || !force)continue;
    const near=castleById(point.near).name, realm=landName(homeRealm(post.hero)), about=mover.load.men?' de '+crowdText(mover.load.men):'';
    if(mover.kind==='expedicion' && leg.back){
      // Lo que traen se sabe cuando lleguen a casa, igual que en un asalto.
      const crew=rows.filter(p=>p.hero && book.row(p.id).game.raid?.id===mover.raid.id), raid=crew.length && book.row(crew[0].id).game.raid, key=raid && roadKey(raid,mover.heroes[0]);
      if(!raid || raid.naval?.[key] || rows.some(p=>p.game?.raid?.kind==='ambush' && p.game.raid.target===key && !p.game.raid.turned))continue;
      const naval={...raid.naval,[key]:{post:post.id,point:post.point,hero:post.hero,force,near,realm,at:Math.round(e.at)}};
      for(const p of crew){const other=book.edit(p);other.game.raid={...other.game.raid,naval};}
      const text='Tu flota en '+place+' alcanzó a una expedición'+about+' que volvía por mar. Sabrás el resultado cuando ese grupo llegue a su casa.';
      note(text,'batalla');for(const p of family(post.house))write(p,text);
      continue;
    }
    // La página decide: poder contra poder.
    const armies=mover.kind==='guerra'?(mover.key.startsWith('w')?mover.heroes:[mover.heroes[0]]).map(id=>rows.find(p=>p.hero===id)).filter(Boolean).map(p=>({row:p,move:book.row(p.id).game.moves.find(m=>m.war===mover.war?.id && m.status==='going')})).filter(a=>a.move):[];
    const crew=mover.raid?rows.filter(p=>p.hero && book.row(p.id).game.raid?.id===mover.raid.id):[], raid=crew.length && book.row(crew[0].id).game.raid;
    if(mover.kind==='guerra'?!armies.length || !mover.war:!raid)continue;
    const extra=raid?Object.values(raid.kits||{}).reduce((sum,kit)=>sum+Math.max(0,shipPower(kit.ships)-Math.max(0,...armyUnits.ships.filter(u=>kit.ships?.[u.id]>0).map(u=>u.power))),0):0;
    const guard=Math.max(1,Math.round(raid?raid.power.total+extra:armies.reduce((sum,{row,move})=>sum+seaForce(row,move),0))), won=roll()*100<winChance(force,guard);
    const rate=won?ambushRules.robbed:roll()*victoryLossCap(guard,force)*ambushRules.repelled;
    const {lost,sunk}=bleedFleet(rows,book,post,won?roll()*victoryLossCap(force,guard)*ambushRules.repelled:ambushRules.losses.derrota,e.at);
    if(sunk)gone.add(post.id);
    const what=mover.kind==='guerra'?'un ejército':mover.kind==='asalto'?'un grupo armado':'una expedición', numbers='Eran '+number.format(force)+' de poder contra '+number.format(guard)+'.';
    const ours='Tu flota en '+place+' atacó a '+what+about+'. '+(won?'Ganaron: dieron media vuelta con bajas.':'Perdieron, y siguieron su camino.')+' '+numbers+' Tus bajas: '+lostText(lost)+'.'+(sunk?' Ya no te quedan barcos allí.':'');
    note(ours,'batalla');for(const p of family(post.house))write(p,ours);
    // Los atacados solo saben el lugar más cercano y el reino.
    const theirs=hurt=>'Una flota sin estandarte los atacó cerca de '+near+'. Los barcos eran '+ofLand(realm)+'. '+numbers+' '+(won?'Perdieron y dan media vuelta.':'La rechazaron y siguen su camino.')+' Tus bajas: '+lostText(hurt)+'.';
    if(raid){
      const kits={...raid.kits}, hurt=new Map();
      for(const p of crew)if(kits[p.hero]){const part=woundKit(book.edit(p),kits[p.hero],rate);kits[p.hero]=part.kit;hurt.set(p.id,part);}
      const turned=won?{turned:{at:Math.round(e.at),home:Math.round(e.at+Math.max(6e4,e.at-raid.date)),by:'flota'}}:{};
      for(const p of crew){const other=book.edit(p);other.game.raid={...other.game.raid,kits,...turned};write(p,theirs(hurt.get(p.id)||{units:{},recruits:{}}));}
      if(won)stopped.add(mover.key);
    }else{
      const chief=rows.find(p=>p.game?.campaign?.id===mover.war.id), hurt=armies.map(({row,move})=>({row,move,part:wound(book.edit(row),move.id,rate)}));
      for(const {row,part} of hurt)write(row,theirs(part));
      if(won){
        stopped.add(mover.key);
        for(const {row,move} of hurt)turnBack(book.edit(row),book.row(row.id).game.moves.find(m=>m.id===move.id),e.at);
        // Sin su líder la marcha se deshace; si cae otro, los demás siguen.
        const leads=chief && armies.some(({row})=>row.id===chief.id), war=chief && book.row(chief.id).game.campaign;
        if(leads){
          for(const p of rows)for(const m of book.row(p.id).game?.moves||[])if(m.war===war.id && m.status==='going'){stopped.add(m.id);turnBack(book.edit(p),m,e.at);write(p,'Tu ejército da media vuelta: atacaron en el mar a quien dirigía la marcha.');}
          book.edit(chief).game.campaign=null;
        }else if(war)book.edit(chief).game.campaign={...war,heroes:war.heroes.filter(id=>!armies.some(({row})=>row.hero===id))};
      }
    }
  }
}
// Media vuelta de una expedición: solo antes de llegar. Tarda en volver lo que ya caminó.
const canQuit=(raid,now=Date.now())=>raid?.kind==='tournament'?now<tournamentEnd(raid):raid?.kind==='defense' && (!raid.power || now<raidHome(raid));
const canTurn=(raid,now=Date.now())=>!!raid && (!raid.kind || raid.kind==='ambush' && !raid.sealed) && !raid.waiting && !raid.turned && !!raid.power?.trip && now<raid.date+raid.power.trip.way*36e5;
const turnedRaid=(raid,now)=>({...raid,turned:{at:now,home:now+Math.max(6e4,now-raid.date),by:'orden'}});
const strongholds=(rows,id)=>rows.filter(p=>p.hero && governs(p.hero,id));
// Tamaño aproximado de un ejército visto de lejos.
function hostSize(rows,war){
  let men=0, beasts=0;
  for(const p of rows)for(const m of p.game?.moves||[])if(m.war===war.id){
    for(const [unit,n] of Object.entries(m.units||{}))if(armyUnits.troops.some(u=>u.id===unit) && unit!=='suministros')men+=n;
    for(const g of m.recruits||[])men+=g.count;
    beasts+=(m.beasts||[]).length;
  }
  const step=10**Math.max(1,Math.floor(Math.log10(Math.max(men,1))));
  return {men:men<50?'menos de 50 soldados':'unos '+number.format(Math.round(men/step)*step)+' soldados',beasts:beasts>0};
}
function mapChanges(rows,input,book,now){
  const {edit,out}=book, actor=rows.find(p=>p.id===input.player), hero=actor.hero, own=heroHouseOf(hero), me=edit(actor), action=input.action;
  const letter=(id,text)=>{const row=rows.find(p=>p.hero===id);if(row){const copy=edit(row);copy.game=ravenTo(copy.game,text);}};
  const postHere=id=>pointById(id) && allPosts(rows).filter(p=>p.point===id && mansPost(hero,p)).sort((a,b)=>(b.house===own)-(a.house===own))[0];
  const mySpot=id=>{const post=postHere(id), spot=castleById(id)||(post && pointById(id));ensurePlayer(!post || !['campamento','trampa'].includes(post.kind) || now>=post.ready,(post?.kind==='trampa'?'Ese punto':'Ese campamento')+' todavía se está preparando.');ensurePlayer(spot && (post || governs(hero,spot.id)),'Ese lugar no es tuyo.');return spot;};
  // Lo que se deja en cada sitio: al vigía van pocos hombres, a la flota nada sin barcos y al campamento lo que se quiera.
  const garrison=(kind,point,kit,post=null)=>{
    const wants=kind==='vigia'?{...kit,siege:{},ships:{}}:kind==='flota'?{...kit,siege:{}}:kind==='campamento' || (kind==='trampa' && !pointById(point)?.sea)?{...kit,ships:{}}:kit;
    const units=kitUnits(wants), beasts=readBeasts(actor,{beasts:wants?.beasts},true), recruits=kitRecruits(me,wants), here=menOf(rows,book,point,post||{kind,point,hero,house:own}), load={units,beasts,recruits};
    if(kind==='vigia'){
      ensurePlayer(!units.suministros,'El vigía no necesita suministros: solo hombres.');
      const crew=[...here,{move:load}], giants=[...recruits.map(g=>g.species),...beasts.map(id=>stableOf(hero,actor.game).find(entry=>entry.id===id)?.species)].includes('Gigante norteño');
      ensurePlayer(!giants,'Los gigantes no pueden ir a un vigía: se ven desde lejos.');
      ensurePlayer(postCount(crew)<=postRules.men,'En un vigía caben '+postRules.men+' como máximo, entre soldados, reclutables y bestias.');
      ensurePlayer(!postCount([{move:load}]) || soldiersIn(crew)>0,'En un vigía tiene que ir al menos un soldado.');
    }
    if(kind==='flota')ensurePlayer([load,...here.map(({move})=>move)].some(m=>armyUnits.ships.some(u=>m.units?.[u.id]>0)),'La flota necesita al menos un barco.');
    return load;
  };
  const station=(point,realm,load,arrive,way)=>{me.game.moves=[...me.game.moves,{id:crypto.randomUUID(),kind:'guard',status:arrive>now?'going':'there',person:false,...load,gold:0,gift:false,house:own,realm,castle:point,start:now,arrive,way}];};
  const calm=id=>ensurePlayer(!besieged(rows,id,now),'El enemigo ya está a las puertas. Ahora no se puede cambiar.');
  if(action==='guard'){
    const spot=mySpot(input.castle), post=postHere(input.castle);
    ensurePlayer(!settings.page?.paused,'El staff ha pausado las salidas.');
    calm(spot.id);
    if(post?.lost){findLost(rows,book,post,actor);return out();}
    ensurePlayer((actor.game.moves||[]).filter(m=>m.kind==='guard').length<marchRules.guards,'Tienes demasiados grupos repartidos. Retira alguno antes.');
    const load=garrison(post?.kind,spot.id,input.kit,post), way=guardHours(hero,spot.id);
    ensurePlayer(loadedMove(load),'Elige qué vas a dejar.');
    openWay({from:castleOfHouse(own).id,to:spot.id});
    station(spot.id,spot.realm,load,now+way*36e5,way);
    return out();
  }
  if(action==='unguard'){
    const move=me.game.moves.find(m=>m.id===input.move && m.kind==='guard' && m.status!=='back');
    ensurePlayer(move,'Esas tropas ya no están allí.');
    if(move.lost){const post=allPosts(rows).find(p=>p.id===move.lost);if(post){findLost(rows,book,post,actor);return out();}}
    const here=postHere(move.castle);
    if(here?.kind==='vigia'){
      const rest=menOf(rows,book,move.castle,here).filter(({move:m})=>m.id!==move.id);
      ensurePlayer(!rest.length || soldiersIn(rest)>0,'Tiene que quedar al menos un soldado. Si quieres sacarlos a todos, quita el vigía.');
    }
    if(move.status==='there')calm(move.castle);
    openWay({from:move.castle,to:move.castle});
    if(move.way)turnBack(me,move,now);else dropMove(me,move);
    // Un vigía o una flota sin nadie se levanta solo.
    const left=postsOf(rows).find(p=>p.point===move.castle && p.house===own && !['campamento','trampa'].includes(p.kind));
    if(left && !menOf(rows,book,move.castle,left).length){const copy=edit(rows.find(p=>p.hero===left.hero));copy.game.posts=(copy.game.posts||[]).filter(p=>p.id!==left.id);}
    return out();
  }
  if(action==='savePlan'){
    const trap=postHere(input.castle), castle=castleById(input.castle)||(trap?.kind==='trampa'?pointById(input.castle):null), plan=cleanPlan(input.plan);
    ensurePlayer(castle && governs(hero,castle.id),'Ese lugar no es tuyo.');
    calm(castle.id);
    ensurePlayer(plan.points.length,'Escribe primero tu defensa.');
    me.game.plans={...me.game.plans,[castle.id]:{layout:cleanText(input.layout,planRules.layout),orders:cleanText(input.orders,planRules.orders),...plan,at:now}};
    return out();
  }
  if(action==='post'){
    const kind=input.kind, point=pointById(input.point), all=allPosts(rows), watch=kind==='vigia', trap=kind==='trampa';
    ensurePlayer(typeof kind==='string' && Object.hasOwn(postNames,kind),'Elige qué quieres poner.');
    const fleet=kind==='flota';
    if(fleet)ensurePlayer(point?.sea && point.realm===homeRealm(hero),'Elige un punto de mar de tu reino.');
    else if(trap)ensurePlayer(point && governs(hero,point.id),'Ese lugar no está en tus tierras.');
    else ensurePlayer(point && !point.sea && (watch || governs(hero,point.id)),watch?'Elige un punto de un camino.':'Ese camino no pasa por tus tierras.');
    ensurePlayer(!watch || all.filter(p=>p.house===own && p.kind===kind && pointById(p.point)?.realm===point.realm).length<postRules[kind],'Tu casa ya tiene sus '+postRules[kind]+' vigías en '+landName(point.realm)+'.');
    ensurePlayer(!watch || !all.some(p=>p.point===point.id && p.kind==='vigia' && !p.lost && p.house!==own && knownShip(p.house,own)),'Ese sitio ya lo vigila una casa amiga.');
    ensurePlayer(watch || all.filter(p=>p.house===own && p.kind===kind).length<postRules[kind],'Tu casa ya tiene sus '+postRules[kind]+{vigia:' vigías.',campamento:' campamentos.',flota:' flotas.',trampa:' puntos trampa.'}[kind]);
    ensurePlayer(!all.some(p=>p.point===point.id && (fleet || knowsPost(hero,p))),'Ese sitio ya está ocupado.');
    ensurePlayer(!fleet || (typeof input.mode==='string' && Object.hasOwn(fleetModes,input.mode)),'Elige qué orden le das a la flota.');
    ensurePlayer(!settings.page?.paused,'El staff ha pausado las salidas.');
    ensurePlayer((actor.game.moves||[]).filter(m=>m.kind==='guard').length<marchRules.guards,'Tienes demasiados grupos repartidos. Retira alguno antes.');
    const load=garrison(kind,point.id,input.kit), full=loadedMove(load), way=guardHours(hero,point.id), arrive=now+Math.max(postRules.hours,way)*36e5;
    ensurePlayer(full || kind==='campamento' || trap,'Elige a los hombres del vigía.');
    me.game.posts=[...(me.game.posts||[]),{id:crypto.randomUUID(),kind,point:point.id,at:now,ready:kind==='campamento' || trap?now+postRules.hours*36e5:arrive,...(fleet?{mode:input.mode}:{})}];
    if(full)station(point.id,point.realm,load,arrive,way);
    return out();
  }
  if(action==='fleetMode'){
    const post=postsOf(rows).find(p=>p.id===input.post);
    ensurePlayer(['flota','campamento'].includes(post?.kind) && (post.house===own || kingOver(hero,post.house)),'Ese puesto no es tuyo.');
    ensurePlayer(typeof input.mode==='string' && Object.hasOwn(post.kind==='flota'?fleetModes:campModes,input.mode),'Elige qué orden le das.');
    const copy=edit(rows.find(p=>p.hero===post.hero));
    copy.game.posts=(copy.game.posts||[]).map(p=>p.id===post.id?{...p,mode:input.mode}:p);
    return out();
  }
  if(action==='unpost'){
    const post=allPosts(rows).find(p=>p.id===input.post);
    ensurePlayer(post && (post.house===own || kingOver(hero,post.house)),'Ese puesto no es tuyo.');
    if(post.lost){findLost(rows,book,post,actor);return out();}
    if(post.kind==='trampa'){calm(post.point);delete me.game.plans?.[post.point];}
    // Quienes estaban allí vuelven a casa.
    for(const {row,move} of menOf(rows,book,post.point,post)){if(move.way)turnBack(edit(row),move,now);else dropMove(edit(row),move);}
    const copy=edit(rows.find(p=>p.hero===post.hero));
    copy.game.posts=(copy.game.posts||[]).filter(p=>p.id!==post.id);
    return out();
  }
  // Pagar las trampas de un punto. Las que ya están pagadas no se cobran otra vez.
  if(action==='armTrap'){
    const post=postsOf(rows).find(p=>p.id===input.post), point=post && pointById(post.point), kinds=[...new Set(Array.isArray(input.kinds)?input.kinds:[])];
    ensurePlayer(post?.kind==='trampa' && (post.house===own || kingOver(hero,post.house)),'Ese punto trampa no es tuyo.');
    calm(post.point);
    ensurePlayer(kinds.every(k=>typeof k==='string' && Object.hasOwn(trapKinds,k) && !!trapKinds[k].sea===!!point.sea),'Esa trampa no sirve en ese lugar.');
    ensurePlayer(kinds.length<=trapRules.max,'Caben '+trapRules.max+' trampas como máximo.');
    const had=post.arm||[], fresh=kinds.filter(k=>!had.some(a=>a.kind===k)), price=fresh.reduce((n,k)=>n+trapKinds[k].price,0);
    ensurePlayer(me.game.bag.gold>=price,'Te falta oro: prepararlas cuesta '+number.format(price)+'.');
    me.game.bag.gold-=price;
    const copy=edit(rows.find(p=>p.hero===post.hero)), name=input.name===undefined?post.name||'':cleanText(input.name,trapRules.name).replace(/\n/g,' ');
    copy.game.posts=(copy.game.posts||[]).map(p=>p.id===post.id?{...p,name,arm:[...had.filter(a=>kinds.includes(a.kind)),...fresh.map(kind=>({kind,ready:Math.max(p.ready,now+trapRules.hours*36e5)}))]}:p);
    return out();
  }
  // Mirar un vigía de tu casa. Si se lo quitaron, aquí se sabe.
  if(action==='checkPost'){
    const post=allPosts(rows).find(p=>p.id===input.post);
    ensurePlayer(post?.house===own,'Ese puesto ya no está.');
    if(post.lost)findLost(rows,book,post,actor);
    return out();
  }
  if(action==='saveRoute'){
    const seat=castleOfHouse(own), goal=castleById(input.to), mode=input.mode, routes=routesOf(me.game), via=Array.isArray(input.via)?input.via.map(p=>({x:Math.round(Number(p?.x)),y:Math.round(Number(p?.y))})):[];
    ensurePlayer(goal && goal.id!==seat.id,'Elige a qué ciudad va el camino.');
    ensurePlayer(typeof mode==='string' && Object.hasOwn(tripModes,mode),'Elige cómo se recorre el camino.');
    ensurePlayer(via.length>=1,'Toca el mapa para marcar por dónde pasa el camino.');
    ensurePlayer(via.length<=routeRules.stops,'Un camino lleva como máximo '+routeRules.stops+' puntos.');
    ensurePlayer(via.every(p=>Number.isFinite(p.x) && Number.isFinite(p.y) && stopFits(p,mode)),mode==='barco'?'En barco los puntos tienen que estar en el mar.':mode==='volar'?'Uno de los puntos está fuera del mapa.':'A pie y a caballo los puntos tienen que estar en tierra.');
    ensurePlayer(routes.filter(r=>castleById(r.to)?.realm===goal.realm).length<routeRules.realm,'Ya tienes '+routeRules.realm+' caminos hacia '+landName(goal.realm)+'. Borra uno antes.');
    me.game.routes=[...routes,{id:crypto.randomUUID(),from:seat.id,to:goal.id,mode,via,name:cleanText(input.name,24),at:now}];
    return out();
  }
  if(action==='dropRoute'){
    ensurePlayer(routesOf(me.game).some(r=>r.id===input.route),'Ese camino ya no está.');
    me.game.routes=routesOf(me.game).filter(r=>r.id!==input.route);
    return out();
  }
  if(action==='spy'){
    const castle=castleById(input.castle);
    ensurePlayer(castle && !governs(hero,castle.id) && castle.house!==own,'Elige el castillo de otra casa.');
    ensurePlayer(!areAllies(own,castle.house),'La Casa '+castle.house+' es tu aliada. No la puedes espiar.');
    ensurePlayer(rows.some(p=>p.hero && heroHouseOf(p.hero)===castle.house),'Esa casa no tiene jugadores.');
    ensurePlayer(!(actor.game.spies||[]).length,'Tu espía todavía no ha vuelto.');
    const way=spyHours(hero,castle.id), arrive=now+way*36e5, leave=arrive+spyRules.stay*36e5;
    me.game.spies=[{id:crypto.randomUUID(),castle:castle.id,start:now,arrive,leave,home:leave+way*36e5,way}];
    return out();
  }
  if(action==='askTribute'){
    const row=rows.find(p=>p.hero===input.to), gold=input.gold??0, units=kitUnits({troops:input.wish});
    ensurePlayer(row && lordOver(hero,heroHouseOf(row.hero)),'Solo puedes pedir recursos a tus vasallos.');
    ensurePlayer(Number.isInteger(gold) && gold>=0 && gold<=1e9,'Revisa el oro que pides.');
    ensurePlayer(gold || Object.keys(units).length,'Elige qué vas a pedir.');
    ensurePlayer(!(me.game.requests||[]).some(r=>r.to===row.hero),'Ya le pediste algo. Espera su respuesta o retíralo.');
    me.game.requests=[...(me.game.requests||[]),{id:crypto.randomUUID(),to:row.hero,gold,units,at:now}];
    letter(row.hero,findHero(hero).name+' te pide '+wishText({gold,units})+'. Respóndele en Estado del reino.');
    return out();
  }
  const asked=rows.flatMap(p=>(p.hero && p.game?.requests||[]).map(r=>({...r,by:p.hero}))).find(r=>r.id===input.request);
  ensurePlayer(asked && [asked.by,asked.to].includes(hero),'Ese pedido ya no existe.');
  const clear=()=>{const copy=edit(rows.find(p=>p.hero===asked.by));copy.game.requests=(copy.game.requests||[]).filter(r=>r.id!==asked.id);};
  if(action==='dropTribute'){ensurePlayer(asked.by===hero,'Ese pedido no es tuyo.');clear();return out();}
  ensurePlayer(asked.to===hero,'Ese pedido no es para ti.');
  clear();
  if(input.accept!==true){letter(asked.by,findHero(hero).name+' se negó a enviarte '+wishText(asked)+'.');return out();}
  const units=kitUnits(input.kit), house=heroHouseOf(asked.by), way=aidHours(hero,house);
  ensurePlayer(everyUnit.every(u=>(units[u.id]||0)===(asked.units[u.id]||0)),'El envío no coincide con lo que te piden.');
  ensurePlayer(asked.gold<=me.game.bag.gold,'No tienes tanto oro.');
  ensurePlayer((actor.game.moves||[]).filter(m=>m.kind!=='guard').length<marchRules.moves,'Tienes demasiadas marchas a la vez. Espera a que vuelva alguna.');
  me.game=ledgerOf(me.game,units,-1);
  me.game.bag.gold-=asked.gold;
  me.game.moves=[...me.game.moves,{id:crypto.randomUUID(),kind:'aid',status:'going',person:false,units,beasts:[],recruits:[],gold:asked.gold,gift:Object.keys(units).length>0,house,realm:landOfHouse(house),to:asked.by,start:now,arrive:now+way*36e5,way}];
  letter(asked.by,findHero(hero).name+' aceptó tu pedido: '+wishText(asked)+' van de camino.');
  return out();
}
const wishText=({gold,units})=>[gold?number.format(gold)+' de oro':'',unitList(units)].filter(Boolean).join(', ');
const spyHours=(heroId,id)=>travelHours(heroId,{},castleOfHouse(heroHouseOf(heroId)).id,id,'caballo');
const watchersOf=(rows,id,now)=>postsOf(rows).filter(p=>p.kind==='vigia' && now>=p.ready && governs(p.hero,id) && Math.hypot(pointById(p.point)?.x-castleById(id)?.x,pointById(p.point)?.y-castleById(id)?.y)<=postRules.sight);
// Lo que cuenta un espía que volvió: parte de lo que hay, y sin cifras exactas.
function spyReport(rows,id,roll){
  const g=garrisonOf(rows,id), lines=[], sees=()=>roll()<.75, about=n=>{const seen=n*(.85+roll()*.3), step=10**Math.max(0,Math.floor(Math.log10(Math.max(seen,1)))-1);return Math.max(1,Math.round(seen/step)*step);};
  for(const unit of everyUnit)if(g.units[unit.id]>0 && sees()){const some=about(g.units[unit.id]);lines.push('Unos '+unitCount(unit,some)+'.');}
  for(const [species,n] of Object.entries(g.recruits))if(n>0 && sees()){const some=about(n);lines.push('Unos '+recruitLabel(species,some)+'.');}
  for(const {species} of g.beasts)if(sees())lines.push('Una bestia: '+species.toLowerCase()+'.');
  if(castleById(id)?.minor)lines.unshift('La casa '+keeperOf(castleById(id))+' tiene allí unos '+number.format(about(ownGuards(castleById(id))))+' hombres suyos.');
  if(!g.groups.length)lines.push(castleById(id)?.minor?'No vio tropas de otra casa.':'No vio guarnición.');else if(!lines.length)lines.push('Hay guarnición, pero no pudo contarla.');
  const plan=planOf(rows,id), pick=list=>list[Math.min(list.length-1,Math.floor(roll()*list.length))];
  if(plan?.points.length){const point=pick(plan.points);lines.push('Oyó parte de la defensa: '+(point.place?point.place+': ':'')+point.text);}
  if(plan?.open.length && roll()<.5)lines.push('Cree que esto está sin cubrir: '+pick(plan.open)+'.');
  if(postsOf(rows).some(p=>p.kind==='campamento' && pointById(p.point)?.near===id) && roll()<.5)lines.push('Vio humo de un campamento cerca del castillo.');
  return lines;
}
function spyTrap(rows,id,now,roll){
  const castle=castleById(id), list=postsOf(rows).filter(p=>p.kind==='trampa' && now>=p.ready && pointById(p.point) && (p.house===castle.house || pointById(p.point).near===id));
  return list.length && 1+Math.floor(roll()*20)>=trapRules.crit?list[Math.min(list.length-1,Math.floor(roll()*list.length))]:null;
}
function mapTick(rows,book,now){
  const roll=()=>crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;
  for(const row of rows)if(row.hero)for(const spy of row.game?.spies||[]){
    const castle=castleById(spy.castle), end=()=>{const copy=book.edit(row);copy.game.spies=(copy.game.spies||[]).filter(s=>s.id!==spy.id);return copy;};
    if(!castle){end();continue;}
    let inside=!!spy.inside;
    if(!inside && now>=spy.arrive){
      const risk=Math.min(spyRules.high,Math.max(spyRules.low,spyRules.risk+spyRules.watch*Math.min(2,watchersOf(rows,castle.id,spy.arrive).length)-(findHero(row.hero).cls==='Pícaro'?spyRules.rogue:0)));
      if(roll()*100<risk){
        const copy=end();
        copy.game=ravenTo(copy.game,'Descubrieron a tu espía en '+castle.name+'. No volverá.');
        // No dijo quién lo mandaba: solo se sabe de qué reino venía.
        for(const p of strongholds(rows,castle.id)){const other=book.edit(p);other.game=ravenTo(other.game,'Atraparon a un espía en '+castle.name+'. No dijo quién lo mandó, pero venía de '+landName(homeRealm(row.hero))+'.');}
        continue;
      }
      inside=true;
      const copy=book.edit(row);copy.game.spies=copy.game.spies.map(s=>s.id===spy.id?{...s,inside:true}:s);
    }
    if(inside && now>=spy.home){
      const copy=end();
      const old=(copy.game.reports||[]).find(r=>r.castle===castle.id)?.trap, trap=spyTrap(rows,castle.id,spy.leave,roll)?.point||(postsOf(rows).some(p=>p.kind==='trampa' && p.point===old)?old:null);
      copy.game.reports=[...(copy.game.reports||[]).filter(r=>r.castle!==castle.id),{castle:castle.id,at:spy.leave,lines:[...spyReport(rows,castle.id,roll),...(trap?['¡Descubrió algo! Hay gente escondida en '+placeName(trap)+': preparan una emboscada.']:[])],...(trap?{trap}:{})}].slice(-spyRules.reports);
      copy.game=ravenTo(copy.game,'Tu espía volvió de '+castle.name+'. Toca ese castillo en el Mapa para leer lo que vio.');
    }
  }
  mailTick(rows,book,now);
  postTick(rows,book,now,roll);
  skyTick(rows,book,now);
  watchTick(rows.map(row=>book.row(row.id)),book,now,roll);
  sackTick(rows,book,now);
  refreshSky(rows.map(row=>book.row(row.id)),now);
  eventTick(rows,book,now,roll);
  warTick(rows,book,now);
}
// Compensación única: solo cuenta para lo que salió antes de esta hora (27 de diciembre, 3:03 a. m. de Panamá).
const sureWin={before:Date.UTC(2026,11,27,8,3),over:75};
function marchTick(rows,now=Date.now()){
  readBonds(rows);
  const book=ledgerBook(rows), {edit}=book;
  weddingTick(rows,book,now);
  mapTick(rows,book,now);
  for(const row of rows){
    if(!row.hero || !findHero(row.hero))continue;
    const strays=(row.game.moves||[]).filter(m=>m.kind==='guard' && m.status!=='back' && castleById(m.castle) && !governs(row.hero,m.castle));
    if(strays.length){
      const copy=edit(row);
      for(const m of strays){turnBack(copy,m,now);}
      copy.game=ravenTo(copy.game,'Tus tropas vuelven de '+[...new Set(strays.map(m=>castleById(m.castle).name))].join(' y ')+': ahora ese lugar sirve a otra casa.');
    }
    // Quien empezó con un arma de calidad 3 la cambia por una épica cuando esté en casa.
    if(row.game.starter?.arma===true && !row.game.raid){
      const copy=edit(row), old='Arma de calidad 3';
      copy.game.starter={...copy.game.starter,arma:'epica'};
      if(!valyrianArms.has(row.hero)){
        const gear={...copy.game.bag.gear}, best=starterGear(row.hero).arma;
        gear[best]=(gear[best]||0)+1;
        if(gear[old]>0 && !--gear[old])delete gear[old];
        copy.game.bag.gear=gear;
        const worn=copy.game.equipped?.arma;
        if(!worn || worn===old)copy.game.equipped={...copy.game.equipped,arma:best};
      }
    }
    if(lateArms.includes(row.hero)){
      const mine=book.row(row.id).game;
      if(mine.starter?.arma && mine.starter.arma!=='pseudo' && !mine.raid){
        const copy=edit(row), best='Arma pseudo valyria', gear={...copy.game.bag.gear}, worn=copy.game.equipped?.arma;
        const has=valyrianBlade.test(worn||'') || [gear,...Object.values(copy.game.coffers||{}).map(bag=>bag?.gear||{})].some(all=>Object.entries(all).some(([name,n])=>n>0 && valyrianBlade.test(name)));
        copy.game.starter={...copy.game.starter,arma:'pseudo'};
        if(!has){
          const old=/^Arma de calidad [34]$/.test(worn||'')?worn:'Arma de calidad 4', edge=copy.game.edge?.[old];
          gear[best]=(gear[best]||0)+1;
          const swapped=gear[old]>0;
          if(swapped && !--gear[old]){
            delete gear[old];
            if(edge){const {[old]:gone,...rest}=copy.game.edge;copy.game.edge={...rest,[best]:edge};}
          }
          copy.game.bag={...copy.game.bag,gear};
          const wear=!worn || worn===old || gearPercent(worn)<gearPercent(best);
          if(wear)copy.game.equipped={...copy.game.equipped,arma:best};
          copy.game=ravenTo(copy.game,'Recibiste un arma pseudo valyria por gobernar tu casa.'+(swapped?' Reemplaza a tu '+old.toLowerCase()+(wear?' y ya la llevas puesta.':'.'):wear?' Ya la llevas puesta.':''));
        }
      }
    }
    const running=row.game.raid;
    if(running?.power && !running.waiting && !running.turned && !running.result && !running.power.sure && (!running.kind || running.kind==='defense') && running.date<sureWin.before && running.power.chance>sureWin.over){
      const copy=edit(row);
      copy.game.raid={...copy.game.raid,power:{...copy.game.raid.power,chance:100,sure:true}};
    }
    // Bestias que cambiaron de nombre: quien ya tenía una la conserva con su nivel.
    for(const [old,name] of Object.entries(renamedBeasts)){
      const now=book.row(row.id), rename=bag=>{
        if(!bag?.beasts?.[old])return bag;
        const {[old]:count,...beasts}=bag.beasts;
        return {...bag,beasts:{...beasts,[name]:(beasts[name]||0)+count}};
      };
      if(!now.game.bag?.beasts?.[old] && !Object.values(now.game.coffers||{}).some(bag=>bag?.beasts?.[old]) && !(now.game.stable||[]).some(entry=>entry.species===old))continue;
      const copy=edit(row);
      copy.game.bag=rename(copy.game.bag);
      if(copy.game.coffers)copy.game.coffers=Object.fromEntries(Object.entries(copy.game.coffers).map(([house,bag])=>[house,rename(bag)]));
      if(copy.game.stable)copy.game.stable=copy.game.stable.map(entry=>entry.species===old?{...entry,species:name,name:entry.name===old?name:entry.name}:entry);
    }
    // Vhaella ya tenía a Saelith: el segundo dragón que recibió se retira una sola vez.
    if(row.hero==='vhaella-belaerys' && !row.game.oneDragon){
      const now=book.row(row.id), [extra]=(now.game.stable||[]).filter(entry=>!entry.signature && entry.species==='Dragón valyrio').sort((a,b)=>a.level-b.level||a.xp-b.xp);
      if(!extra || !beastMarching(now,extra.id) && !kitBeasts(now.game.raid?.kits?.[now.hero]).includes(extra.id)){
        const copy=edit(row);
        copy.game.oneDragon=true;
        if(extra){
          copy.game.stable=copy.game.stable.filter(entry=>entry.id!==extra.id);
          copy.game=ravenTo(copy.game,'Tenías dos dragones por error. Se quedó solo Saelith.');
        }
      }
    }
    for(const {id,species,once} of giftsFor(row.hero))if(!(book.row(row.id).game.given||[]).includes(id)){
      const copy=edit(row);
      copy.game.given=[...(copy.game.given||[]),id];
      if(once && ownsBeast(copy,species))continue;
      copy.game.gifts=[...(copy.game.gifts||[]),{id:crypto.randomUUID(),at:Date.now(),species,level:1,xp:0,stats:{}}];
      copy.game=ravenTo(copy.game,'Recibiste una bestia: '+species+'. Ábrela en Equipo y bestias y ponle nombre.');
    }
    // El último resultado también usa el nombre nuevo de la bestia.
    if(book.row(row.id).game.receipt?.beasts?.some(name=>Object.hasOwn(renamedBeasts,name))){
      const copy=edit(row);
      copy.game.receipt={...copy.game.receipt,beasts:copy.game.receipt.beasts.map(name=>renamedBeasts[name]||name)};
    }
    // Los reclutas ganados o comprados pasan solos al establo: se eligen al preparar la marcha.
    const fresh=recruitNames.filter(name=>row.game.bag?.beasts?.[name]>0);
    if(fresh.length){
      const copy=edit(row), beasts={...copy.game.bag.beasts};
      const extra=takeRecruits(copy,fresh.map(species=>({species,count:beasts[species],xp:0})));
      if(extra.length)copy.game=ravenTo(copy.game,'No caben más de '+recruitRules.limit+' tropas mágicas en tu ejército. Se marcharon: '+extraText(extra)+'.');
      for(const species of fresh)delete beasts[species];
      copy.game.bag={...copy.game.bag,beasts};
    }
    if(looseRecruits(book.row(row.id).game.stable)){
      const mine=book.row(row.id).game, away=mine.raid?.kits?.[row.hero]?.recruits||{}, joined=joinRecruits(mine.stable,id=>away[id]>0);
      if(joined.length<mine.stable.length)edit(row).game.stable=joined;
    }
    const gifts=Object.entries(starterGear(row.hero)).filter(([slot])=>!row.game.starter?.[slot]);
    // Si está fuera, lo recibe al volver para que lo lleve puesto.
    if(gifts.length && !row.game.raid){
      const copy=edit(row);
      for(const [slot,item] of gifts){
        copy.game.bag.gear={...copy.game.bag.gear,[item]:(copy.game.bag.gear[item]||0)+1};
        if(!copy.game.equipped?.[slot] && !copy.game.raid)copy.game.equipped={...copy.game.equipped,[slot]:item};
      }
      copy.game.starter={...copy.game.starter,...Object.fromEntries(gifts.map(([slot])=>[slot,slot==='arma'?(lateArms.includes(row.hero)?'pseudo':'epica'):true]))};
    }
    // Una expedición que dio media vuelta termina al llegar a casa, sin premio ni descanso.
    const turned=book.row(row.id).game.raid?.turned;
    if(turned && now>=turned.home){
      const copy=edit(row), {destination,kind}=copy.game.raid;
      copy.game.raid=null;
      copy.game=ravenTo(copy.game,turned.by==='flota'?'Tu grupo volvió a casa después del ataque en el mar.':kind==='ambush'?'Tus tropas volvieron a casa sin atacar a nadie. No perdiste a ningún hombre.':'Tu grupo volvió a casa sin llegar a '+destination+'. No cuenta para el descanso.');
    }
    const trip=row.game.travel;
    if(trip && now>=trip.arrive){
      const copy=edit(row), home=homeRealm(row.hero);
      copy.game.travel=null;
      if(copy.game.raid?.id===trip.id)copy.game.raid=null;
      delete copy.game.army;
      if(trip.castle && trip.castle!==seatFor(trip.to,row.hero).id)copy.game.castle=trip.castle;else delete copy.game.castle;
      if(trip.to===home)delete copy.game.place;
      else{copy.game.place=trip.to;if(trip.army)copy.game.army=true;}
      // Los demás jugadores de ese reino se enteran de la visita.
      if(trip.to!==home && trip.to!==trip.from && !trip.turned)for(const other of rows)if(other.id!==row.id && other.hero && homeRealm(other.hero)===trip.to){
        const guest=edit(other);
        guest.game=ravenTo(guest.game,findHero(row.hero).name+' (Casa '+heroHouseOf(row.hero)+') llegó '+(trip.army?'con su ejército ':'de visita ')+toLand(trip.to)+(castleById(trip.castle)?' ('+spotName(trip.castle)+')':'')+'.');
      }
    }
    const war=row.game.campaign;
    if(war && !war.waiting){
      if(now>=war.arrive+marchRules.warDays*864e5){
        for(const id of war.heroes){
          const other=rows.find(p=>p.hero===id), move=other && book.row(other.id).game.moves?.find(m=>m.war===war.id && m.status!=='back');
          if(move)turnBack(edit(other),move,war.arrive+marchRules.warDays*864e5);
        }
        edit(row).game.campaign=null;
      }else if(now>=war.arrive && !war.told){
        edit(row).game.campaign={...war,told:true};
        for(const other of rows)if(other.hero && landOfHouse(heroHouseOf(other.hero))===war.realm && !war.heroes.includes(other.hero)){
          const copy=edit(other);
          copy.game=ravenTo(copy.game,'Los soldados han llegado. '+landName(war.realm)+' está en guerra.');
        }
      }
    }
    for(const move of book.row(row.id).game.moves||[]){
      if(move.kind==='front' || move.kind==='event')continue;
      const current=()=>book.row(row.id).game.moves.find(m=>m.id===move.id);
      if(current()?.status==='going' && now>=move.arrive){
        const copy=edit(row);
        if(move.kind==='war')setMove(copy,move.id,{status:'there'});
        else if(move.kind==='guard'){setMove(copy,move.id,{status:'there'});const kind=pointById(move.castle) && book.row(row.id).game.posts?.find(p=>p.point===move.castle)?.kind;if(!move.lost && !move.told)sendNews(book,row,move.arrive+newsHours(heroHouseOf(row.hero),move.castle)*36e5,now,{text:(kind==='vigia'?'Tu vigía ya está en su puesto, en ':kind==='flota'?'Tu flota ya está en ':'Tus tropas llegaron a ')+(kind==='campamento' || !kind?spotName(move.castle):placeName(move.castle))+'.'});}
        else{
          const target=rows.find(p=>p.hero===move.to), load=loadList(move,row), cargo=[load,move.gold?number.format(move.gold)+' de oro':''].filter(Boolean).join(' y ');
          const sender=findHero(row.hero).name+' (Casa '+heroHouseOf(row.hero)+')';
          if(target && (move.gift || move.gold)){
            const other=edit(target);
            if(move.gift){
              other.game=ledgerOf(other.game,move.units,1);
              const extra=takeRecruits(other,move.recruits||[]);
              // Las que ya no caben regresan con quien las mandó.
              if(extra.length){stableRecruits(copy,extra);copy.game=ravenTo(copy.game,findHero(target.hero).name+' ya no tenía sitio. Volvieron contigo: '+extraText(extra)+'.');}
            }
            other.game.bag={...other.game.bag,gold:other.game.bag.gold+move.gold};
          }
          for(const mate of rows.filter(p=>p.id!==row.id && p.hero && heroHouseOf(p.hero)===move.house)){
            if((move.gift || !load) && mate.hero!==move.to && !move.person)continue;
            const other=edit(mate);
            other.game=ravenTo(other.game,(cargo?'Llegaron '+cargo+' de '+sender+(load?move.gift?move.beasts?.length?'. Las bestias van en préstamo y lo demás es un regalo':', de regalo':', en préstamo':''):'Llegó '+sender)+(cargo && move.person?'. Vino en persona':'')+'.');
          }
          copy.game=ravenTo(copy.game,'Tu envío llegó a la Casa '+move.house+'.');
          // Las bestias del establo siempre van prestadas, aunque lo demás sea un regalo.
          const left={units:move.gift?{}:move.units,recruits:move.gift?[]:move.recruits||[],beasts:move.beasts||[]}, stays=loadedMove(left);
          setMove(copy,move.id,{...left,gold:0,gift:false,status:'there'});
          if(!move.person && !stays)dropMove(copy,move);
          // Quien solo escolta un regalo vuelve en cuanto lo entrega.
          else if(move.person && !stays)setMove(copy,move.id,{status:'back',home:move.arrive+move.way*36e5,fought:false});
        }
      }
      if(current()?.status==='back' && now>=current().home)dropMove(edit(row),move);
    }
  }
  return book.out();
}
// Aplica primero lo pendiente, luego la acción y al final lo que haya vencido.
function withMarches(rows,input,act){
  const merge=(list,changes)=>list.map(row=>changes.find(c=>c.id===row.id)||row);
  const all=new Map(), keep=changes=>{for(const row of changes)all.set(row.id,row);return changes;};
  const before=rows.find(p=>p.id===input.player), first=merge(rows,keep(marchTick(rows)));
  readBonds(first);
  const after=first.find(p=>p.id===input.player);
  const next=before && after!==before && input.revision===before.revision?{...input,revision:after.revision}:input;
  const second=merge(first,keep(act(first,next)));
  keep(marchTick(second));
  return [...all.values()];
}
// Lo que ve cada jugador. Una invasión en camino no dice de qué casa es ni contra cuál va.
// Qué falta para empezar la boda. Vacío si ya se puede.
function weddingReady(o,rows){
  const land=homeRealm(o.to);
  for(const id of [o.by,o.to]){
    const p=rows.find(row=>row.hero===id);
    if(!p)return 'Falta uno de los dos.';
    if(p.game.travel || placeOf(p)!==land)return findHero(id).name+' tiene que estar en '+landName(land)+'.';
    if(p.game.raid)return findHero(id).name+' tiene otra actividad en curso.';
  }
  return '';
}
// Viajes y envíos de ayuda: solo los ve la casa de quien va. Una invasión, solo quienes van en ella.
function roadsView(hero,rows,now=Date.now()){
  const out=[], part=value=>Math.min(1,Math.max(0,value||0));
  const ours=new Set(rows.map(p=>p.game?.campaign).filter(w=>w?.heroes.includes(hero)).map(w=>w.id));
  // Quien va o vuelve de un campamento no delata dónde está: los demás ven el castillo más cercano.
  const shown=(id,p)=>{const point=pointById(id);return !point || (hero && (heroHouseOf(p.hero)===heroHouseOf(hero) || kingOver(hero,heroHouseOf(p.hero))))?id:point.near;};
  for(const p of rows){
    if(!p.hero || !findHero(p.hero))continue;
    for(const o of p.game?.offers||[])if(o.status==='boda' && now<o.until)out.push({id:'boda-'+o.id,kind:'boda',hero:o.by,mate:o.to,site:o.land,stay:{from:o.start,until:o.until},legs:[]});
    const trip=p.game?.travel, kin=!!hero && heroHouseOf(p.hero)===heroHouseOf(hero);
    // Quien da media vuelta sale desde donde iba.
    if(p.hero===hero)for(const spy of p.game?.spies||[])if(now<spy.home){
      const seat=castleOfHouse(heroHouseOf(hero)).id;
      out.push({id:'espia-'+spy.id,kind:'espia',hero,site:spy.castle,legs:[{from:seat,to:spy.castle,start:spy.start,end:spy.arrive,at:0},{from:spy.castle,to:seat,start:spy.leave,end:spy.home,at:0}]});
    }
    if(trip && kin && now<trip.arrive && shown(trip.seat||trip.from,p)!==shown(trip.castle||trip.to,p))out.push({id:'viaje-'+trip.id,kind:'viaje',hero:p.hero,mode:trip.mode,...(trip.army?{army:true}:{}),...(trip.turned?{back:true}:{}),
      legs:[{from:shown(trip.seat||trip.from,p),to:shown(trip.castle||trip.to,p),start:trip.start,end:trip.arrive,at:trip.turned?part(1-(trip.arrive-trip.start)/(trip.way*36e5)):0,...(trip.via?{via:trip.via}:{})}]});
    // Un saqueo solo lo ve en el mapa quien lo mandó.
    const sack=p.hero===hero && p.game?.sack, seat=castleOfHouse(heroHouseOf(p.hero)).id;
    if(sack && sack.stage!=='dentro' && sack.stage!=='puertas'){
      const back=sack.stage==='vuelta', stuck=sack.stage==='encuentro', lead=back?{from:sack.castle,to:seat,start:sack.ended,end:sack.home,at:1-sack.stageShare,...(sack.via?.length?{via:[...sack.via].reverse()}:{})}:{from:seat,to:sack.castle,start:stuck?now-1:sack.start,end:stuck?now+36e8:sack.arrive,at:part(sack.share),...(sack.via?.length?{via:sack.via}:{})};
      if(back?now<sack.home:true)out.push({id:'saqueo-'+sack.id,kind:'saqueo',hero:p.hero,house:castleById(sack.castle).house,...(back?{back:true}:{}),...(stuck?{stuck:true}:{}),...(sack.mode==='barco'?{mode:'barco'}:{}),legs:[lead]});
    }
    // Un ejército grande se ve desde lejos: de qué casa es y por dónde va, nada más. Los saqueos no pasan de 300 y siguen ocultos.
    const seen=(key,men,legs,mode,lone=false)=>{
      const leg=legs.find(l=>now>=l.start && now<l.end), a=leg && spotById(leg.from), b=leg && spotById(leg.to);
      if(!leg || !a || !b || (a.x===b.x && a.y===b.y))return;
      const at=(leg.at||0)+(1-(leg.at||0))*(now-leg.start)/(leg.end-leg.start), dot=alongRoad(legRoad(leg,a,b,mode),at);
      out.push({id:'tropa-'+key,kind:'tropa',house:heroHouseOf(p.hero),...(lone?{lone:true}:{}),...(mode==='barco'?{mode:'barco'}:{}),dot:{x:Math.round(dot.x),y:Math.round(dot.y),left:dot.left},legs:[]});
    };
    for(const move of p.game?.moves||[]){
      if(move.kind==='sack')continue;
      const crowd=sackMen(move), away=move.status==='back';
      if(move.kind==='event'){
        if(move.status==='there')continue;
        const home=castleOfHouse(heroHouseOf(p.hero)).id, start=away?move.turned:move.start, leg={from:away?move.spot:move.from,to:away?home:move.spot,start,end:away?move.home:move.arrive,at:away && move.turned<move.arrive?part(1-(move.turned-move.start)/(move.arrive-move.start)):0};
        if(now>=leg.end || leg.from===leg.to)continue;
        if(kin)out.push({id:'evento-'+move.id,kind:'evento',what:move.what,hero:p.hero,site:move.spot,...(away?{back:true}:{}),...(move.sea?{mode:'barco'}:move.fly?{mode:'volar'}:{}),legs:[leg]});
        else if(crowd>thirdRules.men)seen(move.id,crowd,[leg],move.sea?'barco':'caballo');
        continue;
      }
      if(!kin && crowd>thirdRules.men && ['aid','guard'].includes(move.kind) && ['going','back'].includes(move.status) && (castleById(move.castle) || (!move.castle && castleOfHouse(move.house)))){
        const home=castleOfHouse(heroHouseOf(p.hero)).id, goal=move.castle||castleOfHouse(move.house).id;
        seen(move.id,crowd,[away?{from:goal,to:home,start:move.turned??move.arrive,end:move.home,at:0,...(move.via?{via:[...move.via].reverse()}:{})}:{from:home,to:goal,start:move.start,end:move.arrive,at:0,...(move.via?{via:move.via}:{})}],move.sea?'barco':'caballo');
      }
      if(move.kind==='front' && ['going','back'].includes(move.status)){
        const c=conflictsOf(rows).find(({c})=>c.id===move.war)?.c, mate=p.hero===hero || (c && warSide(c,hero)===move.side && (move.side!=='t' || kin));
        if(!mate && (crowd>thirdRules.men || move.side==='t'))seen(move.id,crowd,[{from:move.from,to:away?move.to:move.castle,start:away?move.turned:move.start,end:away?move.home:move.arrive,at:0,...(move.via?{via:move.via}:{})}],move.sea?'barco':'caballo',!crowd);
      }
      if(move.kind==='front'){
        const c=conflictsOf(rows).find(({c})=>c.id===move.war)?.c, back=move.status==='back', end=back?move.home:move.arrive;
        if(['going','back'].includes(move.status) && now<end && (p.hero===hero || (c && warSide(c,hero)===move.side && (move.side!=='t' || kin))))out.push({id:'frente-'+move.id,kind:'guerra',hero:p.hero,house:c?.foe||'',front:true,...(back?{back:true}:{}),...(move.sea?{mode:'barco'}:{}),legs:[{from:move.from,to:back?move.to:move.castle,start:back?move.turned:move.start,end,at:0,...(move.via?{via:move.via}:{})}]});
        continue;
      }
      const from=castleOfHouse(heroHouseOf(p.hero)).id, to=move.castle||castleOfHouse(move.house)?.id||move.realm, war=move.kind==='war', guard=move.kind==='guard', back=move.status==='back', end=back?move.home:move.arrive, gather=move.gather && capitalOf(move.gather).id;
      if(!['going','back'].includes(move.status) || from===to || !(now<end) || (guard && p.hero!==hero) || (!war && !guard && !kin) || (war && p.hero!==hero && !ours.has(move.war)))continue;
      const midway=back && move.turned<move.arrive;
      out.push({id:'marcha-'+move.id,kind:war?'guerra':guard?'guarnicion':'ayuda',hero:p.hero,house:move.house,...(back?{back:true}:{}),...(move.sea?{mode:'barco'}:{}),
        legs:back?[{from:to,to:from,start:move.turned??move.arrive,end,at:midway?part(1-(move.turned-move.start)/(move.arrive-move.start)):0,...(move.via?{via:[...move.via].reverse()}:{})}]:
          gather?[{from,to:gather,start:move.start,end:move.meet,at:0},{from:gather,to,start:move.together,end,at:0}].filter(leg=>leg.from!==leg.to):
          [{from,to,start:move.start,end,at:0,...(move.via?{via:move.via}:{})}]});
    }
  }
  return out;
}
function ownMap(hero,rows,now){
  const posts=allPosts(rows).filter(p=>knowsPost(hero,p)), last=new Map(), places=[...castlesOf(hero).map(c=>c.id),...posts.map(p=>p.point)], own=heroHouseOf(hero);
  // Último punto donde se vio a cada tropa. Si otro puesto la vuelve a ver, la marca se mueve.
  for(const p of rows)if(p.hero && heroHouseOf(p.hero)===own)for(const s of p.game?.sights||[])
    if(s.spot && s.kind==='paso' && now-s.at<postRules.marks*36e5 && !(last.get(troopOf(s.key))?.at>s.at))last.set(troopOf(s.key),{id:s.id,...s.spot,at:s.at,point:s.point,post:s.post,text:s.text});
  const plans=Object.fromEntries([...castlesOf(hero).map(c=>c.id),...posts.filter(p=>p.kind==='trampa').map(p=>p.point)].map(id=>[id,planOf(rows,id)]).filter(([,plan])=>plan));
  return {
    posts:posts.map(({id,kind,point,ready,mode,name,arm,hero:by,house})=>({id,kind,point,ready,by,house,...(mode?{mode}:{}),...(kind==='trampa'?{name:name||'',arm:arm||[]}:{}),...(newsHours(house,point)?{delay:newsHours(house,point)}:{})})),
    marks:[...last.values()],
    // Avisos de los vigías y las flotas de mi casa. Un rey también ve los de su reino.
    sights:rows.filter(p=>p.hero && (heroHouseOf(p.hero)===own || kingOver(hero,heroHouseOf(p.hero)))).flatMap(p=>(p.game?.sights||[]).map(({key,spot,...note})=>({...note,house:heroHouseOf(p.hero)}))).sort((a,b)=>b.at-a.at).slice(0,30),
    guards:Object.fromEntries(places.map(id=>[id,garrisonOf(rows,id,hero)]).filter(([,g])=>g.groups.length).map(([id,g])=>[id,g.groups.some(x=>x.status==='going')?{...g,soon:(({units,recruits,beasts})=>({units,recruits,beasts}))(garrisonOf(rows,id,hero,true))}:g])),
    plans,
    coffers:Object.fromEntries(castlesOf(hero).filter(c=>c.minor).map(c=>[c.id,coffersOf(rows,c.id,now)])),
    damage:Object.fromEntries(castlesOf(hero).map(c=>[c.id,damageOf(rows,c.id)]).filter(([,d])=>Object.keys(d).length)),
    sieges:places.filter(id=>besieged(rows,id,now)),
    sightings:rows.map(p=>p.game?.campaign).filter(w=>w?.spotted && (w.spotted===true || now>=w.spotted) && now<w.arrive && !w.heroes.includes(hero) && governs(hero,warAim(w))).map(w=>({castle:warAim(w),arrive:w.arrive,...hostSize(rows,w)})),
    tributes:rows.flatMap(p=>(p.hero && p.game?.requests||[]).map(r=>({...r,by:p.hero}))).filter(r=>r.by===hero || r.to===hero)
  };
}
// El saqueo por dentro es secreto: la cuenta solo dice que hay uno en marcha.
const quietGame=game=>{const base=quietPosts(game), out=base?.conflict?{...base,conflict:undefined}:base;return out?.sack?{...out,sack:(({id,stage,castle,code,arrive,home,men0})=>({id,stage,castle,code,arrive,home,men0}))(out.sack)}:out;};
const quietPosts=game=>game && (game.mail || game.posts?.length)?{...game,mail:undefined,
  posts:(game.posts||[]).map(({lost,fall,held,seen,...post})=>post),moves:(game.moves||[]).map(({lost,told,...move})=>move)}:game;
function kingdomView(hero,rows,now=Date.now()){
  const home=hero?landOfHouse(heroHouseOf(hero)):null;
  const wars=rows.map(p=>p.game?.campaign).filter(Boolean);
  const coming=wars.filter(w=>!w.waiting && now<w.arrive && w.realm===home && !w.heroes.includes(hero));
  const band=ms=>[6,12,18,24,30,36].find(h=>ms<=h*36e5)||48;
  return {
    roads:roadsView(hero,rows,now),
    // Dónde está cada héroe, salvo quien va de viaje. Las invasiones no salen aquí.
    wars:warsBrief(rows,hero,now),hostages:hostagesOf(rows),shut:tripsShut,sky:skySent,skyShut,skyRevolts,events:eventsView(rows,hero,now),
    spots:rows.filter(p=>p.hero && findHero(p.hero) && !p.game?.travel && !(p.game?.moves||[]).some(m=>m.kind==='front' && m.person && (m.status!=='there' || !castleById(m.castle)))).map(p=>({hero:p.hero,castle:castleOf(p).id,...(p.game?.army?{army:true}:{})}))
      .filter(s=>castleById(s.castle) || (hero && (heroHouseOf(s.hero)===heroHouseOf(hero) || kingOver(hero,heroHouseOf(s.hero))))),
    // Lo de mis castillos y caminos. Es secreto: solo llega a quien manda en ellos.
    ...(hero?ownMap(hero,rows,now):{}),
    // Quién es aliado de quién y quién está casado es público. Las propuestas, solo de los interesados.
    bonds:bondBook,
    sentGifts:hero?rows.flatMap(p=>(p.game?.gifts||[]).filter(g=>g.from===hero && p.hero!==hero).map(g=>({id:g.id,to:p.hero,species:g.species,level:g.level}))):[],
    speaker:hero?speakerOf(heroHouseOf(hero),rows):null,
    offers:hero?offersOf(rows).filter(o=>o.kind==='alianza'?[o.from,o.to].includes(heroHouseOf(hero)):[o.by,o.to].includes(hero))
      .map(({row,...o})=>({...o,...(o.kind==='alianza' && o.to===heroHouseOf(hero)?{answer:speakerOf(o.to,rows)===hero}:{}),...(o.kind==='boda' && o.status==='aceptada'?{ready:weddingReady(o,rows)}:{})})):[],
    lands:lands.map(({realm})=>({realm,war:Math.min(...landAtWar(rows,realm,now))})).map(l=>({...l,war:Number.isFinite(l.war)?l.war:null,visitors:rows.filter(p=>p.hero && p.game?.place===l.realm && !p.game.travel && !p.game.captive).map(p=>p.hero),armies:rows.filter(p=>p.hero && p.game?.place===l.realm && p.game.army && !p.game.travel).map(p=>p.hero)})),
    alert:coming.length?{seen:Math.min(...coming.map(w=>w.start)),within:band(Math.min(...coming.map(w=>w.arrive))-now)}:null,
    war:hero?wars.find(w=>w.heroes.includes(hero))||null:null,
    calls:hero?wars.filter(w=>w.waiting && w.invited.includes(hero)).map(({id,leader,house,realm,castle,mode,gather,heroes})=>({id,leader,house,realm,...(castle?{castle}:{}),mode,gather,heroes})):[],
    guests:hero?rows.filter(p=>p.hero!==hero).flatMap(p=>(p.game?.moves||[]).filter(m=>m.kind==='aid' && m.status==='there' && m.house===heroHouseOf(hero))
      .map(m=>({hero:p.hero,load:loadList(m,p),person:m.person}))):[]
  };
}
// ===== Clima y eventos =====
// Cada reino tiene su clima y cambia cada dos días. Los eventos aparecen en un punto del mapa, duran unos días y se mueven. En la guerra afectan a todo lo que pase allí.
const skyRules={hold:48,odds:.3,slots:2,travel:.1,...settings.sky};
const climates={
  clear:{name:'Cielo despejado',mods:{vuelo:1}},
  spring:{name:'Primavera templada',mods:{travel:1}},
  clouds:{name:'Nublado',mods:{vuelo:-1}},
  rain:{name:'Lluvias constantes',mods:{tierra:-1,estructura:-1}},
  storms:{name:'Temporada de tormentas',mods:{naval:-2,vuelo:-1}},
  fog:{name:'Niebla perpetua',mods:{vuelo:-1,naval:-1}},
  wind:{name:'Vientos del este',mods:{naval:1,vuelo:-2}},
  winter:{name:'El invierno ha llegado',mods:{tierra:-1,travel:-2}},
  drought:{name:'Verano largo',mods:{tierra:-1}}
};
const skyEvents={
  tornado:{name:'Tornado',what:'Arranca techos y tiendas. En la guerra estorba a quien pelea en tierra o en el aire.',ends:'Solo. Se mueve cada día a un reino vecino.',days:[2,3],mods:{tierra:-2,vuelo:-2},harm:{troops:.05}},
  earthquake:{name:'Terremoto',what:'Agrieta las murallas: es más fácil asaltarlas.',ends:'Solo, al día siguiente.',days:[1,1],mods:{estructura:2},harm:{siege:.05}},
  dragon:{name:'Dragón salvaje',days:[3,4],mods:{},harm:{},stay:true,wild:true,go:true,what:'Ocupa una zona del mapa y ataca a todo el que pase cerca: ejércitos, viajes y expediciones. Escapan, pero pierden gente. Nadie está obligado a pelear con él.',ends:'Cuando se va, o si alguien lo tumba. Primero hay que bajarlo del aire con escorpiones o bestias que vuelen, y después rematarlo en el suelo.',gives:'50 % de encontrar un huevo de dragón, que nace a los 7 días. Si pelearon varias casas, lo acuerdan o lo pelean.'},
  lightning:{name:'Tormenta eléctrica',what:'Peligrosa para lo que vuela y para los barcos en guerra.',ends:'Sola. Se mueve cada día a un reino vecino.',days:[2,2],mods:{vuelo:-3,naval:-2},harm:{ships:.05}},
  tsunami:{name:'Maremoto',what:'Golpea la costa y a las flotas en guerra.',ends:'Solo, al día siguiente.',days:[1,1],mods:{naval:-2},harm:{ships:.1},sea:true},
  fire:{name:'Incendio forestal',what:'Quema los bosques y los suministros de las tropas en guerra.',ends:'Solo. Se mueve cada día a un reino vecino.',days:[2,2],mods:{tierra:-2},harm:{food:.1}},
  blizzard:{name:'Ventisca',what:'Las marchas de guerra tardan más y se pierde comida.',ends:'Sola. Se mueve cada día a un reino vecino.',days:[2,3],mods:{travel:-3},harm:{food:.1}},
  bandits:{name:'Bandidos',what:'Roban comida y matan a algunos hombres de las tropas en guerra que llegan a ese reino.',ends:'Solos. Se mueven cada día a un reino vecino.',days:[2,4],mods:{},harm:{food:.05,troops:.02}},
  flood:{name:'Río desbordado',what:'Corta un camino. Quien tenga que pasar por ahí da un rodeo y tarda un 40 % más, a menos que trace otro camino en Planificación.',ends:'Solo, cuando baja el agua.',days:[1,2],mods:{},harm:{},stay:true},
  pirates:{name:'Piratas',what:'Cierran un mar. Ningún barco puede pasar por esas aguas.',ends:'Cuando se van, o si alguien los echa con su flota. Piden 800 de poder en el mar.',gives:'De 4,000 a 7,000 de oro para quien los eche.',days:[2,4],mods:{},harm:{},sea:true,stay:true,go:true},
  plague:{name:'Peste',what:'Un pueblo queda en cuarentena. Nadie entra ni sale: ni guarniciones, ni saqueos, ni ejércitos. Tampoco manda gente a la guerra.',ends:'Sola, de 2 a 3 días después.',days:[2,3],mods:{},harm:{},town:true,stay:true},
  ash:{name:'Ceniza volcánica',what:'Solo pasa en Valyria. Nadie puede volar por allí, y en sus batallas no se pelea en el cielo.',ends:'Sola, cuando el viento se la lleva.',days:[1,2],mods:{},harm:{},only:'rey-valyria',often:4,stay:true},
  wreck:{name:'Barco naufragado',what:'Un barco cargado quedó en la costa.',ends:'Cuando alguien llega primero, o se hunde a los 2 o 3 días.',gives:'De 3,000 a 8,000 de oro y, a veces, perlas negras. Solo para el primero que llegue.',days:[2,3],mods:{},harm:{},sea:true,stay:true,go:true},
  revolt:{name:'Rebelión',what:'Uno de los pueblos de una casa deja de obedecerle. Pasa cuando su contento baja de 25 %. Mientras dure, ese pueblo no manda gente a la guerra y las expediciones de la casa dan la mitad de oro.',ends:'La resuelve esa casa. Con diálogo: va su héroe y tira un dado con su carisma; si falla, puede volver al día siguiente. A la fuerza: manda tropas contra 700 de poder; si gana, sube el miedo y baja el cariño.',days:[0,0],mods:{},harm:{},town:true,stay:true,go:true,bound:true}
};
// Cada vez que aparece un evento hay 5 de 100 de que sea el dragón; en Valyria, 10.
const wildOdds={any:.05,valyria:.1,...settings.wild};
const skyFits=realm=>Object.keys(skyEvents).flatMap(k=>Array(skyEvents[k].often||1).fill(k)).filter(k=>{const e=skyEvents[k];return !e.wild && !e.bound && (!e.only || e.only===realm) && (!e.sea || seaPoints.some(p=>p.realm===realm)) && (!e.town || castles.some(x=>x.minor && !x.extra && x.realm===realm));});
const skyKinds={tierra:'Peleas en tierra',estructura:'Atacar murallas',naval:'Peleas en el mar',vuelo:'Peleas en el aire',travel:'Marchas'};
const skyHarm={troops:'soldados',siege:'máquinas',ships:'barcos',food:'suministros'};
// Qué tiempo suele hacer en cada reino.
const skyHabits={'rey-norte':{winter:5,clouds:2,fog:1,wind:1,clear:1,storms:1},'rey-rojas':{winter:4,storms:2,clouds:2,rain:1,wind:1},'rey-rios':{rain:3,fog:2,spring:2,clouds:2,clear:1},'rey-valle':{wind:3,clouds:2,clear:2,winter:1,fog:1},
  'rey-harrenhal':{rain:2,storms:2,fog:2,clouds:2,wind:1},'rey-roca':{clear:3,spring:2,clouds:2,wind:1,rain:1},'rey-dominio':{spring:4,clear:3,rain:1,clouds:1},'rey-tormenta':{storms:4,rain:3,wind:2,clouds:1},'rey-dorne':{drought:5,clear:3,wind:1},'rey-valyria':{fog:2,clear:2,clouds:2,drought:2,storms:1}};
const skyNear={'rey-norte':['rey-rojas','rey-rios'],'rey-rojas':['rey-norte','rey-valle'],'rey-rios':['rey-norte','rey-harrenhal','rey-roca','rey-valle'],'rey-valle':['rey-rios','rey-harrenhal'],'rey-harrenhal':['rey-rios','rey-tormenta','rey-dominio','rey-roca'],
  'rey-roca':['rey-rios','rey-dominio','rey-harrenhal'],'rey-dominio':['rey-roca','rey-tormenta','rey-dorne'],'rey-tormenta':['rey-dominio','rey-harrenhal','rey-dorne'],'rey-dorne':['rey-dominio','rey-tormenta'],'rey-valyria':['rey-valyria']};
// Azar que siempre da lo mismo para la misma fecha: así todos ven el mismo cielo sin guardar nada.
function skyRoll(text){
  let n=2166136261;
  for(const c of 'poniente·'+text){n^=c.charCodeAt(0);n=Math.imul(n,16777619);}
  n^=n>>>15;n=Math.imul(n,2246822507);n^=n>>>13;n=Math.imul(n,3266489909);n^=n>>>16;
  return (n>>>0)/4294967296;
}
const skyPick=(list,text)=>list[Math.min(list.length-1,Math.floor(skyRoll(text)*list.length))];
function climateAt(realm,now=Date.now()){
  const hold=skyRules.hold*36e5, late=Math.floor(skyRoll('turno'+realm)*skyRules.hold)*36e5, slot=Math.floor((now+late)/hold), habits=Object.entries(skyHabits[realm]||{clear:1});
  let left=skyRoll('clima'+realm+slot)*habits.reduce((n,[,w])=>n+w,0);
  const id=(habits.find(([,w])=>(left-=w)<0)||habits[0])[0];
  return {id,until:(slot+1)*hold-late};
}
function skySpot(kind,realm,text){
  const list=(skyEvents[kind].town?castles.filter(p=>p.minor && !p.extra):skyEvents[kind].sea?seaPoints:waypoints).filter(p=>p.realm===realm), all=list.length?list:[...waypoints,...castles].filter(p=>p.realm===realm);
  const {id,x,y}=skyPick(all,text);return {x,y,spot:id};
}
// Los que manda un narrador se guardan en su guerra.
let skySent=[], skyShut=[], skyRevolts=[];
const setSky=(list,shut=[],revolts=[])=>{skySent=Array.isArray(list)?list:[];skyShut=Array.isArray(shut)?shut:[];skyRevolts=Array.isArray(revolts)?revolts:[];};
// El contento del pueblo se lleva aparte: de allí salen las casas en rebelión y allí se calman.
let courtLink={revolts:()=>[],calm:()=>[]};
const linkCourt=link=>{courtLink=link;};
const refreshSky=(rows,now=Date.now())=>setSky(openWars(rows).flatMap(({c})=>c.sent||[]),rows.flatMap(p=>(p.game?.skyDone||[]).filter(d=>d.until>now).map(d=>d.id)),courtLink.revolts(rows,now));
// El pueblo que se levanta: el más cercano al castillo de esa casa.
const revoltTowns={};
const revoltTown=house=>revoltTowns[house]??=(seat=>!seat?null:castles.filter(x=>x.minor && !x.extra && x.realm===seat.realm).sort((a,b)=>(b.house===house)-(a.house===house) || Math.hypot(a.x-seat.x,a.y-seat.y)-Math.hypot(b.x-seat.x,b.y-seat.y))[0]||null)(castleOfHouse(house));
function eventsAt(now=Date.now()){
  const out=[...skySent.filter(e=>now>=e.at && now<e.until).map(e=>({...e,sent:true})),...skyRevolts.map(house=>({house,town:revoltTown(house)})).filter(r=>r.town).map(({house,town})=>({id:'rebelion-'+house,kind:'revolt',house,realm:town.realm,x:town.x,y:town.y,spot:town.id,at:0,until:null}))], today=Math.floor(now/dayMs), base=Math.floor(today/30)*30;
  for(let slot=0;slot<skyRules.slots;slot++){
    let end=0, live=null;
    for(let day=base;day<=today;day++){
      if(day<end || skyRoll('evento'+slot+'·'+day)>=skyRules.odds)continue;
      const key=slot+'·'+day, first=skyPick(Object.keys(skyHabits),'lugarcielo-'+slot+'-'+day), kind=skyRoll('dragon'+key)<(first==='rey-valyria'?wildOdds.valyria:wildOdds.any)?'dragon':skyPick(skyFits(first),'tipo'+key), [low,high]=skyEvents[kind].days, days=low+Math.floor(skyRoll('dura'+key)*(high-low+1));
      end=Math.min(day+days,base+30);live={id:'cielo-'+slot+'-'+day,kind,born:day,end};
    }
    if(!live || today>=live.end || skyShut.includes(live.id))continue;
    const still=!!skyEvents[live.kind].stay;
    let realm=skyPick(Object.keys(skyHabits),'lugar'+live.id);
    if(!still)for(let day=live.born+1;day<=today;day++)realm=skyPick(skyNear[realm],'mueve'+live.id+day);
    out.push({id:live.id,kind:live.kind,realm,at:live.born*dayMs,until:live.end*dayMs,moves:!still && today+1<live.end?(today+1)*dayMs:null,...skySpot(live.kind,realm,'punto'+live.id+(still?'':today))});
  }
  return out;
}
// Lo que suma o resta el cielo en un tipo de pelea.
function skyMods(realm,kind,now=Date.now()){
  const climate=climates[climateAt(realm,now).id];
  return [{text:climate.name,n:climate.mods[kind]||0},...eventsAt(now).filter(e=>e.realm===realm).map(e=>({text:skyEvents[e.kind].name,n:skyEvents[e.kind].mods[kind]||0}))].filter(m=>m.n);
}
// Cuánto alarga una marcha: 10 % por punto, según el reino de salida y el de llegada.
const skyTravel=(from,to,now=Date.now())=>between(1-skyRules.travel*[...new Set([from,to])].filter(r=>skyHabits[r]).reduce((n,realm)=>n+skyMods(realm,'travel',now).reduce((sum,m)=>sum+m.n,0),0),.8,1.6);
// ===== Saqueos =====
// Solo juega el atacante. El castillo responde con lo que su casa dejó puesto: guarnición, defensa escrita y puestos en el camino.
const sackRules={free:50,step:50,max:300,price:2000,near:4,far:10,choose:12,watch:24,idle:24,peace:72,rest:24,alarm:5,warned:2,cleared:2,clue:2,loaded:1,guards:100,captain:72,cap:8,context:3,
  gold:{exito:.15,critico:.3},store:.25,refill:3,rich:17000,bolts:10,town:{exito:.5,critico:1},stock:100,wild:{exito:.25,critico:.5},goods:{exito:.15,critico:.3},supplies:{exito:.1,critico:.2},log:80,...settings.sack};
const sackSteps=[25,50,75,100,125];
// Pérdidas de cada tirada de combate, del 0 al 20: las propias y las del enemigo, en %.
const sackLosses=[[100,0],[90,0],[80,0],[70,5],[60,5],[50,5],[40,5],[35,5],[30,10],[25,10],[20,10],[10,20],[10,25],[10,30],[5,40],[5,50],[5,60],[5,70],[0,80],[0,90],[0,100]];
const sackZones={humillacion:'Humillación',fallo:'Fallo',exito:'Éxito',critico:'Crítico'};
const sackEven=(nat,mod)=>nat===0 || nat===20?nat:between(nat+mod,1,19);
const sackZone=(nat,mod)=>{const n=sackEven(nat,mod);return n<=5?'humillacion':n<=10?'fallo':n<=15?'exito':'critico';};
// ----- Pasivas en saqueo, defensa y guerra
// Las que mejoran tropas ya van en la fuerza. Las demás suman +1 al dado, y todas salen escritas con su nombre.
const passiveRules={bonus:1,share:.25,fall:5,ships:.5,...settings.passives};
const landKingdom=realm=>houseKingdom[heroHouseOf(realmKings[realm])||castles.find(c=>c.realm===realm && c.kind==='sede')?.house]||null;
const winnerLoss=house=>passivesOf(house).own.victoryLoss??1;
// «people» son los de un bando en esa pelea: su casa, sus hombres y sus arqueros. «land» es el castillo que defienden, si es su tierra.
function houseEdges(people,{land=null,flyers=false,siege=false}={}){
  const out=new Map(), add=p=>{if(p?.name && !out.has(p.name))out.set(p.name,{text:p.name,n:passiveRules.bonus});}, men=people.reduce((n,p)=>n+p.men,0), bows=people.filter(p=>passivesOf(p.house).craft.archers).reduce((n,p)=>n+p.bows,0);
  if(bows>0 && bows>=passiveRules.share*men)add(passivesOf(people.find(p=>p.bows>0 && passivesOf(p.house).craft.archers).house).craft);
  if(land){
    const realm=kingdomPassives[landKingdom(land.realm)];if(realm?.defense)add(realm);
    for(const p of people){const {own}=passivesOf(p.house);if(own.defense && (land.house===p.house || crownOver(p.house,land.house)))add(own);}
  }
  for(const p of people){const {own,craft}=passivesOf(p.house);if(flyers){if(own.flying)add(own);if(craft.flying)add(craft);}if(siege && own.siege)add(own);}
  return [...out.values()];
}
// Las que ya van dentro de la fuerza de una tropa, para poder nombrarlas.
function forcePassives(row,moves){
  const {realm,craft,own}=passivesOf(heroHouseOf(row.hero)), has=id=>moves.some(m=>m.units?.[id]>0), out=[], stable=stableOf(row.hero,row.game);
  if(own.infantry && has('infanteria'))out.push(own.name);
  for(const p of [realm,craft])if(p.cavalry && has('caballeria'))out.push(p.name);
  if(craft.archers && has('arqueros'))out.push(craft.name);
  if(own.recruits && moves.some(m=>m.recruits?.length))out.push(own.name);
  if((craft.creature || own.creature) && moves.some(m=>(m.beasts||[]).some(id=>kindOf(stable.find(e=>e.id===id)?.species)?.name==='Dragón')))out.push(...[craft,own].filter(p=>p.creature).map(p=>p.name));
  return out;
}
const sackBand=(row,move)=>({house:heroHouseOf(row.hero),men:sackMen(move),bows:move.units?.arqueros||0});
// Cada 25 % de ventaja mueve los rangos una casilla, hasta 5.
function sackForce(mine,theirs){
  if(theirs<=0)return mine>0?5:0;
  if(mine<=0)return -5;
  const over=Math.round((Math.max(mine,theirs)/Math.min(mine,theirs)-1)*1e8)/1e6, n=sackSteps.filter(step=>over>=step).length;
  return mine>=theirs?n:-n;
}
const sackVerbs={
  catalejo:{name:'Mirar con el catalejo',attrs:['sabiduria']},
  colarse:{name:'Pasar sin que te vean',attrs:['destreza'],quiet:true},
  distraer:{name:'Hacer una distracción',attrs:['inteligencia','carisma']},
  pelear:{name:'Atacar',force:true},
  capturar:{name:'Capturar soldados',attrs:['fuerza','destreza'],quiet:true},
  preguntar:{name:'Interrogar',attrs:['carisma']},
  buscar:{name:'Buscar por tu cuenta',attrs:['sabiduria'],quiet:true},
  esconderse:{name:'Esconderse y esperar',attrs:['destreza','sabiduria']},
  tomar:{name:'Tomar el botín',attrs:['destreza'],quiet:true},
  danar:{name:'Dañar el castillo',attrs:['fuerza','inteligencia']},
  huir:{name:'Huir',attrs:['destreza'],quiet:true}
};
// El castillo por dentro. Lo que hay en cada edificio no se sabe hasta averiguarlo.
const sackKinds={
  muralla:{name:'La muralla',weight:.28,find:/murall|puerta|port[oó]n|entrada|rastrillo|foso|poterna|puente|t[uú]nel|pasadizo|torres?(?!\s+del?\s+homenaje|[a-záéíóúüñ])|almena|adarve/i,harm:['murallas','torres']},
  patio:{name:'El patio',weight:.22,find:/patio|plaza|explanada/i},
  torreon:{name:'El torreón',weight:.1,find:/torre[oó]n|homenaje|sal[oó]n|escalera|pasillo|vest[ií]bulo/i},
  barracones:{name:'Los barracones',weight:.2,find:/barrac|cuartel|dormitorio/i},
  establos:{name:'Los establos',weight:.04,find:/establo|caballeriza|herrer[ií]a|forja/i,loot:'montables',harm:['establos']},
  corrales:{name:'Los corrales',weight:.05,find:/corral|jaula|perrera|recluta/i,loot:'reclutables'},
  almacenes:{name:'Los almacenes',weight:.05,find:/almac|granero|bodega|despensa|cocina|armer[ií]a/i,loot:'objetos',harm:['almacenes']},
  tesoreria:{name:'La tesorería',weight:.04,find:/tesor|b[oó]veda|c[aá]mara del oro/i,loot:'oro'},
  planta:{name:'La planta alta',weight:.02,find:/planta alta|aposento|habitaci|alcoba|c[aá]mara/i},
  calabozo:{name:'El calabozo',weight:0,find:/calabozo|mazmorra|celda/i}
};
const sackAlias={patio:['El edificio de la izquierda','El edificio de la derecha','El edificio junto al pozo','El edificio del fondo'],torreon:['La escalera que sube','La escalera que baja','La puerta de hierro']};
const sackTopics={oro:{name:'el oro',kind:'tesoreria'},reclutables:{name:'los reclutables',kind:'corrales'},objetos:{name:'los objetos y materiales',kind:'almacenes'},montables:{name:'los montables',kind:'establos'}};
const sackHarm={murallas:{name:'Puertas y murallas',price:5000,text:'El siguiente que ataque tiene +2 para entrar.'},torres:{name:'Torres',price:4000,text:'Se ve mejor desde fuera: +2 al catalejo contra este castillo.'},
  almacenes:{name:'Almacenes',price:3000,text:'Se perdió el 20 % de los suministros que había.'},establos:{name:'Establos y herrería',price:3000,text:'Nadie de la casa puede forjar ni llevar bestias a su establo.'}};
const sackBig={'Gigante norteño':5,'Minotauro':2};
const sackPrice=men=>sackRules.price*Math.max(0,Math.ceil((men-sackRules.free)/sackRules.step));
// Cuántos van. Cada soldado, reclutable, máquina o barco cuenta como uno.
const sackMen=load=>Object.entries(load?.units||{}).reduce((n,[id,count])=>n+(id==='suministros'?0:count),0)+(load?.recruits||[]).reduce((n,g)=>n+g.count,0);
// Cuánto ruido hacen: una máquina o un barco, como 10 hombres; un gigante, como 5.
const sackNoise=load=>Object.entries(load?.units||{}).reduce((n,[id,count])=>n+(id==='suministros'?0:armyUnits.troops.some(u=>u.id===id)?count:10*count),0)+(load?.recruits||[]).reduce((n,g)=>n+g.count*(sackBig[g.species]||1),0);
const sackCrowd=load=>-between(Math.ceil((sackNoise(load)-sackRules.free)/sackRules.step),0,5);
const sackHours=(house,castle,mode,via)=>{const a=castleOfHouse(house), length=roadVia([a,...(via||[]),castle],mode==='barco'?'barco':'caballo').length;return stretched(Math.round(4*between(sackRules.near+(sackRules.far-sackRules.near)*(length-60)/600,sackRules.near,sackRules.far))/4,mode!=='barco' && floodOn(a.id,castle.id,'caballo',via)?eventRules.detour:1);};
const sackMove=(book,row,s)=>(book.row(row.id).game.moves||[]).find(m=>m.id===s.move);
function sackPower(row,move,s){
  const siege=armyUnits.siege.reduce((sum,u)=>sum+(move.units?.[u.id]||0)*u.power,0)*(1+(passivesOf(heroHouseOf(row.hero)).own.siege||0)/100), ships=s.scene?.kind==='flota'?armyUnits.ships.reduce((sum,u)=>sum+(move.units?.[u.id]||0)*u.power,0):0;
  return (landForce(row,{units:move.units,recruits:move.recruits,beasts:[]})+siege+ships)*(s.person?2:1);
}
const peaceOf=(rows,castle)=>Math.max(0,...rows.map(p=>p.game?.peace?.[castle]||0));
const damageOf=(rows,castle)=>Object.assign({},...rows.filter(p=>p.hero && p.game?.damage?.[castle]).map(p=>p.game.damage[castle]));
const brokenFor=(rows,hero,part)=>{const seat=castleOfHouse(heroHouseOf(hero));return !!seat && !!damageOf(rows,seat.id)[part];};
const sackHost=(rows,castle)=>rows.filter(p=>p.hero && (heroHouseOf(p.hero)===castleById(castle).house || (castleById(castle).minor && kingOver(p.hero,castleById(castle).house))));
// Cada castillo menor guarda un cuarto de lo que vale. Después de un robo se repone solo en 3 días. Lo robado se anota en la cuenta de quien se lo llevó.
function coffersOf(rows,castle,now=Date.now()){
  const last=rows.map(p=>p.game?.coffers?.[castle]).filter(Boolean).sort((a,b)=>b.at-a.at)[0];
  const full=storeOf(castleById(castle));
  return last?Math.min(full,Math.floor(Math.min(full,last.left)+full*(now-last.at)/(sackRules.refill*dayMs))):full;
}
// Cuánta gente nombra una línea de la defensa. «2 mil» son 2,000, y «cada 2 horas» o «a 30 metros» no es gente.
const menIn=text=>[...String(text).matchAll(/(\d[\d.,]*)\s*(mil(?!\p{L}))?\s*(?:(horas?|h|minutos?|min|d[ií]as?|noches?|metros?|m|pasos?|turnos?|veces|rondas?)(?!\p{L}))?/giu)]
  .map(([,digits,mil,other])=>other?0:Number(digits.replace(/\D/g,''))*(mil?1000:1)).filter(n=>n>0 && n<1e6).reduce((a,b)=>a+b,0);
// Reparte la guarnición real: primero lo que dice la defensa escrita y el resto por peso.
function sackLayout(rows,castle){
  const groups=rows.flatMap(p=>p.hero?(p.game.moves||[]).filter(m=>m.status==='there' && ((m.kind==='guard' && m.castle===castle) || (m.kind==='aid' && m.house===castleById(castle).house && castleOfHouse(m.house)?.id===castle))).map(move=>({row:p,move})):[]);
  const men=groups.reduce((n,{move})=>n+sackMen(move)+(move.beasts||[]).length,0), force=groups.reduce((sum,{row,move})=>sum+landForce(row,move),0), base=ownGuards(castleById(castle)), all=men+base, rooms={};
  for(const kind of Object.keys(sackKinds))rooms[kind]={kind,men:0};
  let left=all;
  for(const point of planOf(rows,castle)?.points||[]){
    const spot=Object.keys(sackKinds).find(kind=>sackKinds[kind].find.test(point.place||''))||Object.keys(sackKinds).find(kind=>sackKinds[kind].find.test(point.text));
    if(!spot)continue;
    const asked=menIn(point.text), here=Math.min(left,asked);
    rooms[spot].men+=here;rooms[spot].note=point.text.slice(0,200);left-=here;
  }
  const rest=left;
  for(const [kind,{weight}] of Object.entries(sackKinds)){const n=Math.min(left,Math.round(rest*weight));rooms[kind].men+=n;left-=n;}
  rooms.patio.men+=left;
  const shuffle=list=>{const out=[...list];for(let i=out.length-1;i>0;i--){const j=Math.floor(sackRandom()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;};
  shuffle(['barracones','establos','corrales','almacenes']).forEach((kind,i)=>{rooms[kind].alias=sackAlias.patio[i];rooms[kind].from='patio';rooms[kind].order=i;});
  shuffle(['tesoreria','planta','calabozo']).forEach((kind,i)=>{rooms[kind].alias=sackAlias.torreon[i];rooms[kind].from='torreon';rooms[kind].order=i;});
  Object.assign(rooms.muralla,{from:'afuera',known:true});Object.assign(rooms.patio,{from:'muralla',known:true});Object.assign(rooms.torreon,{from:'patio',known:true});
  // Sin reclutas o sin monturas libres no hay nada que llevarse de allí.
  const hosts=castleById(castle).minor?[]:sackHost(rows,castle);
  rooms.establos.empty=!hosts.some(p=>Object.entries(p.game?.bag?.beasts||{}).some(([species,n])=>n>0 && isRidden(species)));
  rooms.corrales.empty=!hosts.some(p=>stableOf(p.hero,p.game).some(e=>isRecruit(e.species) && e.count>0 && !beastTaken(p,e.id)));
  return {rooms,edges:houseEdges([...groups.map(({row,move})=>sackBand(row,move)),{house:keeperOf(castleById(castle)),men:base,bows:0}],{land:castleById(castle)}),wings:groups.some(({row,move})=>(move.beasts||[]).some(id=>isFlyer(row,id))),per:(force+base)/all,men:all,own:men,kinds:unitList(groups.reduce((sum,{move})=>{for(const [id,n] of Object.entries(move.units||{}))sum[id]=(sum[id]||0)+n;return sum;},{infanteria:base}))};
}
const sackRandom=()=>crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;
const roomKey=(s,id)=>s.rooms?.[id] && !s.rooms[id].known?s.rooms[id].from[0]+s.rooms[id].order:id;
const roomName=(s,id)=>id==='afuera'?'fuera del castillo':id==='camino'?'el camino':s.rooms?.[id]?(s.rooms[id].known?sackKinds[id].name:s.rooms[id].alias):'';
const sackNear=(s,id)=>[...(s.rooms?.[id]?.from?[s.rooms[id].from]:[]),...Object.keys(s.rooms||{}).filter(other=>s.rooms[other].from===id).sort((a,b)=>(s.rooms[a].order??-1)-(s.rooms[b].order??-1))];
const sackLoaded=s=>Object.keys(s.haul||{}).length>0;
const sackAttrs=(row,s)=>{if(!s.person)return null;const attrs={...findHero(row.hero).attrs};for(const key of progressAt(row.game).breaks||[])attrs[key]++;return attrs;};
// Todo lo que suma y resta en una tirada, con su nombre.
function sackMods(row,move,s,verb,target,bonus=0){
  const act=sackVerbs[verb], parts=[], add=(text,n)=>{if(n)parts.push({text,n});}, attrs=sackAttrs(row,s), room=s.rooms?.[target];
  if(act.force){const foe=s.fight?s.fight.men*s.fight.per:s.place==='camino'?s.scene.force:(room?.men||0)*s.per;add('Tu fuerza contra la suya',sackForce(sackPower(row,move,s),foe));for(const e of houseEdges([sackBand(row,move)],{flyers:s.place!=='camino' && !!s.wings}))add(e.text,e.n);if(s.place!=='camino')for(const e of s.edges||[])add(e.text+' (defensa)',-e.n);}
  else if(attrs){const best=act.attrs.reduce((a,b)=>attrs[b]>attrs[a]?b:a);add(attributes[best]?.name||attributes[best]||best,duelMod(attrs[best]));}
  else add('Tu capitán',1);
  if(act.quiet)add('Cuánta gente llevas',sackCrowd(move));
  if(act.quiet && sackLoaded(s))add('Vas cargado',-sackRules.loaded);
  if(act.quiet && s.alarm>1)add('La alarma',1-s.alarm);
  if(s.warned && s.place!=='camino')add('Los avisaron',-sackRules.warned);
  if(verb==='colarse' && room && (room.cleared || room.fooled))add(room.cleared?'Ya no hay guardias':'Guardias distraídos',sackRules.cleared);
  if(verb==='colarse' && target==='muralla' && s.harmed?.murallas)add('La muralla está dañada',2);
  if(verb==='catalejo' && s.harmed?.torres)add('Las torres están dañadas',2);
  if(verb==='buscar' && s.clues?.[s.place])add('Una pista',sackRules.clue);
  if(verb==='esconderse' && s.hid)add('Ya se escondieron',-2*s.hid);
  if(verb==='tomar' && room?.tries)add('Ya lo intentaste',-2*room.tries);
  if(s.edge)add('Ibas con ventaja',s.edge);
  if(s.extra?.n)add(s.extra.text||'El supervisor',s.extra.n);
  if(bonus)add('Tu idea',bonus);
  const total=between(parts.reduce((n,p)=>n+p.n,0),-sackRules.cap,sackRules.cap);
  return {parts,total,need:between(11-total,1,19)};
}
// Lo que se puede hacer ahora mismo.
function sackChoices(s){
  const out=[], add=(verb,target,label,hint='',die=true)=>out.push({id:verb+(target?':'+roomKey(s,target):''),verb,target:target||null,label,hint,die});
  if(s.fight){
    add('pelear',s.fight.room,'Seguir peleando','Otra tirada. Los dos lados pierden gente.');
    add('huir',s.fight.room,'Huir','Vuelves un paso atrás y sueltas la mitad del botín.');
    return out;
  }
  if(s.stage==='encuentro'){
    const {kind,hostile}=s.scene;
    if(!hostile)add('ignorar',null,'Seguir tu camino','No tiras. '+(s.scene.tells?'Avisarán al castillo.':'Su casa se entera de que pasaste.'),false);
    add('colarse',null,'Pasar sin que te vean','Si sale bien, no avisan a nadie.');
    add('distraer',null,'Distraerlos','Los mandas a mirar a otra parte.');
    add('pelear',null,kind==='flota'?'Atacar a los barcos':'Atacarlos','Tiras hasta que un bando caiga.');
    add('regresar',null,'Volver a casa','Se acaba el saqueo sin botín.',false);
    return out;
  }
  if(s.stage!=='dentro')return out;
  const here=s.place, guarded=id=>s.rooms[id] && s.rooms[id].men>0 && !s.rooms[id].cleared;
  if(here==='afuera')add('regresar',null,'Retirarte','Te vas a casa ahora mismo.',false);
  for(const id of sackNear(s,here)){
    const name=roomName(s,id), low=name.replace(/^./,c=>c.toLowerCase());
    if(id==='afuera'){add('colarse',id,'Salir del castillo','El último trayecto. Fuera, el botín es tuyo.');continue;}
    const back=s.rooms[here]?.from===id;
    add('colarse',id,back?joinThe('Volver a '+low):joinThe('Ir a '+low),back?'Un trayecto de vuelta.':guarded(id)?'Entrar sin que te vean.':'Un trayecto más.');
    if(!back && guarded(id)){add('catalejo',id,'Mirar: '+low,'Para saber cuántos hay.');add('distraer',id,'Distraer: '+low,'Para que se vayan de ahí.');add('pelear',id,'Atacar: '+low,'Tiras hasta que un bando caiga.');}
  }
  if(s.rooms[here]){
    const room=s.rooms[here], kind=sackKinds[here];
    if(guarded(here))add('capturar',here,'Capturar a un soldado','Para interrogarlo después.');
    if(guarded(here))add('pelear',here,'Atacar a los de aquí','Tiras hasta que un bando caiga.');
    if(kind.loot && !room.looted && !room.empty)add('tomar',here,{oro:'Llevarte el oro',reclutables:'Llevarte reclutables',objetos:'Llevarte objetos y materiales',montables:'Llevarte una montura'}[kind.loot],kind.loot==='montables'?'Solo con un crítico.':'Con crítico te llevas el doble.');
    if(sackAlias[here] && sackNear(s,here).some(id=>s.rooms[id] && !s.rooms[id].known))add('buscar',here,'Averiguar qué hay en cada puerta','Sin preguntar a nadie.');
    for(const part of kind.harm||[])if(!s.harmed?.[part] && !(part==='establos' && castleById(s.castle)?.minor))add('danar',here+'.'+part,'Dañar: '+sackHarm[part].name.toLowerCase(),'Hace ruido aunque salga bien.');
  }
  if(s.alarm>0 && here!=='afuera')add('esconderse',null,'Esconderse y esperar','Si sale bien, baja la alarma. Cada vez cuesta más.');
  if(s.prisoners>0)for(const [topic,{name,kind}] of Object.entries(sackTopics))if(!s.rooms[kind].known && (s.asked[topic]||0)<s.prisoners)add('preguntar',topic,'Preguntar dónde están '.replace(topic==='oro'?'están ':'\u0000','está ')+name,'Cada prisionero responde una vez.');
  return out;
}
// «a el patio» se escribe «al patio»; los nombres con El mayúscula no se tocan.
const joinThe=text=>text.replace(/(^|\s)([Aa]|de) el (?=\p{Ll})/gu,(_,gap,word)=>gap+(word==='de'?'del ':word+'l '));
const sackSay=(s,entry)=>{s.log=[...s.log,{n:(s.log.at(-1)?.n||0)+1,place:s.place,...entry,...(entry.facts?{facts:joinThe(entry.facts)}:{})}].slice(-sackRules.log);};
const sackAlarm=(s,n,facts)=>{const before=s.alarm;s.alarm=between(s.alarm+n,0,sackRules.alarm);if(s.alarm>before)facts.push(s.alarm>=sackRules.alarm?'Suena la alarma en todo el castillo y se cierran las puertas.':'La alarma sube a '+s.alarm+' de '+sackRules.alarm+'.');};
const sackLive=s=>Object.values(s.rooms||{}).reduce((n,r)=>n+r.men,0)+(s.away||0);
function sackFight(s,room,facts,all=false){
  const men=all?sackLive(s):s.place==='camino'?s.scene.men:s.rooms[room].men, per=s.place==='camino'?s.scene.force/Math.max(1,s.scene.men):s.per;
  if(all){for(const r of Object.values(s.rooms))r.men=0;s.away=0;}
  s.fight={room,men,start:men,per,round:0,all};
  facts.push(all?'Va por ti todo el que queda: '+number.format(men)+' hombres.':'Te hacen frente '+number.format(men)+' hombres.');
}
// Baja de la columna. Devuelve lo perdido en palabras.
function sackHurt(copy,s,pct){
  const move=copy.game.moves.find(m=>m.id===s.move), cut=n=>Math.min(n,Math.max(n?Math.round(n*pct/100):0,0)), units={...move.units}, lost={units:{},recruits:{}}, recruits=[];
  let dead=0;
  for(const [id,n] of Object.entries(units)){const gone=cut(n);if(gone){units[id]=n-gone;lost.units[id]=gone;s.lost[id]=(s.lost[id]||0)+gone;dead+=gone;}if(!units[id])delete units[id];}
  for(const g of move.recruits||[]){const gone=cut(g.count);if(gone){lost.recruits[g.species]=(lost.recruits[g.species]||0)+gone;dead+=gone;}if(g.count-gone>0)recruits.push({...g,count:g.count-gone});}
  // Con poca gente, un mal golpe siempre se lleva al menos a uno.
  if(!dead && pct>=30){const id=Object.keys(units)[0];if(id){units[id]--;if(!units[id])delete units[id];lost.units[id]=1;s.lost[id]=(s.lost[id]||0)+1;dead=1;}else if(recruits[0]){recruits[0]={...recruits[0],count:recruits[0].count-1};lost.recruits[recruits[0].species]=1;dead=1;if(!recruits[0].count)recruits.shift();}}
  setMove(copy,s.move,{units,recruits});
  return dead?lostText(lost):'ninguna';
}
// ¿Hay algo de eso en el castillo? Lo saben quienes abren la puerta.
function sackStock(rows,castleId,kind){
  const hosts=sackHost(rows,castleId), bags=hosts.map(p=>p.game.bag||{});
  if(kind==='oro')return true;
  if(castleById(castleId).minor)return kind==='objetos';
  if(kind==='reclutables')return hosts.some(p=>stableOf(p.hero,p.game).some(e=>isRecruit(e.species) && e.count>0 && !beastTaken(p,e.id)));
  if(kind==='montables')return bags.some(bag=>Object.entries(bag.beasts||{}).some(([species,n])=>n>0 && isRidden(species)));
  return bags.some(bag=>[bag.materials,bag.items].some(list=>Object.values(list||{}).some(n=>n>0))) || rows.some(p=>(p.game?.moves||[]).some(m=>m.kind==='guard' && m.castle===castleId && m.status==='there' && m.units?.suministros>0));
}
// Se acaba el saqueo: heridas de la guarnición, botín, avisos y regreso.
function endSack(rows,book,row,s,now,how){
  const copy=book.edit(row), castle=castleById(s.castle), hosts=sackHost(rows,s.castle), realm=landName(homeRealm(row.hero)), move=copy.game.moves.find(m=>m.id===s.move), alive=move?sackMen(move):0, inside=!!s.rooms;
  // Salir con las manos vacías, con todo el castillo despierto y menos de la mitad viva, también es que te echen.
  if(how==='retirada' && inside && s.alarm>=sackRules.alarm && alive*2<s.men0)how='expulsado';
  const bad=how==='derrota' || how==='expulsado', took=[];
  s.stage='vuelta';s.fight=null;s.ended=now;s.how=how;s.grade=bad?'mal':how==='salida' && sackLoaded(s)?(s.alarm<=1?'perfecto':'bien'):'normal';
  if(Object.keys(s.lost).length)copy.game=ledgerOf(copy.game,s.lost,-1);
  // Los guardias caídos salen de quienes dejaron tropas allí. Los del castillo no son de nadie.
  if(inside && s.killed>0 && s.own>0){
    const rate=Math.min(1,s.killed/Math.max(1,s.men));
    for(const p of rows)for(const m of p.game?.moves||[])if(m.status==='there' && ((m.kind==='guard' && m.castle===s.castle) || (m.kind==='aid' && m.house===castle.house && castleOfHouse(m.house)?.id===s.castle)))wound(book.edit(p),m.id,rate);
  }
  const haul=how==='salida'?s.haul:{}, gain={};
  if(haul.oro){
    const rate=haul.oro, players=hosts.filter(p=>(book.row(p.id).game.bag?.gold||0)>0), seat=!castle.minor && castleOfHouse(castle.house)?.id===s.castle;
    if(seat && players.length)for(const p of players){const other=book.edit(p), n=Math.floor(other.game.bag.gold*rate);if(n>0){other.game.bag={...other.game.bag,gold:other.game.bag.gold-n};gain.gold=(gain.gold||0)+n;}}
    else{
      const chest=coffersOf(rows.map(p=>book.row(p.id)),s.castle,now);
      gain.gold=Math.floor(chest*(rate>=sackRules.gold.critico?sackRules.town.critico:sackRules.town.exito));
      copy.game.coffers={...copy.game.coffers,[s.castle]:{at:now,left:chest-gain.gold}};
    }
    if(gain.gold)took.push(number.format(gain.gold)+' de oro');
  }
  if(haul.reclutables){
    let room=Math.min(alive,recruitRoom(copy));
    for(const p of hosts){
      const other=book.row(p.id), stable=stableOf(p.hero,other.game);
      for(const entry of stable)if(isRecruit(entry.species) && entry.count>0 && room>0 && !beastTaken(other,entry.id)){
        const n=Math.min(room,entry.count,Math.max(1,Math.floor(entry.count*haul.reclutables)));
        const edited=book.edit(p);
        edited.game.stable=stableOf(p.hero,edited.game).map(e=>e.id===entry.id?{...e,count:e.count-n}:e).filter(e=>!isRecruit(e.species) || e.count>0);
        gain.recruits=[...(gain.recruits||[]),{species:entry.species,count:n,xp:entry.xp||0}];room-=n;took.push(recruitLabel(entry.species,n));
      }
    }
  }
  if(haul.objetos && castle.minor){
    gain.supplies=Math.round(sackRules.stock*haul.objetos/sackRules.goods.exito);took.push(number.format(gain.supplies)+' suministros');
  }
  if(haul.objetos){
    for(const p of castle.minor?[]:hosts){
      const bag=book.row(p.id).game.bag||{};
      for(const [name,n] of Object.entries(bag.materials||{})){const k=Math.floor(n*haul.objetos);if(k>0){const other=book.edit(p);other.game.bag={...other.game.bag,materials:{...other.game.bag.materials,[name]:n-k}};gain.materials={...gain.materials,[name]:(gain.materials?.[name]||0)+k};took.push(k+' de '+name.toLowerCase());}}
    }
    const goods=(castle.minor?[]:hosts).flatMap(p=>Object.entries(book.row(p.id).game.bag?.items||{}).filter(([,n])=>n>0).map(([id])=>({p,id})));
    for(let i=0;i<(haul.objetos>=sackRules.goods.critico?3:1) && goods.length;i++){
      const [{p,id}]=goods.splice(Math.floor(sackRandom()*goods.length),1), other=book.edit(p), items={...other.game.bag.items};
      if(!--items[id])delete items[id];
      other.game.bag={...other.game.bag,items};gain.items={...gain.items,[id]:(gain.items?.[id]||0)+1};took.push(shopItems.find(item=>item.id===id)?.name||'un objeto');
    }
    const food=sackSupplies(rows,book,s.castle,haul.objetos>=sackRules.goods.critico?sackRules.supplies.critico:sackRules.supplies.exito);
    if(food){gain.supplies=(gain.supplies||0)+food;took.push(number.format(food)+' suministros');}
  }
  if(haul.montables){
    const wild=hosts.flatMap(p=>Object.entries(book.row(p.id).game.bag?.beasts||{}).filter(([species,n])=>n>0 && isRidden(species)).map(([species])=>({p,species})));
    if(wild.length){
      const {p,species}=wild[Math.floor(sackRandom()*wild.length)], other=book.edit(p), beasts={...other.game.bag.beasts};
      if(!--beasts[species])delete beasts[species];
      other.game.bag={...other.game.bag,beasts};gain.beast=species;took.push(species);
    }
  }
  // Los daños se quedan en el castillo hasta que la casa los pague.
  const harmed=Object.keys(s.broke||{});
  if(harmed.length && hosts.length){
    const lord=hosts.find(p=>p.hero===leaderOf(castle.house))||hosts[0], other=book.edit(lord);
    other.game.damage={...other.game.damage,[s.castle]:{...other.game.damage?.[s.castle],...Object.fromEntries(harmed.map(part=>[part,now]))}};
    if(s.broke.almacenes)sackSupplies(rows,book,s.castle,.2);
  }
  s.gain=gain;s.took=took;
  if(inside){
    if(took.length || harmed.length || s.alarm || s.killed)for(const p of hosts.length?hosts:[row]){const other=book.edit(p);other.game.peace={...other.game.peace,[s.castle]:now+sackRules.peace*36e5};}
    const who=bad?'Fue la Casa '+heroHouseOf(row.hero)+'.':'Nadie sabe qué casa fue: solo que venían '+ofLand(realm)+'.';
    const word=bad?'Intentaron saquear '+castle.name+' y los echaron.':took.length || harmed.length?'Saquearon '+castle.name+'.':s.alarm || s.killed?'Entraron en '+castle.name+' y se fueron con las manos vacías.':'';
    if(word)for(const p of hosts){const other=book.edit(p);other.game=ravenTo(other.game,word+' '+who+(took.length?' Se llevaron: '+took.join(', ')+'.':'')+(harmed.length?' Dañado: '+harmed.map(part=>sackHarm[part].name.toLowerCase()).join(', ')+'.':'')+(s.killed && s.own?' Bajas en la guarnición: '+Math.round(100*Math.min(1,s.killed/s.men))+' %.':''));}
  }
  if(how==='derrota'){
    // Lo que no camina se queda en el castillo.
    const left=Object.fromEntries(Object.entries(s.lost).filter(([id,n])=>n>0 && id!=='barril' && !armyUnits.troops.some(u=>u.id===id)));
    if(inside && hosts.length && Object.keys(left).length){const lord=hosts.find(p=>p.hero===leaderOf(castle.house))||hosts[0], other=book.edit(lord);other.game=ravenTo(ledgerOf(other.game,left,1),'Los saqueadores dejaron atrás: '+unitList(left)+'. Ahora es tuyo.');}
    if(s.person)copy.game=ravenTo(copy.game,'Tu columna cayó en '+(inside?castle.name:'el camino')+'. Tu héroe escapó solo y herido.');
    else{copy.game.captainRest=now+sackRules.captain*36e5;copy.game=ravenTo(copy.game,'Tu columna cayó en '+(inside?castle.name:'el camino')+' y tu capitán murió. Podrás mandar a otro en 3 días.');}
  }
  // De vuelta tarda lo que ya había caminado.
  const way=Math.max(.05,s.stageShare*s.total);
  s.home=now+way*36e5;
  if(move)setMove(copy,s.move,{status:'back',turned:now,home:s.home,arrive:Math.min(move.arrive,now),way});
  copy.game.sack=s;
}
function sackSupplies(rows,book,castle,rate){
  let total=0;
  for(const p of rows)for(const m of p.game?.moves||[])if(m.kind==='guard' && m.castle===castle && m.status==='there'){
    const n=Math.floor((m.units?.suministros||0)*rate);
    if(n>0){const other=book.edit(p);setMove(other,m.id,{units:{...m.units,suministros:m.units.suministros-n}});other.game=ledgerOf(other.game,{suministros:n},-1);total+=n;}
  }
  return total;
}
// Una tirada de combate. Dice lo que pasó y si alguien cayó.
function sackRound(rows,book,row,s,nat,total,zone,facts,now){
  const copy=book.edit(row), f=s.fight, [mine,theirs]=sackLosses[sackEven(nat,total)], dead=Math.min(f.men,Math.ceil(f.men*theirs/100)), saved=['exito','critico'].includes(zone)?winnerLoss(heroHouseOf(row.hero)):1, hurt=sackHurt(copy,s,mine*saved);
  f.men-=dead;f.round++;s.killed+=s.place==='camino'?0:dead;
  facts.push('Caen '+number.format(dead)+' de ellos. Tus bajas: '+hurt+'.'+(saved<1 && mine?' '+passivesOf(heroHouseOf(row.hero)).own.name+': pierdes menos gente.':''));
  const alive=sackMen(copy.game.moves.find(m=>m.id===s.move));
  if(alive<=0){facts.push('No te queda nadie en pie.');if(s.place==='camino')sackScar(rows,book,row,s,true);endSack(rows,book,row,s,now,'derrota');return;}
  if(f.men<=Math.max(2,f.start*.1)){
    s.killed+=s.place==='camino'?0:f.men;
    facts.push(f.men?'Los pocos que quedan huyen. Ganaste.':'No queda ninguno. Ganaste.');
    const room=f.room;s.fight=null;
    if(s.place==='camino')return sackPassed(rows,book,row,s,now,'vencido',facts);
    if(f.all)for(const r of Object.values(s.rooms))r.cleared=true;
    else{Object.assign(s.rooms[room],{men:0,cleared:true,known:true});if(s.rooms[room].from===s.place || s.place===room)s.place=room;sackAlarm(s,1,facts);if(s.alarm>=sackRules.alarm && sackLive(s))sackFight(s,s.place,facts,true);}
  }
}
// Los del puesto también quedan heridos si la pelea no acabó con ellos.
function sackScar(rows,book,row,s,won){
  const f=s.fight, post=s.scene && findPost(rows,book,s.scene.post.id);
  if(!f || !post || f.men>=f.start)return;
  for(const {row:p,move} of menOf(rows,book,s.scene.point,post))wound(book.edit(p),move.id,1-f.men/f.start);
  if(won)for(const p of rows)if(p.hero && heroHouseOf(p.hero)===post.house)sendNews(book,p,Date.now(),Date.now(),{text:'Tu '+postNames[post.kind].toLowerCase()+' en '+placeName(post.point)+' derrotó a un grupo armado que venía '+ofLand(landName(homeRealm(row.hero)))+'.'});
}
// Queda atrás el puesto: la marcha sigue desde donde estaba.
function sackPassed(rows,book,row,s,now,how,facts){
  const {post,point,kind,men}=s.scene, owner=rows.find(p=>p.hero===post.hero), mine=findPost(rows,book,post.id), place=placeName(point);
  if(mine && owner){
    if(how==='vencido'){
      loseMen(book,menOf(rows,book,point,mine));
      if(kind!=='campamento')dropPost(rows,book,mine);
      // Al vigía que tumban no le da tiempo a avisar. Los demás sí cuentan lo que pasó.
      if(kind!=='vigia')for(const p of rows)if(p.hero && heroHouseOf(p.hero)===mine.house)sendNews(book,p,now+newsHours(mine.house,point)*36e5,now,{text:'Atacaron tu '+postNames[kind].toLowerCase()+' en '+place+' y perdiste a los que estaban allí. Venían '+ofLand(landName(homeRealm(row.hero)))+'.'});
    }
    if(how==='visto')sackWarn(rows,book,row,s,mine,now,facts);
  }
  s.stage='marcha';s.scene=null;s.fight=null;s.place='camino';s.start=now;s.way=(1-s.share)*s.total;s.arrive=now+s.way*36e5;
  setMove(book.edit(row),s.move,{start:now,arrive:s.arrive});
}
const findPost=(rows,book,id)=>postsOf(rows.map(r=>book.row(r.id))).find(p=>p.id===id);
// El puesto avisa a su casa. Si es de los suyos, también al castillo que van a saquear.
function sackWarn(rows,book,row,s,post,now,facts){
  const place=placeName(post.point), due=now+newsHours(post.house,post.point)*36e5, target=castleById(s.castle), move=sackMove(book,row,s), men=sackMen(move), about=men<20?'menos de 20':'unos '+number.format(Math.round(men/10)*10), text='Tu '+postNames[post.kind].toLowerCase()+' en '+place+' avisa: pasó un grupo armado de '+about+' hombres. No llevaban estandarte.';
  const friend=knownShip(post.house,target.house);
  for(const p of rows)if(p.hero && heroHouseOf(p.hero)===post.house && !(friend && post.house===target.house))sendNews(book,p,due,now,{text,...(p.hero===post.hero?{note:{id:crypto.randomUUID(),at:now,point:post.point,post:post.kind,kind:'paso',key:s.id+':0',spot:s.spot,text:'Pasó un grupo armado de '+about+' hombres.'}}:{})});
  if(!friend)return facts.push('Avisarán a su casa.');
  if(!s.warned)for(const p of sackHost(rows,s.castle))sendNews(book,p,due,now,{text:'¡Van a saquear '+target.name+'! Los vieron en '+place+': '+about+' hombres sin estandarte. Llegan en '+hoursText(Math.max(.25,(1-s.share)*s.total))+'. Todavía puedes mandar más tropas o cambiar tu defensa.'});
  s.warned=true;facts.push('Avisarán al castillo que vas a saquear.');
}
// Lo que pasa con el tiempo: el camino, los encuentros y las esperas.
function sackTick(rows,book,now){
  for(const row of rows){
    let s=row.hero && book.row(row.id).game.sack;
    if(!s)continue;
    const save=diff=>{const copy=book.edit(row);s={...structuredClone(s),...diff};copy.game.sack=s;return copy;};
    if(s.stage==='vuelta'){
      if(now<s.home || s.paid2)continue;
      const copy=book.edit(row), g=s.gain||{}, bag=copy.game.bag;
      copy.game.bag={...bag,gold:bag.gold+(g.gold||0),materials:Object.entries(g.materials||{}).reduce((all,[k,n])=>({...all,[k]:(all[k]||0)+n}),{...bag.materials}),items:Object.entries(g.items||{}).reduce((all,[k,n])=>({...all,[k]:(all[k]||0)+n}),{...bag.items}),beasts:g.beast?{...bag.beasts,[g.beast]:(bag.beasts?.[g.beast]||0)+1}:bag.beasts};
      if(g.recruits)takeRecruits(copy,g.recruits);
      if(g.supplies)copy.game=ledgerOf(copy.game,{suministros:g.supplies},1);
      copy.game=ravenTo(copy.game,s.took?.length?'Tu saqueo volvió a casa con: '+s.took.join(', ')+'.':'Tu saqueo volvió a casa sin botín.');
      copy.game.sack=null;
      continue;
    }
    if(s.stage==='marcha'){
      const own=heroHouseOf(row.hero), a=castleOfHouse(own), b=castleById(s.castle), share=Math.min(1,s.share+(1-s.share)*(now-s.start)/Math.max(1,s.way*36e5)), live=rows.map(r=>book.row(r.id));
      const hits=postsOf(live).filter(p=>p.kind!=='trampa' && pointById(p.point) && now>=p.ready && p.house!==own && !knownShip(p.house,own) && !s.met.includes(p.id)).map(post=>{
        const point=pointById(post.point), fleet=post.kind==='flota', hit=passOf(a,b,s.mode,point,fleet,s.via), at=s.start+(hit.share-s.share)/Math.max(.001,1-s.share)*s.way*36e5;
        return {post,point,hit,at,near:hit.far<=(fleet?postRules.sail:postRules.eye) && hit.share>s.share && hit.share<=share && at>=post.ready};
      }).filter(h=>h.near).sort((x,y)=>x.hit.share-y.hit.share);
      const found=hits.map(h=>({...h,men:menOf(live,book,h.point.id,h.post).filter(({move})=>move.status==='there' || move.arrive<=h.at)})).find(h=>h.men.length);
      if(found){
        const {post,point,hit,at,men}=found, target=castleById(s.castle), hostile=post.kind!=='vigia' && ['hostil','ambas'].includes(post.mode), spot=alongRoad(roadVia([a,...(s.via||[]),b],s.mode),hit.share), count=postCount(men);
        const ships=post.kind==='flota'?men.reduce((sum,{move})=>sum+armyUnits.ships.reduce((n,u)=>n+(move.units?.[u.id]||0)*u.power,0),0):0;
        const copy=save({stage:'encuentro',share:hit.share,stageShare:hit.share,met:[...s.met,post.id],spot:{x:Math.round(spot.x),y:Math.round(spot.y)},place:'camino',
          scene:{post:{id:post.id,hero:post.hero,house:post.house},point:post.point,kind:post.kind,hostile,men:Math.max(1,count),force:men.reduce((sum,{row:p,move})=>sum+landForce(book.row(p.id),move),0)+ships,tells:knownShip(post.house,target.house),until:Math.max(at,now-1)+sackRules.choose*36e5}});
        const text=(post.kind==='vigia'?'Un vigía te vio en ':post.kind==='flota'?(hostile?'Unos barcos te cierran el paso en ':'Unos barcos te vieron en '):hostile?'Un campamento sale a tu encuentro en ':'Un campamento te vio en ')+placeName(post.point)+'.';
        sackSay(s,{at,facts:text,kind:'encuentro'});copy.game.sack=s;
        copy.game=ravenTo(copy.game,text+' Tu saqueo se detuvo: elige qué hacer en las próximas '+sackRules.choose+' horas.');
        continue;
      }
      if(now>=s.arrive){
        const copy=save({stage:'puertas',share:1,stageShare:1,place:'afuera',until:s.arrive+sackRules.watch*36e5});
        sackSay(s,{at:s.arrive,facts:'Tus hombres se esconden frente a '+castleById(s.castle).name+'. Esperan al supervisor para entrar.',kind:'llegada'});copy.game.sack=s;
        copy.game=ravenTo(copy.game,'Tu saqueo llegó a '+castleById(s.castle).name+'. '+(s.supervisor?'Ya puedes entrar.':'Manda el código '+s.code+' a un supervisor para empezar.'));
      }
    }
    if(s.stage==='encuentro' && now>s.scene.until && !s.fight){
      save({});const facts=[];
      if(s.scene.hostile){facts.push('Pasó el tiempo y tus hombres dieron media vuelta.');sackSay(s,{at:now,facts:facts.join(' '),kind:'tiempo'});endSack(rows,book,row,s,now,'retirada');}
      else{facts.push('Pasó el tiempo y tus hombres siguieron su camino.');sackPassed(rows,book,row,s,now,'visto',facts);sackSay(s,{at:now,facts:facts.join(' '),kind:'tiempo'});book.edit(row).game.sack=s;}
    }
    if(s.stage==='puertas'){
      if(s.supervisor){
        const plan=sackLayout(rows.map(r=>book.row(r.id)),s.castle), copy=save({stage:'dentro',place:'afuera',...plan,harmed:damageOf(rows,s.castle),touched:now});
        sackSay(s,{at:now,facts:'Empieza el saqueo. Estás frente a la muralla de '+castleById(s.castle).name+'.',kind:'inicio'});copy.game.sack=s;
      }else if(now>s.until){
        const copy=save({});sackSay(s,{at:now,facts:'Ningún supervisor entró a tiempo. Tus hombres vuelven y recuperas el oro.',kind:'tiempo'});
        copy.game.bag={...copy.game.bag,gold:copy.game.bag.gold+s.paid};copy.game.sackAt=0;endSack(rows,book,row,s,now,'retirada');
      }
    }
    if((s.stage==='dentro' || (s.stage==='encuentro' && s.fight)) && now>s.touched+sackRules.idle*36e5){
      save({});sackSay(s,{at:now,facts:'Esperaste demasiado. Tus hombres soltaron el botín y escaparon.',kind:'tiempo'});s.haul={};endSack(rows,book,row,s,now,'retirada');
    }
  }
}
// Aplica una elección. El dado ya viene tirado cuando el supervisor corrige.
function sackDo(rows,{player,choice,bonus=0,why='',text='',nat=null},now=Date.now()){
  readBonds(rows);
  const row=rows.find(p=>p.id===player), book=ledgerBook(rows), old=row?.game?.sack;
  ensurePlayer(old && ['encuentro','dentro'].includes(old.stage),'Ahora mismo no hay nada que decidir.');
  const pick=sackChoices(old).find(c=>c.id===choice);
  ensurePlayer(pick,'Eso ya no se puede hacer aquí.');
  const s=structuredClone(old), copy=book.edit(row), facts=[], {verb,target}=pick;
  // Para que el supervisor pueda corregir la última tirada.
  const {prev,...before}=old;
  s.prev={sack:before,moves:row.game.moves,choice,text};
  copy.game.sack=s;s.touched=now;
  const say=(more={})=>{sackSay(s,{at:now,verb,label:pick.label,text,why,facts:facts.join(' '),...more});copy.game.sack=s;return book.out();};
  if(verb==='regresar'){facts.push('Das la orden de volver.');endSack(rows,book,row,s,now,'retirada');s.prev=null;return say();}
  if(verb==='ignorar'){facts.push('Siguen su camino sin mirar atrás.');sackPassed(rows,book,row,s,now,'visto',facts);s.prev=null;return say();}
  const n=nat??Math.floor(sackRandom()*21), move=copy.game.moves.find(m=>m.id===s.move), mods=sackMods(row,move,s,verb,verb==='danar'?target.split('.')[0]:target,between(Math.round(bonus)||0,-sackRules.context,sackRules.context)), zone=sackZone(n,mods.total), good=['exito','critico'].includes(zone), top=zone==='critico';
  const from=s.place;s.edge=0;
  const roll={nat:n,total:mods.total,parts:mods.parts,zone,need:mods.need,from};
  const slip=room=>{if(zone==='humillacion'){sackAlarm(s,2,facts);if(s.alarm<sackRules.alarm && s.rooms?.[room]?.men>0){facts.push('Te vieron.');sackFight(s,room,facts);}}else sackAlarm(s,1,facts);};
  if(verb==='pelear'){
    if(!s.fight)sackFight(s,target,facts);
    sackRound(rows,book,row,s,n,mods.total,zone,facts,now);
    return say(roll);
  }
  if(verb==='huir'){
    const drop=()=>{if(sackLoaded(s)){for(const key of Object.keys(s.haul)){s.haul[key]/=2;if(key==='montables')delete s.haul[key];}facts.push('Sueltan la mitad del botín para correr.');}};
    if(good){
      const f=s.fight;drop();s.fight=null;
      if(s.place==='camino'){s.fight=f;sackScar(rows,book,row,s,false);facts.push('Escapan y vuelven a casa.');endSack(rows,book,row,s,now,'retirada');return say(roll);}
      if(f.all)s.away=f.men;else s.rooms[f.room].men=f.men;
      const step=s.rooms[s.place]?.from||'afuera';
      s.place=step;facts.push(step==='afuera'?'Saltan la muralla y salen del castillo.':'Retroceden hasta '+roomName(s,step).replace(/^./,c=>c.toLowerCase())+'.');
      if(step==='afuera')endSack(rows,book,row,s,now,sackLoaded(s)?'salida':'expulsado');
      return say(roll);
    }
    facts.push('Les cortan la salida.');
    sackRound(rows,book,row,s,Math.min(n,10),0,zone,facts,now);
    return say(roll);
  }
  if(s.place==='camino'){
    if(good){facts.push(verb==='distraer'?'Miran hacia otro lado y tus hombres pasan.':'Pasan sin que nadie los vea.');if(top)s.edge=1;sackPassed(rows,book,row,s,now,'oculto',facts);if(top)facts.push('Van confiados: +1 en la próxima tirada.');}
    else if(zone==='humillacion' || s.scene.hostile){facts.push('Los descubren y se les echan encima.');sackFight(s,null,facts);}
    else{facts.push('Los vieron pasar.');sackPassed(rows,book,row,s,now,'visto',facts);}
    return say(roll);
  }
  const room=s.rooms[target], name=target && s.rooms[target]?roomName(s,target).replace(/^./,c=>c.toLowerCase()):'';
  if(verb==='colarse'){
    if(!good){facts.push(zone==='humillacion'?'Los descubren al intentarlo.':'No encuentran el momento y se quedan donde están.');slip(target==='afuera'?from:target);}
    else if(target==='afuera'){facts.push('Salen del castillo sin que nadie los siga.');s.place='afuera';endSack(rows,book,row,s,now,sackLoaded(s)?'salida':'retirada');}
    else{
      s.place=target;
      if(!room.known){room.known=true;facts.push('Entran en '+name+': '+({barracones:'son los barracones',establos:'son los establos',corrales:'son los corrales',almacenes:'son los almacenes',tesoreria:'es la tesorería',planta:'es la planta alta, donde duerme el señor',calabozo:'es el calabozo'}[target])+'.');}
      else facts.push('Llegan a '+name+' sin que nadie los vea.');
      if(room.men>0 && !room.cleared)facts.push('Hay guardias cerca.');
      if(room.empty)facts.push(target==='establos'?'Solo hay caballos: ninguna montura está libre.':'Las jaulas están vacías.');
      if(top){s.edge=1;facts.push('Van confiados: +1 en la próxima tirada.');}
    }
  }else if(verb==='catalejo'){
    const round=(n,k)=>Math.max(0,Math.round(n/k)*k), men=room.men, k=men>400?50:men>60?10:5;
    room.spy=top?number.format(men)+(men===1?' guardia':' guardias')+' ('+s.kinds+' en todo el castillo)':good?'entre '+number.format(round(men*.8,k))+' y '+number.format(round(men*1.2,k)+(men?k:0)):zone==='fallo'?'hay gente, no se ve cuánta':'';
    facts.push(room.spy?'En '+name+': '+room.spy+'.':'No ven nada, y desde dentro alguien los mira.');
    if(zone==='humillacion')sackAlarm(s,1,facts);
  }else if(verb==='distraer'){
    if(good){const gone=Math.min(room.men,Math.round(room.men*(top?.7+.3*sackRandom():.4+.2*sackRandom())));room.men-=gone;s.away=(s.away||0)+gone;room.fooled=true;facts.push(room.men?'Se van '+number.format(gone)+' guardias de '+name+'.':'Se van todos los guardias de '+name+'.');}
    else{facts.push('Nadie se mueve de su sitio.');sackAlarm(s,zone==='humillacion'?2:1,facts);}
  }else if(verb==='esconderse'){
    s.hid=(s.hid||0)+1;
    if(good){s.alarm=Math.max(0,s.alarm-(top?2:1));facts.push('Pasa el rato y los guardias se calman. La alarma baja a '+s.alarm+'.');}
    else{facts.push(zone==='humillacion'?'Alguien los encuentra en su escondite.':'Los guardias siguen inquietos.');if(zone==='humillacion')sackAlarm(s,1,facts);}
  }else if(verb==='capturar'){
    if(good){const k=Math.min(top?2:1,room.men);s.prisoners+=k;room.men-=k;facts.push(k>1?'Atrapan a dos soldados sin hacer ruido.':'Atrapan a un soldado sin hacer ruido.');}
    else{facts.push('El soldado se les escapa.');slip(target);}
  }else if(verb==='preguntar'){
    const topic=sackTopics[target], place=s.rooms[topic.kind];
    s.asked={...s.asked,[target]:(s.asked[target]||0)+1};
    if(top){place.known=true;facts.push('El prisionero lo dice todo: está en '+place.alias.replace(/^./,c=>c.toLowerCase())+(place.from==='torreon'?', dentro del torreón.':', en el patio.'));}
    else if(good){s.clues={...s.clues,[place.from]:true};facts.push('«Creo que está en '+(place.from==='torreon'?'el torreón':'uno de los edificios del patio')+'».');}
    else{facts.push('El prisionero no suelta palabra.');if(zone==='humillacion'){facts.push('Y grita.');sackAlarm(s,1,facts);}}
  }else if(verb==='buscar'){
    if(good){
      const hidden=sackNear(s,target).filter(id=>s.rooms[id] && !s.rooms[id].known), seen=[];
      for(let i=0;i<(top?2:1) && hidden.length;i++)seen.push(...hidden.splice(Math.floor(sackRandom()*hidden.length),1));
      for(const id of seen){facts.push(s.rooms[id].alias+' es: '+sackKinds[id].name.replace(/^./,c=>c.toLowerCase())+'.');s.rooms[id].known=true;}
    }else{facts.push('No sacan nada en claro.');slip(target);}
  }else if(verb==='tomar'){
    const kind=sackKinds[target].loot;
    if(good && !sackStock(rows,s.castle,kind)){room.looted=true;facts.push({reclutables:'No hay reclutables aquí. El castillo no tiene.',objetos:'El almacén está vacío. No hay nada que llevarse.',montables:'No queda ninguna montura sin jinete.'}[kind]);return say(roll);}
    if(kind==='montables'){
      if(top){room.looted=true;s.haul={...s.haul,montables:1};facts.push('Desatan a una montura sin jinete y se la llevan.');}
      else if(good){room.tries=(room.tries||0)+1;facts.push('La bestia no se deja llevar.');}
      else slip(target);
      room.tries=top?room.tries:Math.max(room.tries||0,1);
    }else if(good){
      room.looted=true;
      const rate=(kind==='oro'?sackRules.gold:sackRules.goods)[zone];
      s.haul={...s.haul,[kind]:rate};
      facts.push({oro:top?'Llenan los sacos con todo el oro que pueden cargar.':'Cargan con una parte del oro.',reclutables:top?'Se llevan a un buen grupo de reclutables.':'Se llevan a unos pocos reclutables.',objetos:top?'Escogen lo mejor del almacén.':'Agarran lo primero que encuentran.'}[kind]);
    }else{facts.push('No logran llevarse nada.');slip(target);}
  }else if(verb==='danar'){
    const [where,part]=target.split('.');
    if(good){s.broke={...s.broke,[part]:true};s.harmed={...s.harmed,[part]:now};facts.push('Quedan dañados: '+sackHarm[part].name.toLowerCase()+'.');if(!top)sackAlarm(s,1,facts);}
    else{facts.push('No logran romper nada.');slip(where);}
  }
  if(s.stage==='dentro' && !s.fight && s.alarm>=sackRules.alarm && sackLive(s)>0)sackFight(s,s.place,facts,true);
  return say(roll);
}
// El supervisor corrige la última tirada con el mismo dado, o le recuerda algo a la IA.
function sackFix(rows,player,{bonus,why},now=Date.now()){
  const row=rows.find(p=>p.id===player), s=row?.game?.sack;
  ensurePlayer(s?.prev && ['encuentro','dentro','marcha'].includes(s.stage) && Number.isInteger(s.log.at(-1)?.nat),'Esa tirada ya no se puede corregir.');
  ensurePlayer(Number.isInteger(bonus) && Math.abs(bonus)<=sackRules.context,'La ventaja va de −3 a +3.');
  const last=s.log.at(-1), {sack,moves,choice,text}=s.prev;
  const back=rows.map(p=>p===row?{...row,game:{...row.game,moves,sack:{...sack,supervisor:s.supervisor,notes:s.notes,extra:s.extra}}}:p), out=sackDo(back,{player,choice,bonus,why:cleanText(why,160)||last.why,text,nat:last.nat},now);
  const mine=out.find(p=>p.id===player);
  mine.game.sack.log.at(-1).fixed=true;
  return out;
}
function sackChanges(rows,input,book,now,{open,columnRoute}){
  const actor=rows.find(p=>p.id===input.player), hero=actor.hero, own=heroHouseOf(hero), me=book.edit(actor), castle=castleById(input.castle);
  ensurePlayer(castle,'Elige un castillo.');
  if(input.action==='repair'){
    const part=input.part, holder=rows.find(p=>p.hero && p.game?.damage?.[castle.id]?.[part]);
    ensurePlayer(typeof part==='string' && Object.hasOwn(sackHarm,part) && holder,'Eso no está dañado.');
    ensurePlayer(governs(hero,castle.id),'Ese castillo no es tuyo.');
    ensurePlayer(me.game.bag.gold>=sackHarm[part].price,'Te falta oro: el arreglo cuesta '+number.format(sackHarm[part].price)+'.');
    me.game.bag.gold-=sackHarm[part].price;
    const copy=book.edit(holder), left={...copy.game.damage[castle.id]};
    delete left[part];copy.game.damage={...copy.game.damage,[castle.id]:left};
    if(!Object.keys(left).length)delete copy.game.damage[castle.id];
    return book.out();
  }
  ensurePlayer(!me.game.sack,'Ya tienes un saqueo en marcha.');
  ensurePlayer(!knownShip(castle.house,own),'No puedes saquear a los tuyos ni a un aliado.');
  const wait=(me.game.sackAt||0)+sackRules.rest*36e5-now, peace=peaceOf(rows,castle.id)-now;
  ensurePlayer(wait<=0,'Solo un saqueo al día. Podrás salir en '+hoursText(Math.ceil(wait/6e4)/60)+'.');
  ensurePlayer(peace<=0,castle.name+' fue saqueado hace poco. Podrás ir en '+restText(peace)+'.');
  ensurePlayer(!besieged(rows,castle.id,now),'Ese castillo ya está sitiado.');
  const person=open(), units=kitUnits(input.kit), recruits=kitRecruits(me,input.kit), load={units,recruits}, men=sackMen(load), price=sackPrice(men);
  delete units.suministros;
  ensurePlayer(person || !(me.game.captainRest>now),'Tu capitán murió hace poco. Podrás mandar a otro en '+restText((me.game.captainRest||0)-now)+'. Puede ir tu héroe.');
  ensurePlayer(men>=1,'Elige a quién mandas.');
  ensurePlayer(men<=sackRules.max,'En un saqueo van '+sackRules.max+' como máximo.');
  ensurePlayer(!(input.kit?.beasts||[]).length,'Las monturas no van a los saqueos.');
  ensurePlayer(me.game.bag.gold>=price,'Te falta oro: con '+men+' cuesta '+number.format(price)+'.');
  const road=columnRoute(castle.id,units), mode=road.sea?'barco':'caballo';
  openWay({from:castleOfHouse(own).id,to:castle.id,mode,via:road.via});
  const total=sackHours(own,castle,mode,road.via), id=crypto.randomUUID();
  me.game.bag.gold-=price;me.game.sackAt=now;
  const move={id,kind:'sack',status:'sack',person,units,beasts:[],recruits,gold:0,gift:false,house:own,realm:castle.realm,castle:castle.id,start:now,arrive:now+total*36e5,way:total,...(road.via?{via:road.via}:{}),...(road.sea?{sea:true}:{})};
  me.game.moves=[...me.game.moves,move];
  if(person)me.game.raid=marker(move,'Saqueo a '+castle.name,hero);
  const code=Array.from({length:5},()=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.floor(sackRandom()*31)]).join('');
  me.game.sack={id,code,move:id,person,castle:castle.id,mode,via:road.via||[],start:now,share:0,stageShare:0,way:total,total,arrive:now+total*36e5,stage:'marcha',place:'camino',men0:men,paid:price,warned:false,alarm:0,met:[],scene:null,fight:null,edge:0,
    haul:{},broke:{},lost:{},killed:0,prisoners:0,asked:{},clues:{},notes:[],extra:null,supervisor:null,touched:now,prev:null,log:[{n:1,at:now,place:'camino',kind:'salida',facts:'Tus hombres salen hacia '+castle.name+' sin estandarte. Son '+men+'.'}]};
  return book.out();
}
// Lo que ve el atacante. Los guardias de cada sitio solo los ve el supervisor.
function sackView(rows,row,boss=false,now=Date.now()){
  const s=row?.game?.sack;
  if(!s)return null;
  const castle=castleById(s.castle), move=(row.game.moves||[]).find(m=>m.id===s.move)||{units:{},recruits:[]}, plan=planOf(rows,s.castle);
  const choices=sackChoices(s).map(({target,...c})=>({...c,room:s.rooms?.[target]?roomKey(s,target):null,target})).map(({target,...c})=>c.die?{...c,...(({total,need,parts})=>({total,need,parts}))(sackMods(row,move,s,c.verb,c.verb==='danar'?target.split('.')[0]:target))}:c);
  // La fuerza de los guardias no se sabe hasta pelear con ellos.
  if(!boss && !s.fight)for(const c of choices)if(c.verb==='pelear'){delete c.total;delete c.need;delete c.parts;}
  return {id:s.id,hero:row.hero,name:row.name,stage:s.stage,castle:s.castle,house:castle.house,person:s.person,code:s.code,supervisor:s.supervisor?.name||null,start:s.start,arrive:s.arrive,home:s.home||null,until:s.stage==='encuentro'?s.scene.until:s.stage==='puertas'?s.until:null,total:s.total,
    men:sackMen(move),men0:s.men0,troops:loadList(move,row),lost:lostText({units:s.lost,recruits:{}}),crowd:sackCrowd(move),alarm:s.alarm,warned:s.warned,place:s.place,placeName:roomName(s,s.place),prisoners:s.prisoners,loot:Object.keys(s.haul||{}),broke:Object.keys(s.broke||{}),took:s.took||null,grade:s.grade||null,how:s.how||null,
    fight:s.fight?{men:s.fight.men,start:s.fight.start,round:s.fight.round,all:!!s.fight.all}:null,scene:s.scene?{kind:s.scene.kind,hostile:s.scene.hostile,point:s.scene.point}:null,spot:s.spot||null,choices,
    rooms:s.rooms?Object.entries(s.rooms).sort(([a,x],[b,y])=>['afuera','muralla','patio','torreon'].indexOf(x.from)-['afuera','muralla','patio','torreon'].indexOf(y.from) || (x.order??-1)-(y.order??-1)).map(([id,r])=>({key:roomKey(s,id),name:roomName(s,id),from:r.from,known:!!r.known,cleared:!!r.cleared,looted:!!r.looted,spy:r.spy||'',here:s.place===id,...(boss?{id,kind:sackKinds[id].name,men:r.men,note:r.note||''}:{})})):[],
    log:s.log.map(({parts,...e})=>({...e,parts})),...(boss?{boss:true,notes:s.notes,extra:s.extra,fixable:!!s.prev && ['encuentro','dentro','marcha'].includes(s.stage) && Number.isInteger(s.log.at(-1)?.nat),plan:plan?{layout:plan.layout,orders:plan.orders}:null,guards:s.kinds||''}:{})};
}

// Una persona de fuera entra con el código a supervisar.
function sackJoin(rows,{code,player,name}){
  const text=String(code||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8), row=rows.find(p=>p.hero && p.game?.sack?.code===text && ['marcha','encuentro','puertas','dentro'].includes(p.game.sack.stage)), me=rows.find(p=>p.id===player);
  ensurePlayer(text.length===5 && row,'No hay ningún saqueo abierto con ese código.');
  const s=row.game.sack, house=heroHouseOf(me?.hero);
  ensurePlayer(row.id!==player,'El código es para otra persona: mándaselo a un supervisor.');
  ensurePlayer(house!==heroHouseOf(row.hero) && house!==castleById(s.castle).house,'No puedes supervisar un saqueo en el que está tu casa.');
  ensurePlayer(!s.supervisor || s.supervisor.player===player,'Ese saqueo ya tiene supervisor: '+s.supervisor?.name+'.');
  const book=ledgerBook(rows), copy=book.edit(row);
  copy.game.sack={...s,supervisor:{player,name,hero:me?.hero||null}};
  if(!s.supervisor)copy.game=ravenTo(copy.game,name+' ya está supervisando tu saqueo.');
  return {id:row.id,changes:book.out()};
}
// Lo que toca el supervisor: guardias de un sitio, una ventaja que dura y recordatorios para la IA.
function sackTune(rows,player,{room,men,extra,note}){
  const row=rows.find(p=>p.id===player), old=row?.game?.sack;
  ensurePlayer(old && ['marcha','encuentro','puertas','dentro'].includes(old.stage),'Ese saqueo ya terminó.');
  const book=ledgerBook(rows), copy=book.edit(row), s=structuredClone(old);
  if(room!==undefined){
    ensurePlayer(s.stage==='dentro' && !s.fight && typeof room==='string' && Object.hasOwn(s.rooms,room) && Number.isInteger(men) && men>=0 && men<=99999,'Escribe cuántos guardias hay.');
    s.rooms[room].men=men;if(men)s.rooms[room].cleared=false;s.prev=null;
  }
  if(extra!==undefined){
    ensurePlayer(extra===null || (Number.isInteger(extra?.n) && Math.abs(extra.n)<=sackRules.context),'La ventaja va de −3 a +3.');
    s.extra=extra?.n?{n:extra.n,text:cleanText(extra.text,60)||'El supervisor'}:null;
  }
  if(note!==undefined){const text=cleanText(note,240);ensurePlayer(text,'Escribe qué quieres recordarle.');s.notes=[...s.notes,text].slice(-6);}
  copy.game.sack=s;
  return book.out();
}
// Da media vuelta mientras camina o espera fuera.
function sackLeave(rows,player,now=Date.now()){
  const row=rows.find(p=>p.id===player), old=row?.game?.sack;
  ensurePlayer(old && ['marcha','puertas'].includes(old.stage),'Ya no puedes dar media vuelta.');
  const book=ledgerBook(rows), copy=book.edit(row), s=structuredClone(old);
  if(s.stage==='marcha')s.stageShare=Math.min(1,s.share+(1-s.share)*(now-s.start)/Math.max(1,s.way*36e5));
  sackSay(s,{at:now,facts:'Das la orden de volver.',kind:'fin'});copy.game.sack=s;
  endSack(rows,book,row,s,now,'retirada');
  return book.out();
}
// ===== Guerra =====
// Empieza con cada héroe y cada tropa donde está en el mapa. Se acaba al tomar el castillo principal o cuando un bando se rinde.
const warRules={price:25000,choose:12,crew:6,helpers:8,away:.5,local:.25,idle:10,peace:72,garrison:400,stay:50,half:.5,near:2,vassals:4,spread:60,need:2,edge:2,cap:12,context:3,cut:.6,kill:1.5,rout:.08,person:1.25,hole:.3,chest:1,loot:.3,barrels:10,log:120,rounds:16,fear:2,fall:3,drop:6,squads:5,tire:3,...settings.war};
const warSteps=[1.25,1.5,1.75,2,2.25,3,4,5,7,10];
const warForce=(mine,theirs)=>theirs<=0?10:mine<=0?-10:mine>=theirs?warSteps.filter(n=>mine/theirs>=n).length:-warSteps.filter(n=>theirs/mine>=n).length;
const warFronts={
  puerta:{name:'La puerta',text:'Los arietes valen el doble aquí.',sky:'estructura',find:/puerta|port[oó]n|entrada|rastrillo|foso|poterna|puente|t[uú]nel|pasadizo/i},
  muralla:{name:'La muralla',text:'Las catapultas y los trebuquetes pegan más fuerte.',sky:'estructura',find:/mural|almena|torres?(?!\s+del?\s+homenaje|[a-záéíóúüñ])|adarve/i},
  mar:{name:'El mar',text:'Solo cuentan los barcos. Quien lo gana desembarca.',sky:'naval'},
  cielo:{name:'El cielo',text:'Solo cuentan las bestias que vuelan. Quien lo domina ayuda a todos.',sky:'vuelo'},
  retaguardia:{name:'La retaguardia',text:'Llegan refuerzos por la espalda. Si nadie los frena, hacen mucho daño.',sky:'tierra'},
  plaza:{name:'La plaza',text:'El último rincón del pueblo.',sky:'tierra',find:/plaza|patio|sal[oó]n|torre[oó]n|casa/i},
  patio:{name:'El patio',text:'Si cae, se abre el camino al torreón.',sky:'tierra',find:/patio|plaza|explanada/i},
  barracones:{name:'Los barracones',text:'Donde duermen los soldados. También abre el camino.',sky:'tierra',find:/barrac|cuartel|dormitorio|establo/i},
  torreon:{name:'El torreón',text:'Quien lo toma, toma el castillo.',sky:'tierra',find:/torre[oó]n|homenaje|sal[oó]n|escalera/i},
  campo:{name:'El campo abierto',text:'Sin muros ni trampas. Gana quien empuje más.',sky:'tierra',find:/campo|centro|frente|llano|flanco|colina/i},
  paso:{name:'El paso',text:'Donde los cercaron. Si lo rompen, buscan la salida.',sky:'tierra',find:/paso|puerta|port[oó]n|camino|entrada|foso|puente|desfiladero|garganta/i},
  alturas:{name:'Las alturas',text:'Desde arriba llueven flechas y rocas. Quien las toma también abre el paso.',sky:'tierra',find:/altura|ladera|risco|arriba|cima|cumbre|colina|monte|pared|[aá]rbol/i},
  salida:{name:'La salida',text:'Lo último que les cierra el camino.',sky:'tierra',find:/salida|salir|adelante|detr[aá]s|escap|huid|huir|final|bloque|barricad/i},
  bocana:{name:'El paso de mar',text:'Barcos contra barcos. Quien no trae barcos pelea mucho peor.',sky:'naval',find:/mar|bah[ií]a|barco|gale[oó]n|cadena|agua|costa|puerto/i}
};
const warStages=castle=>castle.field?[['campo']]:castle.trap?castle.sea?[['bocana']]:[['paso','alturas'],['salida']]:castle.minor?[['puerta','muralla'],['plaza']]:[['puerta','muralla'],['patio','barracones'],['torreon']];
// Lo que ordena cada bando. «own» y «foe» multiplican las bajas propias y las del otro.
const warTactics={
  a:{asalto:{name:'Asalto total',hint:'De frente y con todo.',own:1,foe:1},
    escudos:{name:'Avanzar con escudos',hint:'Pierdes menos gente. Bueno contra las flechas.',own:.75,foe:.8},
    maquinas:{name:'Usar las máquinas',hint:'Necesitas máquinas. Flojo si salen a romperlas.',own:.7,foe:1,siege:true},
    fuego:{name:'Fuego valyrio',hint:'Gasta barriles. Muy fuerte contra quien aguanta dentro.',own:1,foe:1.5,fire:true},
    engano:{name:'Un engaño',hint:'Bueno si se quedan quietos. Malo si salen.',own:.9,foe:.9},
    retirarse:{name:'Retirarse',hint:'Dejas la batalla y vuelves a casa.',leave:true}},
  d:{aguantar:{name:'Aguantar',hint:'Pierdes menos gente. Flojo contra el fuego y los engaños.',own:.7,foe:1},
    flechas:{name:'Lluvia de flechas',hint:'Les matas a más. Flojo contra los escudos.',own:1,foe:1.4},
    salida:{name:'Salir a atacar',hint:'Rompe máquinas y engaños. Arriesgas más.',own:1.2,foe:1.3},
    aceite:{name:'Aceite hirviendo',hint:'Solo en la puerta y la muralla. Muy bueno contra un asalto.',own:.9,foe:1.2,walls:true},
    derrumbe:{name:'Soltar el derrumbe',hint:'Una sola vez. Aplasta a quien ataca de frente.',own:.6,foe:1.9,trap:'derrumbe',fronts:['paso','salida']},
    incendio:{name:'Prender el fuego valyrio',hint:'Gasta barriles. Muy fuerte contra máquinas y escudos.',own:.8,foe:1.7,trap:'fuego',fire:true},
    retirarse:{name:'Retirarse',hint:'Sacas a los tuyos del castillo.',leave:true}}
};
// Qué orden le gana a cuál. Positivo favorece al que ataca.
const warClash={asalto:{aguantar:0,flechas:-1,salida:1,aceite:-2,derrumbe:-3,incendio:-2},escudos:{aguantar:-1,flechas:2,salida:-1,aceite:1,derrumbe:-1,incendio:-3},maquinas:{aguantar:2,flechas:1,salida:-3,aceite:0,derrumbe:-2,incendio:-3},fuego:{aguantar:4,flechas:2,salida:1,aceite:1,derrumbe:-1,incendio:0},engano:{aguantar:2,flechas:1,salida:-2,aceite:1,derrumbe:1,incendio:1}};
const warSides={a:'Atacantes',d:'Defensores',t:'Por su cuenta'}, otherSide=side=>side==='a'?'d':'a';
const conflictsOf=rows=>rows.filter(p=>p.game?.conflict).map(row=>({row,c:row.game.conflict}));
const openWars=rows=>conflictsOf(rows).filter(({c})=>c.stage==='abierta');
const warSide=(c,hero)=>c.sides.a.includes(hero)?'a':c.sides.d.includes(hero)?'d':c.sides.t?.includes(hero)?'t':null;
// ----- Tercer bando
// Quien se mete en una guerra ajena no está con nadie. Al llegar elige a qué ejército ataca y se abre una batalla de campo aparte, en ese mismo lugar.
// «teams» dice quién es cada lado: uno de los dos bandos o una casa de fuera. Dentro de esa batalla, «a» es quien empezó.
const thirdRules={men:300,hold:3,wall:2,houses:4,...settings.third};
const teamHas=(c,team,hero)=>team.side==='t'?!!c.sides.t?.includes(hero) && heroHouseOf(hero)===team.house:c.sides[team.side].includes(hero);
const fightSide=(c,b,hero)=>{if(!hero)return null;if(b?.field)return ['a','d'].find(s=>teamHas(c,b.teams[s],hero))||null;const side=warSide(c,hero);return side==='t'?null:side;};
const lossSide=(b,side)=>b?.field?b.teams[side].side:side;
const teamHouse=(c,team)=>team.side==='t'?team.house:team.side==='a'?c.house:c.foe;
const sameTeam=(x,y)=>x.side===y.side && (x.side!=='t' || x.house===y.house);
const fieldSpot=id=>typeof id==='string' && id.startsWith('campo:')?id.split(':')[1]:null;
const warFor=(rows,hero)=>openWars(rows).find(({c})=>warSide(c,hero))||null;
const farFrom=(a,b)=>Math.hypot(castleById(a).x-castleById(b).x,castleById(a).y-castleById(b).y);
// Los pueblos y castillos pequeños que defienden ese castillo principal. A un rey lo ayudan todos los que le sirven, aunque estén en otro reino; a las demás casas, los más cercanos.
function warZone(c){
  const seat=castleById(c.seat), dragon=seat.realm==='rey-valyria' && (vassalsOf[c.foe] || !Object.values(vassalsOf).flat().includes(c.foe)?c.foe:Object.keys(vassalsOf).find(lord=>vassalsOf[lord].includes(c.foe))), list=castles.filter(x=>x.minor && !x.extra && (!dragon || x.house===dragon) && (x.house==='Bolton'?'rey-rojas':x.realm)===seat.realm && x.house!==c.house && !crownOver(c.house,x.house)).sort((x,y)=>farFrom(x.id,seat.id)-farFrom(y.id,seat.id));
  return (heroHouseOf(realmKings[seat.realm])===c.foe || dragon===c.foe?list:list.slice(0,warRules.vassals)).concat(castles.filter(x=>x.extra && x.house===c.foe)).map(x=>x.id);
}
const warMen=(c,id)=>c.held[id]?0:c.npc[id]??(id===c.seat?warRules.garrison:ownGuards(castleById(id)));
const occupied=(rows,id)=>openWars(rows).some(({c})=>c.held[id] || c.battles[id]);
const warSay=(c,at,text,castle=null,kind='aviso')=>{c.log=[...c.log,{n:(c.log.at(-1)?.n||0)+1,at,text:joinThe(text),kind,...(castle?{castle}:{})}].slice(-warRules.log);};
const warTell=(rows,book,c,text,side=null)=>{for(const p of rows)if(p.hero && (side?c.sides[side].includes(p.hero):warSide(c,p.hero))){const copy=book.quiet(p);copy.game=ravenTo(copy.game,text);}};
const frontMoves=(row,c)=>(row.game?.moves||[]).filter(m=>m.kind==='front' && m.war===c.id);
// ----- Escuadrones
// Cada columna en guerra es un escuadrón con su número. Al llegar se puede dejar junta o repartir en hasta 5, y cada uno va y pelea por su cuenta.
const squadsOf=(row,c)=>frontMoves(row,c).filter(m=>m.status!=='back');
const squadFree=(row,c)=>{const used=squadsOf(row,c).map(m=>m.squad||1);return Array.from({length:warRules.squads},(_,i)=>i+1).find(n=>!used.includes(n))||0;};
const squadFull='Ya tienes '+warRules.squads+' escuadrones. Junta dos o haz volver a uno.';
const carryHero=(me,from,to)=>{if(me.game.raid?.id===from)me.game.raid={...me.game.raid,id:to};};
const warAtName=id=>castleById(id)?.name||'el campamento';
// Donde se pelea: un castillo o el punto de una emboscada.
const trapTitle=(id,name)=>name||placeName(id).replace(/^el /,'').replace(/^las /,'').replace(/^./,ch=>ch.toUpperCase());
function fieldOf(c,id){
  const spot=castleById(fieldSpot(id));
  if(spot)return {id,x:spot.x,y:spot.y,realm:spot.realm,house:spot.house,kind:'campo',field:true,minor:true,spot:spot.id,name:'Campo frente a '+spot.name};
  const castle=castleById(id), point=castle?null:pointById(id);
  return castle||(point && {id,x:point.x,y:point.y,realm:point.realm,house:c?.battles?.[id]?.house||point.house,kind:'paso',trap:true,sea:!!point.sea,minor:true,name:trapTitle(id,c?.battles?.[id]?.name)});
}
const inField=castle=>castle.field?castle.name.replace(/^Campo/,'el campo'):castle.trap?castle.name.startsWith('Camino') || castle.name.startsWith('Afueras') || castle.name.startsWith('Aguas')?castle.name.replace(/^Camino/,'el camino').replace(/^Afueras/,'las afueras').replace(/^Aguas/,'las aguas'):'«'+castle.name+'»':castle.name;
// Lo que un bando puede ordenar en esa batalla. Vacío si se puede; «no» si ni siquiera existe allí.
function tacticOff(b,t,h){
  if(b.field?t.trap || t.walls:!b.trap?t.trap:t.walls)return 'no';
  if(t.trap==='derrumbe'){if(!b.traps.includes('derrumbe'))return 'no';if(b.used)return 'Ya lo soltaste';}
  return t.siege && !(siegeAt(h,'plaza')>0)?'Sin máquinas':t.fire && !barrelsOf(h)?'Sin barriles':'';
}
// Donde acampan los atacantes: el sitio del reino enemigo que les queda más a mano.
function campFor(house,seat,rows){
  const home=castleOfHouse(house), taken=new Set(postsOf(rows).map(p=>p.point)), far=p=>Math.hypot(p.x-home.x,p.y-home.y);
  return waypoints.filter(p=>p.realm===seat.realm && !taken.has(p.id)).sort((a,b)=>far(a)-far(b))[0]?.id||null;
}
// Saca de un escuadrón lo que diga «kit» y forma otro. Devuelve el nuevo.
function splitSquad(me,c,id,kit,person=false){
  const move=me.game.moves.find(m=>m.id===id), squad=squadFree(me,c), units=kitUnits(kit), left={...move.units}, beasts=[...new Set(Array.isArray(kit?.beasts)?kit.beasts:[])], groups=(move.recruits||[]).map(g=>({...g})), taken=[];
  ensurePlayer(squad,squadFull);
  for(const [unit,n] of Object.entries(units)){ensurePlayer(n<=(left[unit]||0),'Ese escuadrón no tiene tantas tropas.');left[unit]-=n;if(!left[unit])delete left[unit];}
  ensurePlayer(beasts.every(b=>(move.beasts||[]).includes(b)),'Una de esas bestias no va en ese escuadrón.');
  for(const [key,value] of Object.entries(kit?.recruits||{})){
    const n=value??0, group=/^\d{1,3}$/.test(key)?groups[key]:null;
    ensurePlayer(Number.isInteger(n) && n>=0 && group && n<=group.count,'Ese escuadrón no tiene tantos reclutas.');
    if(n){group.count-=n;taken.push({...group,count:n});}
  }
  ensurePlayer(!person || move.person,'Tu héroe no va en ese escuadrón.');
  const part={units,beasts,recruits:taken}, rest={units:left,beasts:(move.beasts||[]).filter(b=>!beasts.includes(b)),recruits:groups.filter(g=>g.count>0)};
  ensurePlayer(person || loadedMove(part),'Elige quién va en el escuadrón nuevo.');
  ensurePlayer((move.person && !person) || loadedMove(rest),'Deja a alguien en el otro escuadrón.');
  const next={...structuredClone(move),...part,id:crypto.randomUUID(),squad,person:!!person};
  setMove(me,id,{...rest,person:!!move.person && !person});
  me.game.moves=[...me.game.moves,next];
  if(person)carryHero(me,id,next.id);
  return next;
}
// Reparte por igual entre «n» escuadrones: tropas a partes iguales y bestias una a cada uno, por turnos.
function shareSquad(me,c,id,n){
  const {units,beasts=[],recruits=[]}=me.game.moves.find(m=>m.id===id);
  ensurePlayer(Number.isInteger(n) && n>=2 && n<=warRules.squads,'Elige entre 2 y '+warRules.squads+' escuadrones.');
  ensurePlayer(squadsOf(me,c).length-1+n<=warRules.squads,squadFull);
  const part=(list,count)=>Object.fromEntries(list.map((x,k)=>[x.id??k,Math.floor(count(x)/n)]));
  for(let i=1;i<n;i++){
    // La parte de cada uno nunca vacía un grupo, así que los números de los reclutas no se corren.
    const kit={beasts:beasts.filter((_,k)=>k%n===i),recruits:part(recruits.map(({count},k)=>({id:k,count})),g=>g.count),...Object.fromEntries(Object.entries(armyUnits).map(([g,list])=>[g,part(list,u=>units?.[u.id]||0)]))};
    ensurePlayer(kit.beasts.length || ['recruits',...Object.keys(armyUnits)].some(g=>Object.values(kit[g]).some(Boolean)),'No alcanza para tantos escuadrones.');
    splitSquad(me,c,id,kit);
  }
}
function mergeSquads(me,c,from,into){
  const a=me.game.moves.find(m=>m.id===from), b=me.game.moves.find(m=>m.id===into), units={...b.units};
  for(const [unit,n] of Object.entries(a.units||{}))units[unit]=(units[unit]||0)+n;
  setMove(me,into,{units,beasts:[...(b.beasts||[]),...(a.beasts||[])],recruits:joinRecruits([...(b.recruits||[]),...(a.recruits||[])]),person:!!a.person || !!b.person,hit:[...new Set([...(a.hit||[]),...(b.hit||[])])]});
  me.game.moves=me.game.moves.filter(m=>m.id!==from);
  if(a.person)carryHero(me,from,into);
}
function squadChanges(me,c,action,input,out){
  const mine=id=>me.game.moves.find(m=>m.id===id && m.kind==='front' && m.war===c.id && m.status==='there'), move=mine(input.move);
  ensurePlayer(move,'Ese escuadrón ya no está ahí.');
  // En plena batalla, quien cambia vuelve a dar su orden.
  for(const fight of fightsOf(c,me,move))fight.orders=Object.fromEntries(Object.entries(fight.orders).filter(([key])=>![input.move,input.into].includes(key)));
  if(action==='warSplit'){
    if(input.equal!==undefined)shareSquad(me,c,move.id,input.equal);else splitSquad(me,c,move.id,input.kit,input.person===true);
    return out();
  }
  const other=mine(input.into);
  ensurePlayer(other && other.id!==move.id && other.castle===move.castle,'Tienen que estar en el mismo sitio.');
  if(action==='warMerge')mergeSquads(me,c,move.id,other.id);
  // El héroe cambia de escuadrón.
  if(action==='warLead'){
    ensurePlayer(move.person,'Tu héroe no va en ese escuadrón.');
    setMove(me,move.id,{person:false});setMove(me,other.id,{person:true});carryHero(me,move.id,other.id);
    if(!loadedMove(move))me.game.moves=me.game.moves.filter(m=>m.id!==move.id);
  }
  return out();
}
// Lo que tiene un bando en un sitio. En una batalla de campo, cada lado trae lo suyo desde ese castillo.
function troopsAt(rows,c,id,side){
  const f=c.battles?.[id];
  if(!f?.field)return troopsOn(rows,c,id,side);
  const team=f.teams[side];
  return troopsOn(rows,c,f.spot,team.side).filter(({row,move})=>(team.side!=='t' || heroHouseOf(row.hero)===team.house) && !f.gone?.includes(move.id));
}
function troopsOn(rows,c,id,side){
  return rows.flatMap(p=>p.hero?(p.game.moves||[]).filter(m=>m.status==='there' && (m.kind==='front'?m.war===c.id && m.castle===id && m.side===side:
    side==='d' && !c.held[id] && ((m.kind==='guard' && m.castle===id && governs(p.hero,id)) || (m.kind==='aid' && m.house===c.foe && id===c.seat)))).map(move=>({row:p,move})):[]);
}
const isFlyer=(row,id)=>{const beast=stableOf(row.hero,row.game).find(e=>e.id===id);return !!beast && ['Dragón','Grifo'].includes(kindOf(beast.species)?.name);};
const freeAt=(row,id)=>!row.game.raid && !row.game.travel && castleOf(row)?.id===id;
function hostsAt(rows,c,id,side){
  const all=new Map(), spot=c.battles?.[id]?.spot||id;
  for(const {row,move} of troopsAt(rows,c,id,side)){
    // Lo que ya estaba en el castillo pelea junto.
    const front=move.kind==='front', key=front?move.id:'casa-'+row.hero, host=all.get(key)||{key,id:row.hero,row,moves:[],person:false,squad:front?move.squad||1:0};
    host.moves.push(move);if(move.person && move.kind!=='guard')host.person=true;
    all.set(key,host);
  }
  const list=[...all.values()].sort((a,b)=>a.id===b.id?a.squad-b.squad:0);
  for(const h of list)if(freeAt(h.row,spot) && !list.some(x=>x.id===h.id && x.person))h.person=true;
  for(const h of list)if(h.person && list.some(x=>x.person && wedded(h.id,x.id)))h.wed=true;
  return list.filter(h=>h.moves.some(loadedMove) || h.person);
}
const hostName=(h,list)=>(list.filter(x=>x.id===h.id).length>1?h.squad?'El escuadrón '+h.squad+' de ':'La guarnición de ':'')+findHero(h.id).name;
const hostMen=h=>h.npc?h.men:h.moves.reduce((n,m)=>n+sackMen(m)+(m.beasts||[]).length,0)+(h.person?1:0);
const siegeAt=(h,front)=>h.npc?0:h.moves.reduce((sum,m)=>sum+armyUnits.siege.reduce((n,u)=>n+(u.id==='barril'?0:(m.units?.[u.id]||0)*u.power*(front==='puerta' && u.id==='ariete'?2:front==='muralla' && ['catapulta','trebuquete'].includes(u.id)?1.5:1)),0),0)*(1+(passivesOf(heroHouseOf(h.id)).own.siege||0)/100);
const barrelsOf=h=>h.npc?0:h.moves.reduce((n,m)=>n+(m.units?.barril||0),0);
const hostForce=(h,front)=>hostPower(h,front)*(h.wed?1+bondRules.wed/100:1);
function hostPower(h,front){
  if(h.npc)return ['mar','cielo'].includes(front)?0:h.men;
  // Sin barcos se pelea desde balsas y cubiertas ajenas.
  if(front==='bocana')return hostPower(h,'mar')||.4*hostPower(h,'plaza');
  if(front==='mar')return h.moves.reduce((sum,m)=>sum+(armyUnits.ships.some(u=>m.units?.[u.id]>0)?seaForce(h.row,m):0),0);
  if(front==='cielo')return h.moves.reduce((sum,m)=>sum+landForce(h.row,{units:{},recruits:[],beasts:(m.beasts||[]).filter(id=>isFlyer(h.row,id))}),0);
  return h.moves.reduce((sum,m)=>sum+landForce(h.row,m),0)*(h.person?warRules.person:1)+(h.person?10:0);
}
const bySea=castle=>castle.kind==='puerto' || seaPoints.some(p=>(p.near===castle.id || castle.kind==='pueblo') && Math.hypot(p.x-castle.x,p.y-castle.y)<(castle.kind==='pueblo'?14:34));
function frontsOf(rows,c,b){
  const castle=fieldOf(c,b.castle), list=[...warStages(castle)[b.phase]], all=[...hostsAt(rows,c,b.castle,'a'),...hostsAt(rows,c,b.castle,'d')];
  if(!castle.trap && !b.phase && bySea(castle) && all.some(h=>hostForce(h,'mar')>0))list.push('mar');
  if(!ashOn(castle.realm) && all.some(h=>hostForce(h,'cielo')>0))list.push('cielo');
  if(b.relief.some(r=>r.here && r.men>0))list.push('retaguardia');
  return list;
}
// Quién manda gente a la batalla y en qué ronda llega. Los más cercanos, primero.
function reliefFor(c,id){
  const seat=id===c.seat, list=warZone(c).filter(x=>x!==id && !(castleById(x).extra && farFrom(x,id)>120) && !c.held[x] && !c.battles[x] && !plagueAt(x) && !revoltAt(x) && warMen(c,x)>warRules.stay).sort((x,y)=>farFrom(x,id)-farFrom(y,id)).slice(0,seat?99:warRules.near);
  return list.map(x=>{const men=seat?warMen(c,x)-warRules.stay:Math.floor(warMen(c,x)*warRules.half);c.npc={...c.npc,[x]:warMen(c,x)-men};return {castle:x,men,from:men,due:between(1+Math.round(farFrom(x,id)/warRules.spread),2,4)};});
}
// Un héroe solo no sostiene una batalla: cuentan las tropas.
const warTotal=(rows,c,b,side)=>hostsAt(rows,c,b.castle,side).reduce((n,h)=>n+hostForce(h,b.trap && pointById(b.castle)?.sea?'bocana':'plaza')-(h.person?10:0),0)+(side==='d' && b.by==='a'?b.npc:0);
function openBattle(rows,c,id,by,now){
  const castle=castleById(id), b={castle:id,by,at:now,n:0,until:now+warRules.choose*36e5,phase:0,progress:{},orders:{},npc:by==='a'?warMen(c,id):0,relief:by==='a'?reliefFor(c,id):[],rounds:[],peak:{a:0,d:0},edge:null,oil:0};
  c.battles={...c.battles,[id]:b};
  for(const side of ['a','d'])b.peak[side]=warTotal(rows,c,b,side);
  warSay(c,now,(by==='a'?'Los atacantes cercan ':'Los defensores vuelven por ')+castle.name+'.',id,'batalla');
  if(b.relief.length)warSay(c,now,new Intl.ListFormat('es').format(b.relief.map(r=>castleById(r.castle).name))+(b.relief.length>1?' mandan':' manda')+' gente a ayudar: '+number.format(b.relief.reduce((n,r)=>n+r.men,0))+' hombres.',id);
  return b;
}
// Quién hay en un castillo y a quién puede atacar cada uno. Los dos bandos de la guerra ya pelean por el castillo: entre ellos no hace falta.
function teamsOn(rows,c,spot){
  const there=side=>troopsOn(rows,c,spot,side).filter(({move})=>loadedMove(move) || move.person);
  return [...(there('a').length?[{side:'a'}]:[]),...(there('d').length?[{side:'d'}]:[]),...[...new Set(there('t').map(({row})=>heroHouseOf(row.hero)))].map(house=>({side:'t',house}))];
}
const teamOf=(c,hero)=>{const side=warSide(c,hero);return side==='t'?{side,house:heroHouseOf(hero)}:side?{side}:null;};
const fieldsOf=c=>Object.values(c.battles||{}).filter(b=>b.field);
// Las batallas en las que está metida una tropa: la del castillo y las de campo.
const fightsOf=(c,row,move)=>Object.values(c.battles||{}).filter(b=>b.field?b.spot===move.castle && !b.gone?.includes(move.id) && ['a','d'].some(s=>b.teams[s].side===(move.kind==='front'?move.side:'d') && (b.teams[s].side!=='t' || heroHouseOf(row.hero)===b.teams[s].house)):b.castle===move.castle && move.side!=='t');
function strikesFor(rows,c,hero){
  const me=teamOf(c,hero), row=rows.find(p=>p.hero===hero);
  if(!me || !row || c.stage!=='abierta')return [];
  return [...new Set((row.game.moves||[]).filter(m=>m.status==='there' && (m.kind==='front'?m.war===c.id:m.kind==='guard' && me.side==='d') && castleById(m.castle)).map(m=>m.castle))].map(spot=>({castle:spot,targets:teamsOn(rows,c,spot).filter(team=>!sameTeam(team,me) && (me.side==='t' || team.side==='t')).map(team=>({...team,house:teamHouse(c,team),busy:fieldsOf(c).some(b=>b.spot===spot && ['a','d'].every(s=>sameTeam(b.teams[s],team) || sameTeam(b.teams[s],me))),ally:areAllies(heroHouseOf(hero),teamHouse(c,team))}))})).filter(s=>s.targets.length);
}
function warStrike(rows,{war,castle,player,side,house},now=Date.now()){
  const {book,c}=warOpenCopy(rows,war), me=rows.find(p=>p.id===player), here=strikesFor(rows,c,me?.hero).find(s=>s.castle===castle), target=here?.targets.find(t=>t.side===side && t.house===house), mine=me && teamOf(c,me.hero);
  ensurePlayer(here,'No tienes gente allí.');
  ensurePlayer(target,'Ese ejército ya no está allí.');
  ensurePlayer(!target.busy,'Ya peleas contra ellos.');
  ensurePlayer(!target.ally,'La Casa '+target.house+' es tu aliada. No la puedes atacar.');
  const n=(c.fields||0)+1, id='campo:'+castle+':'+n, foe={side:target.side,...(target.side==='t'?{house:target.house}:{})};
  c.fields=n;
  const b={castle:id,field:true,spot:castle,teams:{a:mine,d:foe},by:'a',at:now,n:0,until:now+warRules.choose*36e5,phase:0,progress:{},rally:0,orders:{},npc:0,relief:[],rounds:[],peak:{a:0,d:0},edge:null,oil:0};
  c.battles={...c.battles,[id]:b};
  for(const s of ['a','d'])b.peak[s]=warTotal(rows,c,b,s);
  ensurePlayer(b.peak.a>0,'Un héroe solo no puede atacar a un ejército. Trae tropas o una montura.');
  const text='La gente de la Casa '+teamHouse(c,mine)+' ataca a la de la Casa '+target.house+' en '+inField(fieldOf(c,id))+'.';
  warSay(c,now,text,id,'batalla');
  for(const p of rows)if(p.hero && p.hero!==me.hero && fightSide(c,b,p.hero)){const copy=book.quiet(p);copy.game=ravenTo(copy.game,text+' Da tus órdenes en las próximas '+warRules.choose+' horas.');}
  return book.out();
}
// Acaba una batalla de campo. Quien pierde se va a casa; la guarnición de un castillo vuelve adentro.
function endField(rows,book,c,id,winner,now){
  const b=c.battles[id], field=fieldOf(c,id), place=inField(field), live=()=>rows.map(r=>book.row(r.id)), loser=otherSide(winner), house=side=>teamHouse(c,b.teams[side]);
  c.duels=(c.duels||[]).filter(d=>d.castle!==id || d.state!=='reto');
  if(b.n)for(const h of hostsAt(live(),c,id,loser))if(h.person && !inDuel(c,h.id) && heroDown(h.row,warRules.drop,sackRandom))warSay(c,now,takeHero(rows,book,c,h.id,captorOf(live(),c,b,winner),'batalla',id,now),id,'rehen');
  for(const {row,move} of troopsAt(live(),c,id,loser))if(move.kind==='front'){const copy=book.edit(row), cur=copy.game.moves.find(m=>m.id===move.id);if(cur)warHome(copy,cur,now);}
  const text='La Casa '+house(winner)+' gana en '+place+'. La gente de la Casa '+house(loser)+(b.teams[loser].side==='d' && !c.held[b.spot]?' se encierra en el castillo.':' se retira.');
  const battles={...c.battles};delete battles[id];c.battles=battles;
  c.past=[...(c.past||[]),{castle:id,name:field.name,field:true,by:'a',winner,houses:{a:house('a'),d:house('d')},n:b.n,at:now,rounds:b.rounds.slice(-4)}].slice(-12);
  warSay(c,now,text,id,'toma');warTell(rows,book,c,text);
  // Si ya no queda nadie cercando el castillo, el asedio termina.
  const siege=c.battles[b.spot];
  if(siege && b.teams[loser].side===siege.by && !hostsAt(live(),c,b.spot,siege.by).length)endBattle(rows,book,c,b.spot,otherSide(siege.by),now);
}
// ----- Emboscadas
// Un punto trampa solo salta en guerra: lo prepara el bando que defiende y cae quien pasa por allí, vaya a un castillo o a su campamento.
const roadsters=(row,move)=>sackMen(move)>0 || (move.beasts||[]).some(id=>!isFlyer(row,id)) || armyUnits.siege.some(u=>move.units?.[u.id]>0);
// En qué parte del camino se pasa por un punto. Una trampa de tierra no corta el mar; la de mar corta a los barcos y a quien cruza a una isla.
function trapPass(a,z,ship,point){
  const inside=hit=>hit.far<=(point.sea?postRules.sail:postRules.eye) && hit.share>trapRules.start && hit.share<1?hit.share:null;
  if(!point.sea){const hit=ship?null:passOf(a,z,'caballo',point,false,[]);return hit && !hit.wet?inside(hit):null;}
  if(ship)return inside(passOf(a,z,'barco',point,true,[]));
  const road=roadVia([a,z],'caballo'), hit={far:Infinity,share:0};
  let from=-1;
  for(const [i,p] of [...road.points,null].entries()){
    if(p && terrain[cellOf(p)]===1){if(from<0)from=i;continue;}
    if(from>=0 && road.marks[i-1]-road.marks[Math.max(0,from-1)]>=trapRules.cross)for(let k=from;k<i;k++){const far=Math.hypot(road.points[k].x-point.x,road.points[k].y-point.y);if(far<hit.far){hit.far=far;hit.share=road.marks[k]/road.length;}}
    from=-1;
  }
  return inside(hit);
}
// A quién le corta el paso un punto: las casas que ataquen ese castillo, pasando por su campamento, y los castillos de la zona desde donde se llega.
function trapCover(seat,point,taken=[]){
  const free=waypoints.filter(p=>p.realm===seat.realm && p.id!==point.id && !taken.includes(p.id)), foes=castles.filter(x=>x.kind==='sede' && x.house!==seat.house && castleOfHouse(x.house)===x && !areAllies(x.house,seat.house) && heroes.some(h=>h.house===x.house)), zone=new Set();
  const cuts=(a,z)=>a.id!==point.id && z.id!==point.id && (trapPass(a,z,false,point)!==null || (point.sea && trapPass(a,z,true,point)!==null)), houses=[];
  for(const foe of foes){
    const camp=[...free].sort((a,b)=>Math.hypot(a.x-foe.x,a.y-foe.y)-Math.hypot(b.x-foe.x,b.y-foe.y))[0];
    if(camp && (cuts(foe,camp) || cuts(camp,seat)))houses.push(foe.house);
    for(const id of warZone({seat:seat.id,house:foe.house,foe:seat.house}))zone.add(id);
  }
  return {houses,towns:[...zone].filter(id=>cuts(castleById(id),seat))};
}
function trapAhead(rows,book,c,row,move,now){
  if(move.side!=='a' || move.status!=='going' || !(move.arrive>move.start))return null;
  // Quien va solo por el aire no cae.
  if(loadedMove(move) && !roadsters(book.row(row.id),move))return null;
  const live=rows.map(r=>book.row(r.id)), a=spotById(move.from), z=spotById(move.castle), houses=new Set(c.sides.d.map(heroHouseOf));
  if(!a || !z)return null;
  return postsOf(live).filter(p=>p.kind==='trampa' && houses.has(p.house) && p.point!==move.from && p.point!==move.castle && !(move.past||[]).includes(p.point) && pointById(p.point)).map(post=>{
    const share=trapPass(a,z,!!move.sea,pointById(post.point));
    return {post,share,at:move.start+share*(move.arrive-move.start)};
  }).filter(t=>t.share!==null && t.at<=now && t.at>=t.post.ready && (c.battles[t.post.point] || menOf(rows,book,t.post.point,t.post).some(({move:m})=>loadedMove(m) && (m.status==='there' || m.arrive<=t.at)))).sort((x,y)=>x.at-y.at)[0]||null;
}
function springTrap(rows,book,c,row,move,{post,share,at}){
  const copy=book.edit(row), id=post.point, live=()=>rows.map(r=>book.row(r.id)), name=findHero(row.hero).name;
  setMove(copy,move.id,{status:'there',castle:id,next:{castle:move.castle,realm:move.realm,left:Math.max(.1,(1-share)*(move.way||0)),sea:!!move.sea}});
  // La gente que iba de camino al punto ya está allí si llegó antes.
  for(const {row:p,move:m} of menOf(rows,book,id,post))if(m.status==='going' && m.arrive<=at)setMove(book.edit(p),m.id,{status:'there'});
  let b=c.battles[id];
  if(b){b.peak.a=Math.max(b.peak.a,warTotal(live(),c,b,'a'));warSay(c,at,name+' cae en la misma emboscada.',id);copy.game=ravenTo(copy.game,'Tu gente cayó en la emboscada de '+inField(fieldOf(c,id))+'. Da tus órdenes en la guerra.');return;}
  const known=rows.some(p=>c.sides.a.includes(p.hero) && (p.game.reports||[]).some(r=>r.trap===id));
  b={castle:id,by:'a',trap:post.id,name:post.name||'',house:post.house,traps:trapsReady(post,at),used:false,known,auto:{},at,n:0,until:at+trapRules.choose*36e5,phase:0,progress:{},orders:{},npc:0,relief:[],rounds:[],peak:{a:0,d:0},edge:null,oil:0};
  c.battles={...c.battles,[id]:b};
  for(const side of ['a','d'])b.peak[side]=warTotal(live(),c,b,side);
  const where=inField(fieldOf(c,id));
  warSay(c,at,'¡Emboscada en '+where+'! La gente de '+name+' cae en la trampa de la Casa '+post.house+'.',id,'batalla');
  for(const p of rows)if(p.hero && warSide(c,p.hero)){
    const side=warSide(c,p.hero), mate=book.quiet(p), mine=hostsAt(live(),c,id,side).some(h=>h.id===p.hero);
    mate.game=ravenTo(mate.game,side==='a'?(mine?'¡Caíste en una emboscada en '+where+'! Da tus órdenes en las próximas '+trapRules.choose+' horas.':'Los tuyos cayeron en una emboscada en '+where+'.'):
      'El enemigo cayó en la trampa de '+where+'.'+(mine?' Entra en la guerra y da tu orden antes de '+trapRules.choose+' horas. Si no llegas, se juega el plan que escribiste.':''));
  }
}
// El plan escrito, convertido en órdenes: lo que nombra, en el orden en que lo escribió.
function trapOrder(rows,c,b,h){
  const plan=planOf(rows,b.castle), stage=warStages(fieldOf(c,b.castle))[b.phase], can=f=>hostForce(h,f)>0, ok=id=>!tacticOff(b,warTactics.d[id],h), bows=h.moves.some(m=>m.units?.arqueros>0 || (m.recruits||[]).some(g=>recruitKinds.Arqueros.includes(g.species)));
  const wants=(plan?.points||[]).flatMap(point=>{
    const text=(point.place?point.place+': ':'')+point.text;
    return [[trapFire,'incendio'],[trapKinds.derrumbe.find,'derrumbe'],[/flech|arquer|ballest|dispar|acribill|virote/i,'flechas'],[/carg(?:a|an|ar)\b|embist|salen? a|atac/i,'salida'],[/aguant|escud|muro de/i,'aguantar']].filter(([find])=>find.test(text)).map(([,tactic])=>({tactic,text,at:text.match(/\S/)?.index||0}));
  });
  const done=b.done||[], pick=wants.find(w=>!done.includes(w.tactic) && ok(w.tactic) && (!warTactics.d[w.tactic].fronts || warTactics.d[w.tactic].fronts.some(f=>stage.includes(f))))||{tactic:bows?'flechas':'aguantar',text:''};
  if(pick.text)b.done=[...done,pick.tactic];
  const only=warTactics.d[pick.tactic].fronts, front=stage.find(f=>(!only || only.includes(f)) && pick.text && warFronts[f].find.test(pick.text) && can(f))||stage.find(f=>(!only || only.includes(f)) && can(f))||stage[0];
  return {front,tactic:pick.tactic,text:pick.text?cleanText(pick.text,220):'',bonus:pick.text?between(b.value??trapRules.plan,0,warRules.context):0,why:pick.text?b.worth||'Lo dejó escrito en su plan.':'',at:Date.now(),auto:true};
}
// Quien vence la emboscada sigue su camino con los que le quedan; si la pierde, vuelve a casa.
function endTrap(rows,book,c,id,winner,now){
  const b=c.battles[id], field=fieldOf(c,id), where=inField(field), live=()=>rows.map(r=>book.row(r.id)), post=postsOf(live()).find(p=>p.id===b.trap), loser=otherSide(winner);
  c.duels=(c.duels||[]).filter(d=>d.castle!==id || d.state!=='reto');
  if(b.n)for(const h of hostsAt(live(),c,id,loser))if(h.person && !inDuel(c,h.id) && heroDown(h.row,warRules.drop,sackRandom))warSay(c,now,takeHero(rows,book,c,h.id,captorOf(live(),c,b,winner),'batalla',id,now),id,'rehen');
  const guards=troopsAt(live(),c,id,'d'), columns=troopsAt(live(),c,id,'a');
  for(const {row,move} of columns){
    const copy=book.edit(row), cur=copy.game.moves.find(m=>m.id===move.id), next=cur.next;
    if(winner==='a' && next)setMove(copy,cur.id,{status:'going',from:id,castle:next.castle,realm:next.realm,start:now,arrive:now+next.left*36e5,way:next.left,past:[...(cur.past||[]),id],next:undefined});
    else{warHome(copy,cur,now);setMove(copy,cur.id,{next:undefined});}
  }
  if(winner==='a'){
    for(const {row,move} of guards){const copy=book.edit(row), cur=copy.game.moves.find(m=>m.id===move.id);if(move.way)setMove(copy,move.id,{status:'back',turned:now,home:now+move.way*36e5});else dropMove(copy,cur);}
    if(post){dropPost(rows,book,post);for(const p of rows)if(p.hero && book.row(p.id).game.plans?.[id] && governs(p.hero,id)){const copy=book.edit(p);copy.game.plans={...copy.game.plans};delete copy.game.plans[id];}}
    for(const p of live())if(p.hero && p.game.castle===id && !p.game.captive){const copy=book.edit(p);delete copy.game.castle;delete copy.game.army;}
  }else if(post)setPost(rows,book,post,{arm:(post.arm||[]).filter(a=>!b.traps.includes(a.kind))});
  const battles={...c.battles};delete battles[id];c.battles=battles;
  c.past=[...(c.past||[]),{castle:id,name:field.name,trap:true,by:'a',winner,n:b.n,at:now,rounds:b.rounds.slice(-4)}].slice(-12);
  const text=winner==='a'?'Los atacantes rompen la emboscada de '+where+' y siguen su camino.':'La emboscada de '+where+' funciona. Los atacantes que quedan se retiran.';
  warSay(c,now,text,id,'toma');warTell(rows,book,c,text+(winner==='d'?' Las trampas se gastaron: hay que prepararlas otra vez.':''));
}
const warHours=(from,to,{mode='caballo',via=null}={},now=Date.now())=>{
  if(from===to)return 0;
  const a=realmOf(from), z=realmOf(to), hours=marchHours(from,to,'invade')*(a===z?warRules.local:warRules.away)*(mode==='barco'?.85:1)*skyTravel(a,z,now);
  return Math.max(.5,Math.round(4*stretched(hours,routeStretch(from,to,mode,via)))/4);
};
// Baja de una columna. «kinds» dice qué se pierde: soldados, máquinas, barcos o suministros.
function bleed(copy,id,rate,kinds){
  const move=copy.game.moves.find(m=>m.id===id), units={...move.units}, lost={}, fallen={}, group={troops:armyUnits.troops.filter(u=>u.id!=='suministros'),siege:armyUnits.siege,ships:armyUnits.ships,food:armyUnits.troops.filter(u=>u.id==='suministros')};
  for(const kind of kinds)for(const {id:unit} of group[kind]){
    const gone=Math.min(units[unit]||0,Math.round((units[unit]||0)*rate));
    if(gone){lost[unit]=gone;units[unit]-=gone;if(!units[unit])delete units[unit];}
  }
  const recruits=(move.recruits||[]).map(g=>{const gone=kinds.includes('troops')?Math.min(g.count,Math.round(g.count*rate)):0;if(gone)fallen[g.species]=(fallen[g.species]||0)+gone;return {...g,count:g.count-gone};}).filter(g=>g.count>0);
  if(Object.keys(lost).length)copy.game=ledgerOf(copy.game,lost,-1);
  setMove(copy,id,{units,recruits});
  return {units:lost,recruits:fallen};
}
const menGone=l=>Object.entries(l.units).reduce((n,[id,x])=>n+(id==='suministros'?0:x),0)+Object.values(l.recruits).reduce((n,x)=>n+x,0);
function noteLost(c,side,lost){
  const all=c.lost[side]||(c.lost[side]={units:{},recruits:{}});
  for(const group of ['units','recruits'])for(const [id,n] of Object.entries(lost[group]))all[group][id]=(all[group][id]||0)+n;
}
// Una columna vuelve a casa desde donde está.
function warHome(copy,move,now){
  const seat=castleOfHouse(heroHouseOf(copy.hero)).id, here=move.status==='there'?move.castle:move.from, way=move.status==='going'?Math.max(.05,Math.min((now-move.start)/36e5,move.way)):warHours(here,seat,{},now);
  setMove(copy,move.id,{status:'back',from:move.status==='going'?move.castle:here,to:seat,turned:now,home:now+way*36e5,way});
}
function dropWarMove(copy,move){
  dropMove(copy,move);
  if(move.person){delete copy.game.place;delete copy.game.castle;delete copy.game.army;}
}
// ----- Duelos en plena batalla y rehenes
// Nadie muere: quien cae queda inconsciente y se lo llevan. Solo el héroe que lo tiene puede soltarlo, y lo que pida a cambio se arregla en Discord.
const heroCon=row=>{const attrs={...findHero(row.hero).attrs};for(const key of progressAt(row.game||{xp:0}).breaks||[])attrs[key]++;return duelMod(attrs.constitucion);};
const inDuel=(c,hero)=>(c.duels||[]).find(d=>d.from===hero || d.to===hero)||null;
const hostagesOf=rows=>rows.filter(p=>p.hero && p.game?.captive).map(p=>({hero:p.hero,by:p.game.captive.by,castle:p.game.captive.castle,at:p.game.captive.at,how:p.game.captive.how}));
const loLa=id=>/^f/i.test(findHero(id)?.info?.find(([name])=>name==='Género')?.[1]||'')?'la':'lo';
// Quién se lo lleva: el héroe más fuerte que esté allí; si no hay ninguno, el que manda en ese bando.
function captorOf(rows,c,b,side){
  const hosts=hostsAt(rows,c,b.castle,side).filter(h=>!h.row.game.captive), best=list=>list.sort((x,y)=>hostForce(y,'plaza')-hostForce(x,'plaza'))[0]?.id;
  const team=b.field?b.teams[side]:{side};
  return best(hosts.filter(h=>h.person))||best(hosts)||(team.side==='t'?c.sides.t?.find(id=>heroHouseOf(id)===team.house):null)||(team.side==='a'?c.leader:speakerOf(c.foe,rows));
}
// Devuelve cómo se cuenta. Un héroe menor de edad nunca queda preso: los suyos lo sacan de allí.
function takeHero(rows,book,c,hero,by,how,id,now){
  const row=rows.find(p=>p.hero===hero), copy=book.edit(row), name=findHero(hero).name, taker=findHero(by).name, seat=castleOfHouse(heroHouseOf(by)), place=inField(fieldOf(c,id));
  for(const m of [...copy.game.moves||[]])if(m.kind==='front' && m.person){if(loadedMove(m))setMove(copy,m.id,{person:false});else dropMove(copy,m);}
  copy.game.raid=null;delete copy.game.place;delete copy.game.castle;delete copy.game.army;
  if(!grownUp(hero)){
    copy.game=ravenTo(copy.game,'Caíste en '+place+', pero los tuyos te sacaron de allí. Ya estás en casa.');
    return name+' cae, pero los suyos '+loLa(hero)+' sacan de allí y vuelve a casa.';
  }
  const text=how==='duelo'?name+' queda inconsciente en su duelo con '+taker+', que se '+loLa(hero)+' lleva como rehén.':name+' cae inconsciente en la pelea. '+taker+' se '+loLa(hero)+' lleva como rehén.';
  copy.game.captive={by,house:heroHouseOf(by),war:c.id,castle:seat.id,at:now,how,code:c.code,boss:c.supervisor?.player||null};
  copy.game.raid={...marker({id:'rehen-'+crypto.randomUUID(),start:now},'Rehén de '+taker,hero),captive:true};
  if(seat.realm!==homeRealm(hero))copy.game.place=seat.realm;
  copy.game.castle=seat.id;
  copy.game=ravenTo(copy.game,'Quedaste inconsciente en '+place+' y '+taker+' te tiene como rehén en '+seat.name+'. Hablen en Discord: '+taker+' decide cuándo liberarte.');
  const other=book.quiet(rows.find(p=>p.hero===by));
  other.game=ravenTo(other.game,'Tienes a '+name+' como rehén. Decidan en Discord y, cuando quieras, '+(loLa(hero)==='la'?'libérala':'libéralo')+' en Mi gestión.');
  return text;
}
function letGo(book,row,text){
  const copy=book.edit(row);
  delete copy.game.captive;delete copy.game.place;delete copy.game.castle;delete copy.game.army;
  if(copy.game.raid?.captive)copy.game.raid=null;
  copy.game=ravenTo(copy.game,text);
}
// Si un héroe aguanta de pie cuando a los suyos les va muy mal.
const heroDown=(row,limit,roll)=>Math.floor(roll()*21)+heroCon(row)+Math.round((passivesOf(heroHouseOf(row.hero)).own.fall||0)/passiveRules.fall)<=limit;
// A quién puede retar: una vez por batalla, héroe contra héroe, los dos en persona.
function dareTargets(rows,c,b,hero){
  const side=fightSide(c,b,hero), me=side && hostsAt(rows,c,b.castle,side).find(h=>h.id===hero && h.person);
  if(!me?.person || !grownUp(hero) || inDuel(c,hero) || (b.dared||[]).includes(hero))return [];
  return hostsAt(rows,c,b.castle,otherSide(side)).filter(h=>h.person && grownUp(h.id) && !inDuel(c,h.id) && b.refused?.[h.id]!==b.n+1).map(h=>h.id);
}
function warDare(rows,{war,castle,player,to},now=Date.now()){
  const {book,c}=warOpenCopy(rows,war), me=rows.find(p=>p.id===player), b=typeof castle==='string' && Object.hasOwn(c.battles,castle)?c.battles[castle]:null;
  ensurePlayer(b && fightSide(c,b,me?.hero),'Esa batalla ya terminó.');
  ensurePlayer(!(b.dared||[]).includes(me.hero),'Ya retaste a alguien en esta batalla.');
  ensurePlayer(dareTargets(rows,c,b,me.hero).includes(to),'No puedes retar a ese héroe ahora.');
  const name=findHero(me.hero).name, foe=findHero(to).name;
  b.dared=[...(b.dared||[]),me.hero];
  c.duels=[...(c.duels||[]),{id:crypto.randomUUID(),castle,from:me.hero,to,side:fightSide(c,b,me.hero),at:now,until:b.until,state:'reto',ai:[]}];
  warSay(c,now,name+' reta a duelo a '+foe+'.',castle,'duelo');
  const other=book.quiet(rows.find(p=>p.hero===to));other.game=ravenTo(other.game,name+' te reta a duelo en '+inField(fieldOf(c,castle))+'. Si no contestas antes de que acabe la ronda, la IA peleará por ti.');
  return book.out();
}
function warReply(rows,{war,duel,player,accept},now=Date.now()){
  const {book,c}=warOpenCopy(rows,war), me=rows.find(p=>p.id===player), d=(c.duels||[]).find(x=>x.id===duel), b=d && c.battles[d.castle];
  ensurePlayer(b && d.state==='reto' && d.to===me?.hero,'Ese reto ya no está en pie.');
  const name=findHero(d.to).name, foe=findHero(d.from).name, other=book.quiet(rows.find(p=>p.hero===d.from));
  if(accept===true){
    c.duels=c.duels.map(x=>x.id===d.id?{...x,state:'pelea',until:now+warRules.choose*36e5}:x);
    warSay(c,now,name+' acepta el duelo con '+foe+'.',d.castle,'duelo');
    other.game=ravenTo(other.game,name+' aceptó tu duelo en '+inField(fieldOf(c,d.castle))+'. Entra antes de '+warRules.choose+' horas: si no, la IA peleará por ti.');
  }else{
    c.duels=c.duels.filter(x=>x.id!==d.id);
    b.fear={...b.fear,[fightSide(c,b,d.to)]:{n:b.n+1,text:name+' se negó al duelo'}};b.refused={...b.refused,[d.to]:b.n+1};
    warSay(c,now,name+' se niega a pelear con '+foe+'. Sus tropas pierden ánimo.',d.castle,'duelo');
    other.game=ravenTo(other.game,name+' se negó a pelear contigo. Sus tropas pelean peor esta ronda.');
  }
  return book.out();
}
// Se cierra la ronda: quien no contestó pelea igual, y la IA lo lleva.
function dareCall(rows,book,c,id,now){
  for(const d of c.duels||[])if(d.castle===id && d.state==='reto'){
    c.duels=c.duels.map(x=>x.id===d.id?{...x,state:'pelea',ai:[d.to],until:now+warRules.choose*36e5}:x);
    const name=findHero(d.to).name, foe=findHero(d.from).name;
    warSay(c,now,name+' no contesta, pero '+foe+' '+loLa(d.to)+' busca entre la gente y empieza el duelo.',id,'duelo');
    for(const [hero,text] of [[d.from,name+' no contestó, así que '+loLa(d.to)+' lleva la IA. Entra a pelear antes de '+warRules.choose+' horas.'],[d.to,'No contestaste el reto de '+foe+'. La IA pelea por ti, pero todavía puedes entrar al duelo.']]){const copy=book.quiet(rows.find(p=>p.hero===hero));copy.game=ravenTo(copy.game,text);}
  }
}
// El duelo terminó. «winner» es 0 si ganó quien retó, 1 si ganó el otro y null si nadie pudo.
function warDuelEnd(rows,{war,duel,winner},now=Date.now()){
  const found=conflictsOf(rows).find(({c})=>c.id===war), old=found?.c.duels?.find(d=>d.id===duel);
  if(!old)return [];
  const book=ledgerBook(rows), copy=book.quiet(found.row), c=copy.game.conflict=structuredClone(copy.game.conflict), b=c.battles[old.castle];
  c.duels=c.duels.filter(d=>d.id!==duel);
  if(winner!==0 && winner!==1){warSay(c,now,findHero(old.from).name+' y '+findHero(old.to).name+' acaban agotados. Nadie se lleva a nadie.',old.castle,'duelo');return book.out();}
  const won=winner?old.to:old.from, lost=winner?old.from:old.to, side=fightSide(c,b,lost), name=findHero(lost).name;
  if(rows.find(p=>p.hero===lost)?.game.captive || !rows.some(p=>p.hero===won) || !rows.some(p=>p.hero===lost))return book.out();
  warSay(c,now,takeHero(rows,book,c,lost,won,'duelo',old.castle,now),old.castle,'rehen');
  if(b){
    b.fear={...b.fear,[side]:{n:b.n+1,text:'Vieron caer a '+name}};
    if(Object.keys(b.orders).length && !warWait(rows.map(r=>book.row(r.id)),c,b).length)warRound(rows,book,c,old.castle,now);
  }
  return book.out();
}
// Cuando no hay nadie mirando, los dos héroes pelean solos hasta el final.
function duelAlone(d,roll){
  while(!d.over){d.sides.forEach((s,i)=>{if(!s.pick)s.pick=npcPick(d,i,roll);});duelTurn(d,roll);}
  return d;
}
const warDuelPlace=(castle,phase)=>castle.field?'el barro, entre los dos ejércitos, en '+inField(castle):castle.trap?castle.sea?'la cubierta de un barco, en '+inField(castle):'el camino, en plena emboscada, en '+inField(castle):phase?'el patio de '+castle.name+', entre los dos ejércitos':'el barro, frente a la puerta de '+castle.name;
// ===== Pelea de bestias =====
// Monturas con su jinete, hasta 6 por bando. Todos eligen a la vez, tiran un d20 y la página decide; la IA solo lo cuenta.
// Hay dos distancias: cerca se muerde y lejos solo llegan los poderes. Las que vuelan empiezan arriba.
const beastRules={choose:60,turns:40,crew:6,recharge:3,high:2,run:2,base:19,misses:3,hurt:3,tired:1,left:4,leftRounds:2,win:2,refuse:2,
  group:10,groups:5,each:3,smash:[2,4],smashTop:[5,8],smashNeed:12,hours:12,
  passes:3,alone:2,rest:24,shot:5,luck:15,slip:10,free:5,need:2,gate:3,wall:2,kill:.05,cap:.2,hide:.3,...settings.beastDuel};
const beastMoves={
  atacar:{name:'Atacar',stat:'fuerza',aim:true,hint:'Garras, colmillos, cuernos o pinzas. Solo de cerca.'},
  esquivar:{name:'Esquivar',stat:'rapidez',hint:'Evita todo el golpe o lo recibe entero.'},
  aguantar:{name:'Aguantar',stat:'dureza',hint:'Recibe menos de la mitad. Contra el fuego protege poco.'},
  esperar:{name:'Esperar y morder',stat:'fuerza',hint:'Si vienen a morderte o se acercan, muerdes primero. Si nadie viene, pierdes el turno.'},
  acercarse:{name:'Acercarse',stat:'rapidez',aim:true,hint:'Bajas o alcanzas al que se aleja. El turno siguiente atacas mejor.'},
  alejarse:{name:'Alejarse',stat:'rapidez',hint:'De cerca ya no te alcanzan. El fuego sí, y duele más.'},
  rugir:{name:'Rugir',stat:'porte',aim:true,hint:'El rival tira peor el turno siguiente.'},
  poder:{name:'Poder',stat:'porte',aim:true,hint:'El de su especie. Se recarga en 3 turnos.'},
  destruir:{name:'Romper escorpiones',stat:'fuerza',hint:'Atacas las máquinas del castillo en vez de a otra bestia.'}
};
// Qué hace el poder de cada especie. «lejos» alcanza a cualquiera; los demás piden estar cerca.
const beastPowers={
  'Dragón':{par:0.89,name:'Fuego',far:true,mult:1.3,cover:.75,hit:[['quema',4,3]],hint:'Llega lejos y quema varios turnos. Cubrirse no basta.',verb:'lanza una llamarada'},
  'Dragón valyrio':{par:0.89,name:'Fuego',far:true,mult:1.3,cover:.75,hit:[['quema',4,3]],hint:'Llega lejos y quema varios turnos. Cubrirse no basta.',verb:'lanza una llamarada'},
  'Dragón de hielo':{par:1.01,name:'Aliento helado',far:true,mult:1.2,cover:.7,hit:[['lento',5,2],['torpe',2,2]],hint:'Llega lejos y deja lento al rival.',verb:'suelta un aliento helado'},
  Grifo:{par:1.05,name:'Aliento gélido',far:true,mult:1.15,cover:.7,hit:[['lento',5,2],['torpe',2,2]],hint:'Llega lejos y deja lento al rival.',verb:'suelta un aliento gélido'},
  'Drake valyrio':{par:0.86,name:'Ascuas',far:true,mult:1.15,near:1.45,cover:.75,hit:[['quema',3,2]],hint:'Ráfaga corta de fuego. De cerca pega mucho más.',verb:'escupe una ráfaga de ascuas'},
  'Cocatriz valyria':{par:0.97,name:'Veneno',far:true,mult:.8,cover:.6,hit:[['veneno',5,3]],hint:'Escupe una ponzoña que hace daño varios turnos.',verb:'escupe su veneno'},
  Hipocampo:{par:1.01,name:'Chorro de agua',far:true,mult:1,cover:.6,push:true,hit:[['expuesto',25,2]],hint:'Lo saca de equilibrio: recibe más daño. A quien está arriba lo hace bajar.',verb:'lanza un chorro de agua'},
  Mamut:{par:1.04,name:'Embestida',mult:1.75,cover:.8,miss:[['expuesto',25,2]],hint:'Muy fuerte, y aguantar casi no sirve. Si la esquivan, queda abierto.',verb:'embiste con todo su peso'},
  'Escorpión gigante':{par:0.96,name:'Aguijón',mult:1,cover:.7,bonus:2,hit:[['veneno',5,3],['lento',4,2]],hint:'Sujeta con las pinzas y envenena.',verb:'sujeta con las pinzas y clava el aguijón'},
  'Ciervo gigante':{par:0.90,name:'Astas',guard:true,bonus:6,mult:1.8,hint:'Baja la cabeza: a quien venga a morderlo le devuelve el golpe. Si nadie viene, embiste al que eligió.',verb:'baja las astas'},
  'Tortuga gigante':{par:1.21,name:'Caparazón',shell:.15,heal:9,self:true,hint:'Casi nada le hace daño este turno, y se repone un poco.',verb:'se mete en el caparazón'},
  'Kirin valyrio':{par:1.15,name:'Presencia',awe:3,heal:12,self:true,hint:'Intimida a todos los rivales, se repone y se quita los males.',verb:'se planta y mira a los suyos y a los otros'}
};
const beastStates={quema:'Se quema',veneno:'Envenenada',lento:'Lenta',torpe:'Asustada',expuesto:'Abierta',impulso:'Con impulso',furia:'Con rabia'};
const isWinged=species=>['Dragón','Grifo'].includes(kindOf(species)?.name), isSwimmer=species=>['Montura marina','Coloso marino'].includes(kindOf(species)?.name);
const beastFit=(entry,now=Date.now())=>!!entry && isRidden(entry.species) && !(entry.hurt>now);
const beastFx=(f,id)=>f.fx.filter(x=>x.id===id).reduce((n,x)=>n+x.n,0);
// Los puntos que le subió su jinete, comparados con los que tendría repartidos por igual. De 0 a 5.
function beastAttrs(view){
  const {kind}=view, avg=Math.max(1,kind.points(view.level)/kind.stats.length), top=Math.min(5,1+Math.floor(view.level/8)), part=(...names)=>{const name=names.find(n=>kind.stats.includes(n));return name?between(Math.round(2*(view.stats?.[name]||0)/avg),0,top):0;};
  return {fuerza:part('Fuerza'),rapidez:part('Agilidad','Velocidad'),dureza:part('Resistencia','Durabilidad'),piel:part('Vitalidad','Durabilidad'),porte:part('Poder','Tamaño')};
}
function beastFighter(row,id,side,{hp=100,auto=false}={}){
  const entry=stableOf(row.hero,row.game).find(e=>e.id===id), view=beastView(entry,Date.now(),growthRate(row.hero,entry.species)), hero=findHero(row.hero), attrs={...hero.attrs}, fly=isWinged(entry.species);
  for(const key of progressAt(row.game||{xp:0}).breaks||[])attrs[key]++;
  return {id,hero:row.hero,rider:hero.name,house:hero.house,side,name:view.name,species:view.species,level:view.level,stats:beastAttrs(view),lead:between(Math.floor(duelMod(Math.max(attrs.sabiduria,attrs.carisma))/2),0,3),
    fly,hp,far:fly,high:0,run:0,wait:0,fx:[],pick:null,aim:null,last:null,streak:0,missed:0,auto,out:null};
}
// Bestias salvajes para practicar y para las pruebas: mismas reglas, sin dueño.
const beastEdge=(a,b)=>between(Math.round((a.level-b.level)/6),-5,5), beastForce=(a,b)=>between(Math.sqrt((20+a.level)/(20+b.level)),.7,1.45);
const beastPower=f=>beastPowers[f.species]||beastPowers.Mamut, inPlay=f=>!f.out, beastFoes=(d,i)=>d.fighters.map((f,j)=>({f,j})).filter(({f})=>inPlay(f) && f.side!==d.fighters[i].side).map(({j})=>j);
const newBeastFight=({fighters,castle=null,place=''})=>({fighters,castle,place,turn:0,log:[],over:null});
const castleGroups=k=>k?Math.min(beastRules.groups,Math.floor(k.bolts/beastRules.group)):0;
// Reparte los grupos de escorpiones: juntos, hasta 3 al primero y el resto al siguiente; repartidos, uno a cada uno.
function aimGroups(groups,list,aim){
  const order=[...list].sort((a,b)=>(b.id===aim?.first)-(a.id===aim?.first) || b.level-a.level), out={};
  if(!order.length)return out;
  for(let g=0;g<groups;g++){
    const next=aim?.mode==='repartir'?order.filter(f=>(out[f.id]||0)<beastRules.each).sort((a,b)=>(out[a.id]||0)-(out[b.id]||0))[0]:order.find(f=>(out[f.id]||0)<beastRules.each);
    if(!next)break;out[next.id]=(out[next.id]||0)+1;
  }
  return out;
}
const tough=f=>f.level>100?.5:1;
// Por qué no se puede usar un movimiento. Vacío si se puede.
function beastBlock(d,i,move,aim=null){
  const me=d.fighters[i], foes=beastFoes(d,i), foe=aim===null?null:d.fighters[aim], valid=aim===null || foes.includes(aim), p=beastPower(me);
  if(typeof move!=='string' || !Object.hasOwn(beastMoves,move))return 'Elige qué hace tu bestia.';
  if(!valid)return 'Elige a un rival que siga en pie.';
  if(d.duel && move==='alejarse' && me.run>=1)return 'En un duelo no se huye.';
  if(me.far && me.high>=beastRules.high && !['acercarse','alejarse'].includes(move))return me.fly?'Ya llevas '+beastRules.high+' turnos arriba: baja o escapa.':'Ya llevas '+beastRules.high+' turnos lejos: acércate o escapa.';
  const near=j=>!d.fighters[j].far, some=find=>aim===null?foes.some(find):find(aim);
  if(move==='atacar'){if(me.far)return me.fly?'Desde arriba no llegas. Acércate primero.':'Estás lejos. Acércate primero.';if(!some(near))return foe?.fly || aim===null?'Está en el aire. Espera a que baje.':'Está lejos. Acércate primero.';}
  if(move==='esperar' && me.far)return 'Hay que estar cerca para morder.';
  if(move==='acercarse' && !me.far && !some(j=>d.fighters[j].far && (me.fly || !d.fighters[j].fly)))return some(near)?'Ya están cerca.':'Está en el aire y no puedes subir.';
  if(move==='poder'){
    if(me.wait>0)return me.wait===1?'Vuelve en 1 turno.':'Vuelve en '+me.wait+' turnos.';
    if(!p.far && !p.self && (me.far || (!p.guard && !some(near))))return me.far?'Tienes que estar cerca.':'Está fuera de tu alcance.';
  }
  if(move==='destruir'){
    if(!d.castle || d.castle.side===me.side)return 'Aquí no hay máquinas que romper.';
    if(!me.fly)return 'Solo llegan las que vuelan.';
    if(d.castle.bolts<=0)return 'Ya no quedan escorpiones.';
  }
  return '';
}
const needsAim=(f,move)=>!!beastMoves[move]?.aim && !(move==='poder' && beastPower(f).self) && !(move==='acercarse' && f.far);
const beastAims=(d,i,move)=>beastFoes(d,i).filter(j=>!beastBlock(d,i,move,j));
function beastTurn(d,roll){
  const F=d.fighters, die=()=>1+Math.min(19,Math.floor(roll()*20)), R={}, beats=[], gain=(j,id,n,t)=>{R[j].gain.push({id,n,t});}, start=F.map(f=>({hp:f.hp,far:f.far})), live=F.map((f,i)=>i).filter(i=>inPlay(F[i]));
  d.turn++;
  for(const i of live){
    const f=F[i];
    if(beastBlock(d,i,f.pick))f.pick=!beastBlock(d,i,'aguantar')?'aguantar':'acercarse';
    if(needsAim(f,f.pick)){const list=beastAims(d,i,f.pick);if(!list.includes(f.aim))f.aim=list[0]??beastFoes(d,i)[0]??null;}else f.aim=null;
    const repeat=f.last===f.pick && !['acercarse','alejarse','poder'].includes(f.pick)?Math.min(6,2*f.streak):0, n=die();
    R[i]={die:n,mod:f.stats[beastMoves[f.pick].stat]+f.lead-beastFx(f,'torpe')-repeat+(['atacar','poder','rugir'].includes(f.pick)?beastFx(f,'impulso'):0)-(['esquivar','alejarse','acercarse'].includes(f.pick)?beastFx(f,'lento'):0),hurt:0,heal:0,gain:[],how:'',met:null};
    R[i].total=R[i].die+R[i].mod;
  }
  const pick=i=>F[i].pick, power=i=>pick(i)==='poder'?beastPower(F[i]):null, guards=i=>pick(i)==='esperar' || !!power(i)?.guard;
  // 1. Quién se aleja, quién alcanza y quién llega.
  const fled=new Set(), caught=new Set(), landed=new Set();
  // Desde lejos no se elige a quién: acercarse persigue a cualquiera que intente irse.
  const after=(j,i)=>pick(j)==='acercarse' && F[j].side!==F[i].side && (F[j].aim===i || (F[j].aim===null && start[j].far));
  for(const i of live)if(pick(i)==='alejarse'){
    const chase=live.filter(j=>!R[j].how && after(j,i) && (F[j].fly || !F[i].fly)).map(j=>({j,n:R[j].total+beastEdge(F[j],F[i])})).sort((a,b)=>b.n-a.n)[0], mine=R[i].total+(chase?beastEdge(F[i],F[chase.j]):0);
    if(chase && chase.n>=mine){caught.add(i);F[i].far=false;F[i].run=0;R[i].how='alcanzada';R[i].met=chase.j;R[chase.j].how='alcanza';R[chase.j].met=i;F[chase.j].far=false;landed.add(chase.j);}
    else{F[i].far=true;F[i].run++;R[i].how=F[i].run>=beastRules.run?'escapa':'lejos';if(chase){R[i].met=chase.j;for(const j of live)if(!R[j].how && after(j,i) && (F[j].fly || !F[i].fly)){R[j].how='sin alcanzar';R[j].met=i;}}if(F[i].run>=beastRules.run)fled.add(i);}
  }
  for(const i of live)if(pick(i)==='acercarse' && !R[i].how){
    const to=F[i].aim, rise=to!==null && F[to].far && inPlay(F[to]);
    if(F[i].far){F[i].far=false;landed.add(i);}
    if(rise && (F[i].fly || !F[to].fly)){F[to].far=false;landed.add(i);R[i].met=to;}
    R[i].how='llega';
  }
  // 2. Golpes. Quien espera muerde al primero que venga.
  const passive=(i,plus=0)=>10+Math.max(F[i].stats.rapidez,F[i].stats.dureza)+plus-(beastFx(F[i],'expuesto')?2:0), bitten=new Set();
  const wound=(from,to,mult,margin,crit)=>(beastRules.base+between(margin,0,10)*.8)*mult*(beastPower(F[from]).par||1)*beastForce(F[from],F[to])*(1-.03*F[to].stats.piel)*(1+beastFx(F[from],'furia')/100)*(1+beastFx(F[to],'expuesto')/100)*(crit?1.5:1);
  const harm=(from,to,n,how,more={})=>{n=Math.max(1,n);R[to].hurt+=n;beats.push({who:from,to,how,hurt:Math.round(n),...more});};
  const bite=(i,j,mult,how)=>{if(bitten.has(i))return;bitten.add(i);R[i].how='muerde primero';R[i].met=j;harm(i,j,wound(i,j,mult,6,R[i].die===20),how);};
  const readied=i=>R[i].total+(power(i)?.bonus??3);
  for(const i of [...live].sort((a,b)=>R[b].total-R[a].total)){
    const move=pick(i), p=power(i), to=F[i].aim, strike=move==='atacar' || (p && !p.self && !p.guard);
    if(landed.has(i) && move==='acercarse'){
      // Llegar encima de quien espera es caer en la trampa.
      const trap=live.find(j=>F[j].side!==F[i].side && guards(j) && !start[j].far && !bitten.has(j) && (F[i].aim===null || F[i].aim===j));
      if(trap!==undefined && readied(trap)+beastEdge(F[trap],F[i])>=R[i].total){bite(trap,i,power(trap)?.mult||1.4,'al llegar');R[i].how='mordida al llegar';}
      else gain(i,'impulso',3,2);
      continue;
    }
    if(!strike || to===null || !inPlay(F[to]))continue;
    const far=!!p?.far, t=pick(to), foe=R[to], edge=beastEdge(F[i],F[to]), crit=R[i].die===20, flop=R[i].die===1, total=R[i].total+(p?.bonus||0)+edge;
    let mult=p?(p.near && !F[to].far && !F[i].far?p.near:p.mult):1, need=passive(to), cover=1, how='acierta';
    R[i].met=to;
    const miss=(why)=>{R[i].how=why;beats.push({who:i,to,how:why,hurt:0});for(const [id,n,tt] of p?.miss||[])gain(i,id,n,tt);};
    if(t==='alejarse' && !caught.has(to)){if(!far){miss('se escapa');continue;}need=passive(to,-5);mult*=1.3;how='por la espalda';}
    else if(t==='acercarse' && far){need=passive(to,-3);how='de frente';}
    else if(t==='esquivar'){need=foe.total+5-edge;if(foe.die===20 && !crit){miss('la esquiva');gain(to,'impulso',3,2);continue;}}
    else if(t==='aguantar'){cover=p?.cover??.42;how='aguantada';gain(to,'furia',25,2);}
    else if(power(to)?.shell){cover=power(to).shell;how='en el caparazón';}
    else if(guards(to) && !far && !bitten.has(to)){
      need=readied(to)-edge;
      if(!crit && (flop || total<=need)){miss('la esperaban');bite(to,i,power(to)?.mult||1.4,'al venir');continue;}
      mult*=1.1;
    }
    if(!crit && (flop || total<need)){miss(t==='esquivar'?'la esquiva':'falla');if(t==='esquivar')gain(to,'impulso',3,2);continue;}
    R[i].how=how;
    harm(i,to,wound(i,to,mult,total-need,crit)*cover,p?'poder':'golpe',{crit,far,how2:how});
    if(!power(to)?.shell)for(const [id,n,tt] of p?.hit||[])gain(to,id,n,tt);
    if(p?.push && F[to].far && !fled.has(to)){F[to].far=false;F[to].run=0;}
  }
  // 3. Lo que no es un golpe.
  for(const i of live){
    const f=F[i], p=power(i), to=f.aim;
    if(p?.self){R[i].how='poder';R[i].heal+=p.heal||0;if(p.awe){R[i].clean=true;for(const j of beastFoes(d,i))gain(j,'torpe',p.awe,2);}}
    // Las astas también embisten si nadie vino.
    if(p?.guard && !bitten.has(i)){if(to!==null && inPlay(F[to]) && !F[to].far && pick(to)!=='alejarse'){const total=R[i].total+beastEdge(f,F[to]);if(R[i].die===20 || (R[i].die>1 && total>=passive(to))){R[i].how='acierta';R[i].met=to;harm(i,to,wound(i,to,1.15,total-passive(to),R[i].die===20)*(pick(to)==='aguantar'?.42:power(to)?.shell||1),'golpe',{});}else R[i].how='falla';}else R[i].how='nadie viene';}
    if(pick(i)==='esperar' && !bitten.has(i) && !R[i].how)R[i].how='nadie viene';
    if(pick(i)==='rugir' && to!==null){const ok=R[i].die===20 || (R[i].die>1 && R[i].total+beastEdge(f,F[to])>=10+Math.max(F[to].stats.porte,F[to].lead));R[i].how=ok?'asusta':'no asusta';R[i].met=to;if(ok)gain(to,'torpe',4,2);}
    if(pick(i)==='destruir'){
      const ok=R[i].die===20 || (R[i].die>1 && R[i].total+Math.min(5,Math.floor(f.level/20))>=beastRules.smashNeed);
      if(ok){const [low,high]=R[i].die===20?beastRules.smashTop:beastRules.smash, n=Math.min(d.castle.bolts,low+Math.floor(roll()*(high-low+1)));d.castle.bolts-=n;d.castle.broken+=n;R[i].how='rompe';R[i].broke=n;}else R[i].how='no rompe';
    }
    if(['esquivar','aguantar'].includes(pick(i)) && !R[i].how)R[i].how=beats.some(b=>b.to===i && b.hurt)?'recibe':beats.some(b=>b.to===i)?'a salvo':'tranquila';
  }
  // 4. El castillo dispara a las que vuelan del otro bando, si están arriba y no esquivan.
  const shots=[], groups=castleGroups(d.castle);
  if(groups){
    const list=live.filter(i=>F[i].side!==d.castle.side && F[i].fly && F[i].far && !fled.has(i) && pick(i)!=='esquivar'), given=aimGroups(groups,list.map(i=>F[i]),d.castle.aim);
    for(const i of list)if(given[F[i].id]){const n=given[F[i].id]*tough(F[i]);R[i].hurt+=n;shots.push({to:i,n});}
  }
  // 5. Heridas, males y descansos.
  for(const i of live){
    const f=F[i], r=R[i], sick=beastFx(f,'quema')+beastFx(f,'veneno');
    if(sick && !fled.has(i)){const n=power(i)?.shell?sick/2:sick;r.hurt+=n;r.sick=n;}
    f.hp=Math.max(0,Math.min(100,f.hp-r.hurt+(f.hp-r.hurt>0?r.heal:0)));
    f.fx=(r.clean?f.fx.filter(x=>['impulso','furia'].includes(x.id)):f.fx).map(x=>({...x,t:x.t-1})).filter(x=>x.t>0 && !(x.id==='impulso' && ['atacar','poder','rugir'].includes(f.pick)) && !(x.id==='furia' && ['atacar','poder'].includes(f.pick)));
    for(const g of r.gain){const same=f.fx.find(x=>x.id===g.id);if(same){same.n=Math.max(same.n,g.n);same.t=Math.max(same.t,g.t);}else f.fx.push({...g});}
    f.wait=f.pick==='poder'?beastRules.recharge:Math.max(0,f.wait-1);
    f.streak=f.last===f.pick?f.streak+1:1;f.last=f.pick;
    if(f.pick!=='alejarse')f.run=0;
    f.high=f.far?f.high+1:0;
    if(f.hp<=0){f.out='cae';f.far=false;}else if(fled.has(i))f.out='huye';
  }
  const entry={n:d.turn,acts:live.map(i=>({i,move:F[i].pick,aim:F[i].aim,met:R[i].met,die:R[i].die,mod:R[i].mod,how:R[i].how,...(R[i].broke?{broke:R[i].broke}:{}),...(R[i].sick?{sick:R[i].sick}:{}),lost:Math.round(10*Math.max(0,start[i].hp-F[i].hp))/10,won:Math.round(Math.max(0,F[i].hp-start[i].hp)),hp:Math.ceil(F[i].hp),far:F[i].far,out:F[i].out})),beats,shots,text:null,author:''};
  d.log.push(entry);
  for(const f of F){f.pick=null;f.aim=null;}
  const left=['a','d'].map(side=>F.filter(f=>f.side===side && inPlay(f)));
  if(!left[0].length || !left[1].length)d.over={winner:left[0].length?'a':left[1].length?'d':null,why:'fin'};
  else if(d.turn>=beastRules.turns){const [x,y]=left.map(list=>list.reduce((n,f)=>n+f.hp,0));d.over={winner:Math.abs(x-y)<5?null:x>y?'a':'d',why:'cansancio'};}
  return entry;
}
// Lo que elige la IA cuando su jinete no está: mira cómo va la pelea, sin saber qué hará el otro.
function beastPick(d,i,roll){
  const known=d.fighters[i].npc && beastWit(d,i,roll);if(known)return known;
  const me=d.fighters[i], foes=beastFoes(d,i), p=beastPower(me), w=[], add=(move,n,aim=null)=>{if(n>0 && !beastBlock(d,i,move,aim))w.push({move,aim,n});}, weak=[...foes].sort((a,b)=>d.fighters[a].hp-d.fighters[b].hp), many=foes.length-d.fighters.filter(f=>f.side===me.side && inPlay(f)).length;
  for(const j of weak){
    const foe=d.fighters[j], k=j===weak[0]?1.6:1;
    add('atacar',5*k,j);
    if(!p.self)add('poder',(p.guard?4:7)*k,j);
    add('rugir',beastFx(foe,'torpe')?.2:1.1*k,j);
    if(foe.far && !me.far)add('acercarse',foe.run?14:2*k,j);
  }
  if(p.self)add('poder',me.hp<75?6:2);
  if(me.far)add('acercarse',foes.some(j=>d.fighters[j].run)?14:me.high>=beastRules.high?9:3);
  const reach=foes.some(j=>!d.fighters[j].far) && !me.far;
  add('esquivar',reach || me.hp<40?2.2:1.2);add('aguantar',reach?1.6:.8);
  add('esperar',me.far?0:foes.every(j=>d.fighters[j].far)?4:2.4);
  if(me.run>=1 && many<=0)add('alejarse',me.hp<20?3:0);else add('alejarse',me.far?(me.hp<18 && many>0?4:0):me.fly?1.3:me.hp<25?1:.3);
  if(d.castle && d.castle.side!==me.side)add('destruir',castleGroups(d.castle)?1.2+castleGroups(d.castle)*.5:0);
  const all=w.reduce((n,x)=>n+x.n,0);let at=roll()*all;
  const got=w.find(x=>(at-=x.n)<=0)||w[0]||{move:'aguantar',aim:null};
  return {move:got.move,aim:got.aim};
}
const beastAlone=(d,roll)=>{while(!d.over){d.fighters.forEach((f,i)=>{if(inPlay(f) && !f.pick){const {move,aim}=beastPick(d,i,roll);f.pick=move;f.aim=aim;}});beastTurn(d,roll);}return d;};
const beastHealth=hp=>hp>=88?'casi sin un rasguño':hp>=62?'con algunas heridas':hp>=38?'herida y cansada':hp>=16?'muy mal':hp>0?'a punto de caer':'fuera de combate';
// Una frase por bestia, para leer sin IA y para contarle los hechos.
function beastSay(d,entry,a){
  const f=d.fighters[a.i], who=f.name, foe=a.met!==null && a.met!==undefined?d.fighters[a.met]:a.aim!==null?d.fighters[a.aim]:null, to=foe?.name||'su rival', p=beastPower(f), blow=entry.beats.find(b=>b.who===a.i && b.hurt), hard=blow?blow.hurt>=24?' Es un golpe tremendo.':blow.hurt>=14?' Es una herida seria.':blow.hurt>=7?' Es una herida.':' Apenas lo siente.':'';
  const act={
    atacar:{acierta:who+' muerde a '+to+'.',aguantada:who+' muerde a '+to+', que aguanta firme.','en el caparazón':who+' muerde el caparazón de '+to+'.','se escapa':who+' se lanza, pero '+to+' ya se fue.','la esquiva':to+' esquiva a '+who+'.','la esperaban':who+' se lanza contra '+to+', que la esperaba.',falla:who+' ataca a '+to+' y falla.'},
    poder:p.self?{poder:who+' '+p.verb+'.'}:p.guard?{'muerde primero':who+' '+p.verb+' y recibe a '+to+' con todo.',acierta:who+' '+p.verb+' y embiste a '+to+'.',falla:who+' embiste a '+to+' y falla.','nadie viene':who+' '+p.verb+', pero nadie se acerca.'}:
      {acierta:who+' '+p.verb+' y alcanza a '+to+'.','por la espalda':who+' '+p.verb+' y alcanza a '+to+' por la espalda.','de frente':who+' '+p.verb+' y le da de frente a '+to+'.',aguantada:who+' '+p.verb+'; '+to+' se cubre, pero algo le llega.','en el caparazón':who+' '+p.verb+', y '+to+' aguanta dentro del caparazón.','se escapa':who+' '+p.verb+', pero '+to+' ya se fue.','la esquiva':who+' '+p.verb+' y '+to+' lo esquiva.','la esperaban':who+' '+p.verb+', y '+to+' la esperaba.',falla:who+' '+p.verb+' y no acierta.'},
    esquivar:{recibe:who+' intenta esquivar y no llega a tiempo.','a salvo':who+' esquiva y queda bien colocada.',tranquila:who+' se mueve sin parar, atenta.'},
    aguantar:{recibe:who+' aguanta el golpe y se enfurece.','a salvo':who+' aguanta firme y nada la toca.',tranquila:who+' se planta y se prepara.'},
    esperar:{'muerde primero':who+' espera quieta y muerde a '+to+' cuando la tiene encima.','nadie viene':who+' espera, pero nadie se acerca.'},
    acercarse:{llega:foe?who+' va por '+to+' y la tiene cerca.':f.fly?who+' baja y queda cerca de los demás.':who+' se acerca.',alcanza:who+' persigue a '+to+' y la alcanza.','sin alcanzar':who+' persigue a '+to+', que es más rápida.','mordida al llegar':who+' se acerca y '+to+' la muerde al llegar.'},
    alejarse:{lejos:f.fly?who+' sube y se aleja.':who+' se aleja.',alcanzada:who+' intenta irse, pero '+to+' la alcanza.',escapa:who+' escapa con '+f.rider.split(' ')[0]+' y deja atrás a los suyos.'},
    rugir:{asusta:who+' ruge y '+to+' se asusta.','no asusta':who+' ruge, pero '+to+' no se inmuta.'},
    destruir:{rompe:who+' cae sobre las máquinas del castillo y rompe '+(a.broke===1?'1 escorpión':(a.broke||0)+' escorpiones')+'.','no rompe':who+' busca las máquinas del castillo y no logra romper ninguna.'}
  }[a.move]?.[a.how]||who+' '+(a.move==='esperar'?'espera.':'se mueve.');
  return act+hard;
}
function beastFacts(d,entry){
  const lines=entry.acts.map(a=>beastSay(d,entry,a));
  for(const s of entry.shots)lines.push('Los escorpiones del castillo alcanzan a '+d.fighters[s.to].name+'.');
  for(const a of entry.acts)if(a.sick && a.out!=='huye')lines.push(d.fighters[a.i].name+' sigue sufriendo '+(d.fighters[a.i].fx.some(x=>x.id==='veneno')?'el veneno.':'las quemaduras.'));
  for(const a of entry.acts)if(a.out==='cae')lines.push(d.fighters[a.i].name+' ya no puede más: queda herida y '+d.fighters[a.i].rider+' la saca de la pelea.');
  return lines;
}
const beastText=(d,entry)=>!entry?d.duel?d.fighters.map(f=>f.name+', con '+f.rider).join(', y ')+', se miden en '+d.place+'.':'Las bestias se miden, cada una con su jinete.':beastFacts(d,entry).join(' ');
function beastEnd(d){
  const names=side=>new Intl.ListFormat('es').format(d.fighters.filter(f=>f.side===side).map(f=>f.name)), {winner}=d.over;
  if(d.over.why==='rinde'){const f=d.fighters.find(f=>f.side!==winner);return f.rider+' detiene a '+f.name+' y se rinde. '+(d.fighters.find(f=>f.side===winner).name)+' gana.';}
  return !winner?'Las bestias se separan agotadas. No gana nadie.':(d.fighters.filter(f=>f.side===winner).length>1?'Ganan ':'Gana ')+names(winner)+'.'+(d.fighters.some(f=>f.out==='huye')?' '+d.fighters.filter(f=>f.out==='huye').map(f=>f.rider+' huyó y dejó a su gente.').join(' '):'');
}
// ----- Duelo de bestias fuera de la guerra
// En Parejo cada uno elige la especie que quiera, a nivel 1. En La canción de los héroes va la suya, con su nivel y sus puntos.
const beastDuelKinds=['Dragón','Dragón de hielo','Grifo','Drake valyrio','Cocatriz valyria','Hipocampo','Kirin valyrio','Mamut','Ciervo gigante','Escorpión gigante','Tortuga gigante'];
const beastDuelPlaces=['una playa ancha, con la marea baja','la orilla de un lago, bajo las colinas','la boca de un río, entre el barro y el agua','una cala abierta, con rocas a los lados'];
const beastNpcs=[
  {name:'Mozo de cuadra',title:'Nivel 1 · Apenas se agarra a la silla',lead:-3,wit:0},
  {name:'Domador',title:'Nivel 2 · Conoce lo básico',lead:-1,wit:.3},
  {name:'Jinete de frontera',title:'Nivel 3 · Ha ganado sus peleas',lead:0,wit:.6},
  {name:'Maestro de monturas',title:'Nivel 4 · Lee a la otra bestia',lead:1,wit:.85},
  {name:'Leyenda de la arena',title:'Nivel 5 · No perdona un error',lead:2,wit:1}
];
const plainBeast=(id,species,side,more)=>({id,species,side,name:species,level:1,stats:{fuerza:0,rapidez:0,dureza:0,piel:0,porte:0},lead:0,fly:isWinged(species),hp:100,far:isWinged(species),high:0,run:0,wait:0,fx:[],pick:null,aim:null,last:null,streak:0,missed:0,auto:false,out:null,...more});
// La bestia con la que entra cada uno. Devuelve null si no puede ir con esa.
function beastDuelist(row,mode,pick,side){
  const hero=findHero(row?.hero);
  if(!hero)return null;
  if(mode==='parejo')return beastDuelKinds.includes(pick)?plainBeast('duelo-'+side,pick,side,{hero:row.hero,rider:hero.name,house:hero.house}):null;
  const entry=stableOf(row.hero,row.game).find(e=>e.id===pick);
  return entry && isRidden(entry.species)?beastFighter(row,entry.id,side):null;
}
const beastNpc=(level,species)=>{const k=beastNpcs[level-1];return plainBeast('practica',species,'d',{hero:null,rider:k.name,house:null,npc:level,lead:k.lead,auto:true});};
// El rival de práctica prueba mentalmente varias salidas. Cuanto más nivel, menos improvisa.
function beastWit(d,i,roll){
  const me=d.fighters[i], wit=beastNpcs[me.npc-1].wit;
  if(roll()>=wit)return null;
  const choices=who=>Object.keys(beastMoves).flatMap(move=>beastBlock(d,who,move)?[]:needsAim(d.fighters[who],move)?beastAims(d,who,move).map(aim=>({move,aim})):[{move,aim:null}]), mine=choices(i), foe=beastFoes(d,i)[0], his=choices(foe), worth=f=>f.hp+f.fx.reduce((n,x)=>n+({quema:-1,veneno:-1,lento:-.6,torpe:-1.2,expuesto:-.15,impulso:1,furia:.1}[x.id]||0)*x.n*x.t,0);
  let best=null, top=-Infinity;
  for(const c of mine){
    let sum=0;
    for(let k=0;k<8;k++){
      const copy={fighters:structuredClone(d.fighters),castle:null,place:'',turn:d.turn,log:[],over:null,duel:true}, h=his[Math.min(his.length-1,Math.floor(roll()*his.length))];
      Object.assign(copy.fighters[i],{pick:c.move,aim:c.aim});Object.assign(copy.fighters[foe],{pick:h.move,aim:h.aim});
      beastTurn(copy,roll);
      sum+=worth(copy.fighters[i])-worth(copy.fighters[foe])+(copy.over?copy.over.winner===me.side?30:-30:0);
    }
    if(sum>top){top=sum;best=c;}
  }
  return best;
}
// ----- Las bestias dentro de la batalla
const holderSide=b=>otherSide(b.by), fightSea=(c,b)=>{const f=fieldOf(c,b.castle);return f.trap?!!f.sea:'costa';};
const suits=(species,sea)=>isWinged(species) || (isSwimmer(species)?!!sea:sea!==true);
// Quién puede sacar una montura en esa batalla: va en persona y la bestia está sana y cabe en ese terreno.
function mountRiders(rows,c,b,side,now=Date.now()){
  const field=fieldOf(c,b.castle), sea=field.trap?!!field.sea:bySea(field)?'costa':false, out=new Map();
  for(const h of hostsAt(rows,c,b.castle,side))if(h.person && !h.row.game.captive && !inDuel(c,h.id)){
    const with_=new Set(hostsAt(rows,c,b.castle,side).filter(x=>x.id===h.id).flatMap(x=>x.moves.flatMap(m=>m.beasts||[]))), stable=stableOf(h.id,h.row.game), home=castleOfHouse(heroHouseOf(h.id)).id===(b.spot||b.castle);
    const list=stable.filter(e=>beastFit(e,now) && suits(e.species,sea) && (with_.has(e.id) || (home && !beastTaken(h.row,e.id)))).map(e=>({entry:e,view:beastView(e,now,growthRate(h.id,e.species))})).sort((x,y)=>y.view.level-x.view.level || y.view.power-x.view.power);
    if(list.length)out.set(h.id,{hero:h.id,row:h.row,beasts:list.map(x=>x.entry.id),views:list.map(x=>x.view)});
  }
  return [...out.values()];
}
const boltsAt=(rows,c,b)=>{const castle=fieldOf(c,b.castle), side=holderSide(b);return castle.trap || castle.field?0:hostsAt(rows,c,b.castle,side).reduce((n,h)=>n+h.moves.reduce((k,m)=>k+(m.units?.escorpion||0),0),0)+(b.by==='a'?Math.max(0,townBolts(castle)-(c.bolts?.[b.castle]||0)):0);};
function breakBolts(rows,book,c,b,n){
  const castle=fieldOf(c,b.castle), side=holderSide(b);
  if(b.by==='a'){const own=Math.min(n,Math.max(0,townBolts(castle)-(c.bolts?.[b.castle]||0)));if(own){c.bolts={...c.bolts,[b.castle]:(c.bolts?.[b.castle]||0)+own};n-=own;}}
  for(const h of hostsAt(rows.map(r=>book.row(r.id)),c,b.castle,side))for(const m of h.moves){
    const have=Math.min(n,m.units?.escorpion||0);if(!have)continue;
    const copy=book.edit(h.row), cur=copy.game.moves.find(x=>x.id===m.id), units={...cur.units,escorpion:cur.units.escorpion-have};if(!units.escorpion)delete units.escorpion;
    setMove(copy,m.id,{units});copy.game=ledgerOf(copy.game,{escorpion:have},-1);noteLost(c,side,{units:{escorpion:have},recruits:{}});n-=have;
  }
}
const setBeast=(copy,id,change)=>{copy.game.stable=stableOf(copy.hero,copy.game).map(e=>e.id===id?{...e,...change}:e);};
// La bestia herida deja la batalla y vuelve sola a su establo.
function pullBeast(copy,id){for(const m of copy.game.moves||[])if((m.beasts||[]).includes(id))setMove(copy,m.id,{beasts:m.beasts.filter(x=>x!==id)});}
const beastTitle=(row,id)=>stableOf(row.hero,row.game).find(e=>e.id===id)?.name||'Su bestia';
function openFight(b,now){b.fight={...b.fight,state:'pelea',until:now+beastRules.hours*36e5};}
function warBeast(rows,{war,castle,player,act,beast},now=Date.now()){
  const {book,c}=warOpenCopy(rows,war), me=rows.find(p=>p.id===player), b=typeof castle==='string' && Object.hasOwn(c.battles,castle)?c.battles[castle]:null, side=b && fightSide(c,b,me?.hero);
  ensurePlayer(side,'Esa batalla ya terminó.');
  const mine=mountRiders(rows,c,b,side,now).find(r=>r.hero===me.hero), rivals=mountRiders(rows,c,b,otherSide(side),now), name=findHero(me.hero).name, place=inField(fieldOf(c,castle)), tell=(heroes,text)=>{for(const hero of heroes){const other=book.quiet(rows.find(p=>p.hero===hero));other.game=ravenTo(other.game,text);}}, pick=()=>{ensurePlayer(mine,'Necesitas estar allí con una montura sana.');const id=beast??mine.beasts[0];ensurePlayer(mine.beasts.includes(id),'Esa montura no puede pelear aquí.');return id;};
  if(act==='llamar'){
    const id=pick();
    ensurePlayer(!b.fight,'Ya hay una pelea de bestias en esta batalla.');
    ensurePlayer(!(b.called||[]).includes(me.hero),'Ya retaste con tu bestia en esta batalla.');
    ensurePlayer(rivals.length,'El otro bando no tiene monturas que puedan pelear.');
    b.called=[...(b.called||[]),me.hero];
    b.fight={id:crypto.randomUUID(),at:now,by:me.hero,side,until:b.until,state:'llamada',in:{[me.hero]:id},no:[],ai:[]};
    warSay(c,now,name+' lanza a '+beastTitle(me,id)+' y reta a las bestias del otro bando.',castle,'duelo');
    tell(rivals.map(r=>r.hero),name+' reta a tu montura en '+place+'. Si no contestas antes de que acabe la ronda, la IA peleará con ella.');
    tell(mountRiders(rows,c,b,side,now).filter(r=>r.hero!==me.hero).map(r=>r.hero),name+' reta a las bestias enemigas en '+place+'. Puedes unirte con la tuya en la guerra.');
    return book.out();
  }
  const f=b.fight;
  ensurePlayer(f?.state==='llamada' && !f.in[me.hero] && !f.no.includes(me.hero),'Ese reto ya no está en pie.');
  if(act==='entrar'){
    const id=pick();
    ensurePlayer(Object.keys(f.in).filter(h=>fightSide(c,b,h)===side).length<beastRules.crew,'Ya van '+beastRules.crew+' de tu bando.');
    b.fight={...f,in:{...f.in,[me.hero]:id}};
    warSay(c,now,name+' entra a la pelea con '+beastTitle(me,id)+'.',castle,'duelo');
  }else{
    ensurePlayer(act==='negarse','No entiendo esa petición.');
    b.fight={...f,no:[...f.no,me.hero]};
    if(side!==f.side)warSay(c,now,name+' se niega a sacar a su bestia.',castle,'duelo');
  }
  // Cuando ya contestó todo el otro bando, empieza o se cae.
  const vs=otherSide(f.side), all=mountRiders(rows,c,b,vs,now).map(r=>r.hero), now2=b.fight;
  if(all.every(h=>now2.in[h] || now2.no.includes(h))){
    if(Object.keys(now2.in).some(h=>fightSide(c,b,h)===vs)){openFight(b,now);tell(Object.keys(now2.in),'La pelea de bestias en '+place+' ya puede empezar. Entra antes de '+beastRules.hours+' horas: si no, la IA pelea con la tuya.');}
    else{
      b.shy=[...new Set([...(b.shy||[]),...all])];b.fear={...b.fear,[vs]:{n:b.n+1,text:'Sus jinetes se negaron a pelear'}};delete b.fight;
      warSay(c,now,'Nadie acepta el reto de '+findHero(f.by).name+'. Las tropas lo vieron y pierden ánimo.',castle,'duelo');
    }
  }
  return book.out();
}
// Se cierra la ronda sin respuesta: las bestias retadas pelean igual, y las lleva la IA.
function beastCall(rows,book,c,id,now){
  const b=c.battles[id], f=b.fight;
  if(f?.state!=='llamada')return;
  const live=rows.map(r=>book.row(r.id)), vs=otherSide(f.side), extra=mountRiders(live,c,b,vs,now).filter(r=>!f.in[r.hero] && !f.no.includes(r.hero)), ours=Object.keys(f.in).filter(h=>fightSide(c,b,h)===vs).length;
  const add=extra.slice(0,beastRules.crew-ours);
  if(!ours && !add.length){delete b.fight;return;}
  b.fight={...f,in:{...f.in,...Object.fromEntries(add.map(r=>[r.hero,r.beasts[0]]))},ai:add.map(r=>r.hero)};
  openFight(b,now);
  warSay(c,now,'Empieza la pelea de bestias en '+inField(fieldOf(c,id))+'.',id,'duelo');
  for(const hero of Object.keys(b.fight.in)){const copy=book.quiet(rows.find(p=>p.hero===hero));copy.game=ravenTo(copy.game,add.some(r=>r.hero===hero)?'No contestaste el reto. La IA pelea con tu bestia, pero todavía puedes entrar.':'Empieza la pelea de bestias. Entra antes de '+beastRules.hours+' horas: si no, la IA pelea con la tuya.');}
}
function beastSetup(rows,c,b){
  const f=b.fight, castle=fieldOf(c,b.castle), bolts=boltsAt(rows,c,b);
  const fighters=Object.entries(f.in).map(([hero,id])=>({row:rows.find(p=>p.hero===hero),id})).filter(({row,id})=>row && stableOf(row.hero,row.game).some(e=>e.id===id)).map(({row,id})=>beastFighter(row,id,fightSide(c,b,row.hero),{hp:b.life?.[id]??100,auto:f.ai.includes(row.hero)}));
  return newBeastFight({fighters,castle:castle.trap || castle.field || !bolts?null:{name:castle.name,side:holderSide(b),bolts,broken:0,aim:b.aim||null},place:castle.field?'el cielo y el barro de '+inField(castle):castle.trap?castle.sea?'el mar abierto, sobre los barcos':'el camino de la emboscada, en '+inField(castle):b.phase?'el cielo y los patios de '+castle.name:'el campo frente a '+castle.name});
}
// Una bestia que cae en la pelea o contra el castillo: herida 3 días y fuera de la batalla.
function woundBeast(rows,book,hero,id,days,now){const copy=book.edit(rows.find(p=>p.hero===hero));setBeast(copy,id,{hurt:now+days*dayMs});pullBeast(copy,id);return copy;}
function warBeastEnd(rows,{war,castle,fight,result},now=Date.now()){
  const found=conflictsOf(rows).find(({c})=>c.id===war), old=found?.c.battles?.[castle]?.fight;
  if(!old || old.id!==fight)return [];
  const book=ledgerBook(rows), copyOf=book.quiet(found.row), c=copyOf.game.conflict=structuredClone(copyOf.game.conflict), b=c.battles[castle], place=inField(fieldOf(c,castle)), {winner}=result, live=()=>rows.map(r=>book.row(r.id));
  delete b.fight;b.life={...b.life};
  for(const f of result.fighters){
    const row=rows.find(p=>p.hero===f.hero);if(!row)continue;
    b.life[f.id]=Math.max(1,Math.round(f.hp));
    const entry=stableOf(row.hero,book.row(row.id).game).find(e=>e.id===f.id);if(!entry)continue;
    const kind=kindOf(entry.species), won=winner && f.side===winner && f.out!=='huye', gain=Math.round(kind.battle*(won?1:.5)*growthRate(f.hero,entry.species));
    let copy=book.edit(row);
    copy.game.stable=stableOf(copy.hero,copy.game).map(e=>{if(e.id!==f.id)return e;const g=growBeast(e,now,growthRate(f.hero,e.species));return growBeast({...g,xp:g.xp+gain},now,growthRate(f.hero,e.species));});
    if(f.out==='cae'){copy=woundBeast(rows,book,f.hero,f.id,beastRules.hurt,now);delete b.life[f.id];copy.game=ravenTo(copy.game,f.name+' cayó herida en '+place+'. Vuelve al establo y descansa '+beastRules.hurt+' días. Ganó '+gain+' de experiencia.');}
    else if(f.out==='huye'){
      copy=woundBeast(rows,book,f.hero,f.id,beastRules.tired,now);
      b.left={...b.left,[f.hero]:{to:b.n+beastRules.leftRounds,n:beastRules.left}};
      // Se va con su bestia; la gente se queda.
      const move=copy.game.moves.find(m=>m.kind==='front' && m.war===c.id && m.person && m.castle===castle && m.status==='there');
      if(move){
        const gone={...structuredClone(move),id:crypto.randomUUID(),units:{},recruits:[],beasts:[],person:true};
        if(loadedMove(move))setMove(copy,move.id,{person:false});else copy.game.moves=copy.game.moves.filter(m=>m.id!==move.id);
        copy.game.moves=[...copy.game.moves,gone];carryHero(copy,move.id,gone.id);warHome(copy,gone,now);
      }
      copy.game=ravenTo(copy.game,'Huiste de '+place+' con '+f.name+'. Tu gente se quedó sola y pelea peor. '+f.name+' descansa '+beastRules.tired+' día.');
      warSay(c,now,findHero(f.hero).name+' huye con '+f.name+' y deja a su ejército.',castle,'duelo');
    }else copy.game=ravenTo(copy.game,(won?f.name+' ganó la pelea de bestias en '+place+'.':'La pelea de bestias en '+place+' terminó.')+' '+f.name+' ganó '+gain+' de experiencia.');
  }
  if(result.broken)breakBolts(rows,book,c,b,result.broken);
  if(winner){
    const lost=otherSide(winner);
    b.fear={...b.fear,[lost]:{n:b.n+1,text:'Vieron caer a sus bestias'}};
    b.shy=[...new Set([...(b.shy||[]),...result.fighters.filter(f=>f.side===lost).map(f=>f.hero)])];
  }
  warSay(c,now,'Pelea de bestias: '+result.text,castle,'duelo');
  return book.out();
}
// ----- Pasadas contra el castillo
const passKinds={
  puerta:{name:'La puerta',who:'Mamut, drake y dragón.',can:s=>['Dragón','Rompedora de formación'].includes(kindOf(s)?.name),walls:true,hint:'Dos golpes la rompen: tus tropas entran con +'+beastRules.gate+'.'},
  muralla:{name:'La muralla',who:'Mamut, drake y dragón.',can:s=>['Dragón','Rompedora de formación'].includes(kindOf(s)?.name),walls:true,hint:'Dos golpes abren una brecha: +'+beastRules.wall+' en la muralla.'},
  escorpiones:{name:'Los escorpiones',who:'Los que vuelan.',can:isWinged,hint:'Rompes de 2 a 4, y hasta 8 con un 20.'},
  tropas:{name:'Las tropas',who:'Todas.',can:()=>true,hint:'Mueren algunas. Entre todas las bestias, hasta un 20 % por ronda.'}
};
const castleAnswers={disparar:{name:'Disparar',hint:'Si ganas la tirada, hieres a la bestia. Con 1 escorpión y un 20 también.'},reforzar:{name:'Reforzar',hint:'La puerta y la muralla reciben la mitad.'},esconder:{name:'Esconder a la gente',hint:'Mueren muchas menos tropas.'}};
const hasMen=(rows,c,b,side)=>(side==='d' && b.by==='a' && b.npc>0) || hostsAt(rows,c,b.castle,side).some(h=>h.moves.some(m=>sackMen(m)>0));
const passLevel=level=>Math.min(5,Math.floor(level/20));
// Por qué ese héroe no puede atacar el castillo con su bestia. Vacío si puede.
function passBlock(rows,c,b,hero,now=Date.now()){
  if(b.trap || b.field || b.by!=='a' || fightSide(c,b,hero)!=='a')return 'Aquí no hay un castillo que atacar.';
  if(!mountRiders(rows,c,b,'a',now).some(r=>r.hero===hero))return 'Necesitas estar allí con una montura sana.';
  if(b.fight)return 'Primero termina la pelea de bestias.';
  const guard=mountRiders(rows,c,b,'d',now).filter(r=>!(b.shy||[]).includes(r.hero));
  if(guard.length)return 'Lo defiende '+new Intl.ListFormat('es').format(guard.map(r=>r.views[0].name))+'. Primero rétala a pelear.';
  const mine=b.raids?.[hero];
  if(mine?.rest>now)return 'Tu bestia descansa. Podrá volver a atacar en '+Math.max(1,Math.ceil((mine.rest-now)/36e5))+' h.';
  if(mine?.n===b.n+1 && mine.used>=beastRules.passes)return 'Ya hiciste las '+beastRules.passes+' pasadas de esta ronda.';
  return '';
}
function warPass(rows,{war,castle,player,beast,target},now=Date.now(),roll=sackRandom){
  const {book,c}=warOpenCopy(rows,war), me=rows.find(p=>p.id===player), b=typeof castle==='string' && Object.hasOwn(c.battles,castle)?c.battles[castle]:null;
  ensurePlayer(b && me?.hero,'Esa batalla ya terminó.');
  const block=passBlock(rows,c,b,me.hero,now);ensurePlayer(!block,block);
  const mine=mountRiders(rows,c,b,'a',now).find(r=>r.hero===me.hero), id=beast??mine.beasts[0], view=mine.views[mine.beasts.indexOf(id)], kind=typeof target==='string' && Object.hasOwn(passKinds,target)?passKinds[target]:null, field=fieldOf(c,castle);
  ensurePlayer(view,'Esa montura no puede pelear aquí.');
  ensurePlayer(kind,'Elige qué atacas.');ensurePlayer(kind.can(view.species),view.name+' no puede atacar eso. '+kind.who);
  ensurePlayer(!kind.walls || !b.phase,'Ya están dentro. La puerta y la muralla quedaron atrás.');
  ensurePlayer(!kind.walls || (b.dents?.[target]||0)<beastRules.need,target==='puerta'?'La puerta ya está rota.':'La muralla ya tiene una brecha.');
  const bolts=boltsAt(rows,c,b);ensurePlayer(target!=='escorpiones' || bolts>0,'No quedan escorpiones.');
  // Cuenta de pasadas. Sin tropas se cansa tras 2 rondas.
  const old=b.raids?.[me.hero], fresh=old?.n===b.n+1?{...old}:{n:b.n+1,used:0,rounds:(old && !(old.rest && old.rest<=now)?old.rounds:0)+1};
  delete fresh.rest;fresh.used++;
  if(!hasMen(rows,c,b,'a') && fresh.rounds>=beastRules.alone && fresh.used>=beastRules.passes)fresh.rest=now+beastRules.rest*36e5;
  b.raids={...b.raids,[me.hero]:fresh};
  const groups=Math.min(beastRules.groups,Math.floor(bolts/beastRules.group)), riders=mountRiders(rows,c,b,'a',now), given=aimGroups(groups,riders.map(r=>({id:r.beasts[0],level:r.views[0].level})),b.aim), aimed=given[id]||given[mine.beasts[0]]||0, focus=groups?aimed>0:(b.aim?.first && riders.some(r=>r.beasts.includes(b.aim.first))?mine.beasts.includes(b.aim.first):riders.every(r=>r.views[0].level<=view.level));
  const auto=!b.answer, r0=roll(), how=b.answer||(groups?(r0<.6?'disparar':r0<.85?'reforzar':'esconder'):kind.walls?(r0<.75?'reforzar':'disparar'):r0<.6?'esconder':'disparar');
  const die=()=>1+Math.min(19,Math.floor(roll()*20)), nat=die(), plus=passLevel(view.level), foe=die(), guard=aimed, ok=nat===20 || (nat!==1 && (focus?nat+plus>foe+guard && !(foe===20):nat>beastRules.free));
  let hurt=0, text='', done='';
  if(nat===1)hurt+=beastRules.slip;
  if(how==='disparar' && focus && bolts>0){if(foe===20)hurt+=Math.max(beastRules.luck,aimed*beastRules.shot);else if(!ok && aimed)hurt+=Math.ceil(aimed*beastRules.shot*tough(view));}
  if(ok){
    const twice=nat===20?2:1;
    if(kind.walls){const n=twice*(how==='reforzar'?.5:1);b.dents={...b.dents,[target]:Math.min(beastRules.need,(b.dents?.[target]||0)+n)};const broke=b.dents[target]>=beastRules.need;done=target==='puerta'?broke?'rompe la puerta':'deja la puerta dañada':broke?'abre una brecha en la muralla':'agrieta la muralla';}
    else if(target==='escorpiones'){const [low,high]=nat===20?beastRules.smashTop:beastRules.smash, n=Math.min(bolts,low+Math.floor(roll()*(high-low+1)));breakBolts(rows,book,c,b,n);done='rompe '+(n===1?'1 escorpión':n+' escorpiones');}
    else{
      const live=rows.map(r=>book.row(r.id)), hosts=hostsAt(live,c,castle,'d'), men=b.npc+hosts.reduce((n,h)=>n+h.moves.reduce((k,m)=>k+sackMen(m),0),0), burn=b.burn?.n===b.n+1?b.burn:{n:b.n+1,base:men,dead:0}, room=Math.max(0,Math.floor(burn.base*beastRules.cap)-burn.dead);
      const rate=beastRules.kill*Math.min(1,.4+view.level/100*.6)*twice*(how==='esconder'?beastRules.hide:1), want=Math.min(room,Math.round(men*rate)), share=men?want/men:0;
      let dead=0;const npc=Math.min(b.npc,Math.round(b.npc*share));b.npc-=npc;dead+=npc;c.lost.npc+=npc;
      for(const h of hosts){const copy=book.edit(h.row);for(const m of h.moves){const lost=bleed(copy,m.id,share,['troops']);noteLost(c,'d',lost);dead+=menGone(lost);}}
      b.burn={...burn,dead:burn.dead+dead};done=dead?'mata a '+number.format(dead)+(dead===1?' hombre':' hombres'):room?'no encuentra a casi nadie':'ya no encuentra a nadie a la vista';
    }
  }
  const before=b.life?.[id]??100, left=Math.max(0,before-hurt), fell=left<=0;
  text=view.name+' '+(ok?done:kind.walls?'golpea '+(target==='puerta'?'la puerta':'la muralla')+' y no logra nada':target==='escorpiones'?'busca los escorpiones y no llega':'se lanza sobre la gente y no logra nada')+'.'+(hurt?nat===1 && hurt===beastRules.slip?' Además se hace daño al pasar.':foe===20 && how==='disparar' && focus?' Un virote le da en un punto débil.':' Los virotes la alcanzan.':'');
  b.life={...b.life,[id]:left};
  if(fell){delete b.life[id];const copy=woundBeast(rows,book,me.hero,id,beastRules.hurt,now);copy.game=ravenTo(copy.game,view.name+' cayó herida contra '+field.name+'. Descansa '+beastRules.hurt+' días.');text+=' '+view.name+' cae herida y su jinete la saca de allí.';}
  b.passes=[...(b.passes||[]),{at:now,n:b.n+1,hero:me.hero,beast:view.name,target,nat,plus,foe:focus?foe:null,guard,how,auto,ok,hurt,left,text}].slice(-12);
  warSay(c,now,text,castle,'duelo');
  return book.out();
}
// Cómo responde el castillo y a quién le apuntan sus escorpiones. Solo lo ve quien defiende.
function warAnswer(rows,{war,castle,player,how,mode,first},now=Date.now()){
  const {book,c}=warOpenCopy(rows,war), me=rows.find(p=>p.id===player), b=typeof castle==='string' && Object.hasOwn(c.battles,castle)?c.battles[castle]:null;
  ensurePlayer(b && !b.trap && !b.field && fightSide(c,b,me?.hero)===holderSide(b),'Solo decide quien defiende ese castillo.');
  ensurePlayer(hostsAt(rows,c,castle,holderSide(b)).some(h=>h.id===me.hero) || speakerOf(c.foe,rows)===me.hero || c.leader===me.hero,'No tienes a nadie en esa batalla.');
  if(how!==undefined){ensurePlayer(how===null || (typeof how==='string' && Object.hasOwn(castleAnswers,how)),'Elige cómo responde el castillo.');if(how)b.answer=how;else delete b.answer;}
  if(mode!==undefined || first!==undefined)b.aim={mode:mode==='repartir'?'repartir':mode==='juntar'?'juntar':b.aim?.mode||'juntar',first:first===undefined?b.aim?.first||null:typeof first==='string'?first.slice(0,80):null};
  return book.out();
}
// Lo que cada uno ve de las bestias en esa batalla.
function beastSight(rows,c,b,hero,side,sees,now=Date.now()){
  const line=s=>mountRiders(rows,c,b,s,now).map(r=>({hero:r.hero,beasts:r.views.map(v=>({id:v.id,name:v.name,species:v.species,level:v.level,hp:Math.ceil(b.life?.[v.id]??100),fly:isWinged(v.species),can:Object.keys(passKinds).filter(k=>passKinds[k].can(v.species))}))})), a=line('a'), d=line('d'), mine=side?(side==='a'?a:d).find(r=>r.hero===hero):null, foes=side?(side==='a'?d:a):[], f=b.fight, bolts=boltsAt(rows,c,b), holder=holderSide(b), raid=b.raids?.[hero];
  const known=s=>(s==='a'?a:d).map(r=>sees(s)?r:{...r,beasts:r.beasts.slice(0,1)});
  return {riders:{a:known('a'),d:known('d')},mine:mine||null,
    fight:f?{id:f.id,state:f.state,by:f.by,side:f.side,until:f.until,in:Object.entries(f.in).map(([h,id])=>({hero:h,name:beastTitle(rows.find(p=>p.hero===h)||{hero:h,game:{}},id),side:fightSide(c,b,h),ai:f.ai.includes(h)})),no:f.no,wait:f.state==='llamada' && !!mine && !f.in[hero] && !f.no.includes(hero)}:null,
    call:!!mine && !f && foes.length>0 && !(b.called||[]).includes(hero),
    pass:side==='a' && b.by==='a' && !b.trap && !b.field && !!mine?{block:passBlock(rows,c,b,hero,now),left:raid?.n===b.n+1?beastRules.passes-raid.used:beastRules.passes,alone:!hasMen(rows,c,b,'a')}:null,
    dents:b.dents||{},passes:(b.passes||[]).slice(-6),
    castle:b.trap || b.field?null:{side:holder,...(sees(holder)?{bolts,groups:Math.min(beastRules.groups,Math.floor(bolts/beastRules.group)),answer:b.answer||null,aim:b.aim||null}:{})}};
}
// ----- Una ronda
function warOdds(rows,c,b,front,a,d,now){
  const castle=fieldOf(c,b.castle), parts=[], add=(text,n)=>{n=Math.round(n);if(n)parts.push({text,n});}, force=list=>list.reduce((n,x)=>n+x.force,0), fa=force(a), fd=force(d), walls=!b.phase && ['puerta','muralla'].includes(front);
  add('Su fuerza contra la del otro',warForce(b.trap && front!=='cielo'?Math.min(fa,trapRules.width*fd):fa,fd));
  if(b.field && b.teams.d.side==='d' && !c.held[b.spot])add('Pelean pegados a su muralla',-thirdRules.wall);
  if(walls){add('Los muros de '+castle.name,castle.minor?-3:-4);if(damageOf(rows,b.castle).murallas)add('La muralla está dañada',2);if(front==='puerta' && b.dents?.puerta>=beastRules.need)add('Las bestias rompieron la puerta',beastRules.gate);if(front==='muralla' && b.dents?.muralla>=beastRules.need)add('Las bestias abrieron una brecha',beastRules.wall);}
  const gone=list=>{const all=list.reduce((n,x)=>n+x.force,0)||1;return list.reduce((n,x)=>n+(b.left?.[x.host.id]?.to>=b.n?b.left[x.host.id].n*x.force/all:0),0);};
  add('Su jefe huyó y los dejó',-gone(a));add('El jefe de los otros huyó',gone(d));
  if(b.trap)for(const m of trapMods(b,front,a.some(x=>(x.host.moves||[]).some(k=>k.units?.caballeria>0))))add(m.text,m.n);
  const plan=a.reduce((sum,x)=>sum+x.force/fa*d.reduce((n,y)=>n+y.force/fd*(warClash[x.tactic]?.[y.tactic]||0),0),0);
  if(!['mar','cielo'].includes(front))add('Sus órdenes contra las del otro',plan);
  const gear=a.filter(x=>x.tactic==='maquinas').reduce((n,x)=>n+siegeAt(x.host,front),0);
  if(gear)add('Las máquinas',between(Math.ceil(4*gear/Math.max(1,fd)),1,5));
  // Pasivas de las casas que pelean aquí.
  if(!['mar'].includes(front)){
    const band=list=>list.filter(x=>!x.host.npc).map(x=>({house:heroHouseOf(x.host.id),men:hostMen(x.host),bows:front==='cielo'?0:x.host.moves.reduce((n,m)=>n+(m.units?.arqueros||0),0)})), vs=otherSide(b.by), wings=side=>hostsAt(rows,c,b.castle,side).some(h=>h.moves.some(m=>(m.beasts||[]).some(id=>isFlyer(h.row,id)))), home=!b.trap && !b.field && vs==='d' && front!=='retaguardia'?castle:null, npc=d.some(x=>x.npc)?[{house:keeperOf(castle),men:d.filter(x=>x.npc).reduce((n,x)=>n+x.host.men,0),bows:0}]:[];
    for(const e of houseEdges(band(a),{flyers:wings(vs),siege:a.some(x=>x.tactic==='maquinas')}))add(e.text+' (ataque)',e.n);
    for(const e of houseEdges([...band(d),...npc],{land:home,flyers:wings(b.by)}))add(e.text+' (defensa)',-e.n);
  }
  const lead=list=>Math.max(0,...list.filter(x=>x.host.person).map(x=>{const attrs=findHero(x.host.id).attrs;return between(duelMod(Math.max(attrs.fuerza,attrs.inteligencia,attrs.carisma)),0,4);}));
  add('Los héroes al frente',lead(a)-lead(d));
  const idea=list=>{const all=list.filter(x=>x.bonus);return all.length?all.reduce((n,x)=>n+x.bonus*x.force,0)/all.reduce((n,x)=>n+x.force,0):0;};
  add('La idea de quien ataca',idea(a));add('La idea de quien defiende',-idea(d));
  if(b.edge && front!==b.edge.front)add(b.edge.front==='mar'?'Quién domina el mar':'Quién domina el cielo',b.edge.side===b.by?warRules.edge:-warRules.edge);
  if(b.hole && front!=='retaguardia')add('Los atacan por la espalda',-4);
  for(const [side,n] of [[b.by,-warRules.fear],[otherSide(b.by),warRules.fear]])if(b.fear?.[side]?.n===b.n)add(b.fear[side].text,n);
  for(const m of skyMods(castle.realm,warFronts[front].sky,now))add(m.text,m.n);
  const extra=(c.extra?.[b.by]?.n||0)-(c.extra?.[otherSide(b.by)]?.n||0);
  if(extra)add(c.extra[b.by]?.text||c.extra[otherSide(b.by)]?.text||'El narrador',extra);
  return {parts,total:between(parts.reduce((n,p)=>n+p.n,0),-warRules.cap,warRules.cap),fa,fd};
}
// Lo que el terreno y las trampas le quitan a quien ataca en ese frente.
function trapMods(b,front,horse){
  if(!b.trap || !['paso','alturas','salida','bocana'].includes(front))return [];
  return [{text:front==='bocana'?'Conocen esas aguas':'El terreno es de quien defiende',n:trapRules.ground},...(front==='alturas'?[{text:'Pelean cuesta arriba',n:trapRules.slope}]:[]),...b.traps.map(k=>trapKinds[k]).filter(k=>k.n && (k.front===front || (k.horse && horse))).map(k=>({text:k.name,n:k.n})),...(b.n<=1 && !b.known?[{text:'Los toma por sorpresa',n:-trapRules.surprise}]:[])];
}
const mixOf=(list,side,key)=>{const all=list.reduce((n,x)=>n+x.force,0)||1;return list.reduce((n,x)=>n+x.force/all*(warTactics[side][x.tactic]?.[key]??1),0);};
function npcShares(rows,b,fronts,attack){
  const plan=planOf(rows,b.castle), total=attack.reduce((n,x)=>n+x.force,0), base=Object.fromEntries(fronts.map(f=>[f,1]));
  for(const point of plan?.points||[]){const f=fronts.find(f=>warFronts[f].find?.test(point.place||''))||fronts.find(f=>warFronts[f].find?.test(point.text));if(f)base[f]+=1;}
  const sum=Object.values(base).reduce((n,x)=>n+x,0);
  return Object.fromEntries(fronts.map(f=>[f,.4*base[f]/sum+(total?.6*attack.filter(x=>x.front===f).reduce((n,x)=>n+x.force,0)/total:.6*base[f]/sum)]));
}
function warRound(rows,book,c,id,now,roll=sackRandom){
  const b=c.battles[id], by=b.by, vs=otherSide(by), castle=fieldOf(c,id), live=()=>rows.map(r=>book.row(r.id)), out=[], heroName=h=>findHero(h).name;
  b.n++;dareCall(rows,book,c,id,now);beastCall(rows,book,c,id,now);
  // Si el defensor no contesta, juega su plan. Desde ahí la batalla ya no lo espera, aunque puede entrar cuando quiera.
  if(b.trap)for(const h of hostsAt(live(),c,id,'d'))if(!b.orders[h.key]){b.auto={...b.auto,[h.key]:true};b.orders={...b.orders,[h.key]:trapOrder(live(),c,b,h)};}
  const downed=[];
  // Quien se retira sale antes del choque.
  for(const side of ['a','d'])for(const [h,name] of (list=>list.map(h=>[h,hostName(h,list)]))(hostsAt(live(),c,id,side)))if(b.orders[h.key]?.tactic==='retirarse'){
    const copy=book.edit(h.row);
    for(const move of h.moves){
      noteLost(c,lossSide(b,side),bleed(copy,move.id,.05,['troops']));
      const now2=copy.game.moves.find(m=>m.id===move.id);
      if(move.kind==='front')warHome(copy,now2,now);
      else if(b.field)b.gone=[...(b.gone||[]),move.id];
      else if(castleOfHouse(heroHouseOf(h.id)).id===id)dropMove(copy,now2);
      else setMove(copy,move.id,{status:'back',turned:now,home:now+(move.way||1)*36e5});
    }
    out.push({front:null,text:name+(h.person?' se retira con los suyos.':' se retira.')});
  }
  let all=live(), fronts=frontsOf(all,c,b);
  const land=fronts.filter(f=>warStages(castle)[b.phase].includes(f)), A=hostsAt(all,c,id,by), D=hostsAt(all,c,id,vs);
  const fit=(side,h,order,front)=>{const t=warTactics[side===by?'a':'d'], pick=t[order?.tactic], walls=!b.phase && ['puerta','muralla'].includes(front);return !pick || pick.leave || tacticOff(b,pick,h) || (pick.fronts && !pick.fronts.includes(front)) || (pick.siege && !(siegeAt(h,front)>0)) || (pick.fire && !barrelsOf(h)) || (pick.walls && !walls)?(side===by?'escudos':'aguantar'):order.tactic;};
  const place=(side,h,fallback)=>{const order=b.orders[h.key], front=fronts.includes(order?.front) && hostForce(h,order.front)>0?order.front:fallback;return {host:h,front,force:hostForce(h,front),tactic:fit(side,h,order,front),bonus:order?.bonus||0,text:order?.text||''};};
  const attack=A.map(h=>place(by,h,land[0])), busiest=land.map(f=>({f,n:attack.filter(x=>x.front===f).reduce((n,x)=>n+x.force,0)})).sort((x,y)=>y.n-x.n)[0].f, defend=b.trap?D.flatMap(h=>{
    const main=place(vs,h,busiest), rest=land.filter(f=>f!==main.front), sky=main.front==='cielo', part=sky?1/land.length:rest.length?(1-trapRules.main)/rest.length:0, plain={...h,person:false};
    return [sky || !rest.length?main:{...main,force:main.force*trapRules.main,share:trapRules.main},...rest.map(front=>({host:plain,front,force:hostForce(h,front)*part,share:part,tactic:'aguantar',bonus:0,text:''}))];
  }):D.map(h=>place(vs,h,busiest));
  if(vs==='d' && b.npc>0){
    const shares=npcShares(all,b,land,attack);
    for(const f of land){
      const men=Math.round(b.npc*shares[f]);if(!men)continue;
      const r=roll(), oil=!b.phase && b.oil<2 && r>.85;if(oil)b.oil++;
      defend.push({host:{npc:true,men},front:f,force:men,tactic:oil?'aceite':r<.5?'aguantar':r<.78?'flechas':r<.85?'salida':'aguantar',bonus:0,npc:true});
    }
  }
  const rear=b.relief.filter(r=>r.here && r.men>0), guard=attack.filter(x=>x.front==='retaguardia');
  b.hole=rear.length>0 && !guard.length;
  if(b.hole && attack.some(x=>x.force>0)){
    const men=rear.reduce((n,r)=>n+r.men,0), rate=Math.min(warRules.hole,.5*men/Math.max(1,attack.reduce((n,x)=>n+x.force,0)));
    let dead=0;for(const h of A){const copy=book.edit(h.row);for(const m of h.moves){const lost=bleed(copy,m.id,rate,['troops']);noteLost(c,lossSide(b,by),lost);dead+=menGone(lost);}}
    out.push({front:'retaguardia',zone:'humillacion',text:number.format(men)+' hombres caen por la espalda de los atacantes y nadie los frena. Mueren '+number.format(dead)+'.'});
  }
  // Primero el cielo y el mar, que ayudan a los demás.
  for(const front of ['cielo',...(b.trap?[]:['mar','retaguardia']),...land]){
    if(!fronts.includes(front) || (front==='retaguardia' && b.hole))continue;
    const a=attack.filter(x=>x.front===front && x.force>0), d=front==='retaguardia'?rear.map(r=>({host:{npc:true,men:r.men},relief:r,force:r.men,tactic:'salida',bonus:0})):defend.filter(x=>x.front===front && x.force>0), {name}=warFronts[front], sky=front==='cielo';
    if(!a.length){if(d.length && ['mar','cielo'].includes(front)){b.edge={front,side:vs};out.push({front,text:(sky?'El cielo':'El mar')+' es de los defensores: nadie sale a disputarlo.'});}continue;}
    if(!d.length){
      if(['mar','cielo'].includes(front)){b.edge={front,side:by};if(!sky)b.progress.mar=(b.progress.mar||0)+1;out.push({front,zone:'exito',text:(sky?'El cielo':'El mar')+' es de los atacantes: nadie se lo disputa.'});}
      else{b.progress[front]=warRules.need;out.push({front,zone:'critico',text:name+' no tiene quien la defienda. Los atacantes pasan sin pelear.'.replace(' la ',/^El |^Los /.test(name)?' lo ':' la ')});}
      continue;
    }
    const {parts,total,fa,fd}=warOdds(book?live():all,c,b,front,a,d,now), nat=Math.floor(roll()*21), zone=sackZone(nat,total), [mine,theirs]=sackLosses[sackEven(nat,total)];
    // Nadie mata a más gente de la que puede: 1,5 por cada hombre propio.
    const hurt=b.trap?trapRules.hurt:1, rateA=Math.min(hurt*warRules.cut*mine/100*mixOf(a,'a','own')*mixOf(d,'d','foe'),hurt*warRules.kill*fd/fa,b.trap?trapRules.top:1), rateD=Math.min(warRules.cut*theirs/100*mixOf(d,'d','own')*mixOf(a,'a','foe'),warRules.kill*fa/fd,1);
    const kinds=front==='mar'?['ships']:front==='bocana'?['ships','troops']:['troops',...(['puerta','muralla','paso','salida'].includes(front)?['siege']:[])], dead={[by]:0,[vs]:0};
    const victor=['exito','critico'].includes(zone)?by:vs, thrifty=new Set();
    const cutDown=(list,side,rate0)=>{for(const x of list){
      if(sky)continue;
      const house=x.npc || x.relief?null:heroHouseOf(x.host.id), spared=house && side===victor?winnerLoss(house):1, floats=house && side!==victor && front==='mar' && passivesOf(house).realm.keepShip?passiveRules.ships:1, rate=rate0*spared*floats;
      if(spared<1)thrifty.add(passivesOf(house).own.name);if(floats<1)thrifty.add(passivesOf(house).realm.name);
      if(x.relief){const n=Math.min(x.relief.men,Math.round(x.relief.men*rate));x.relief.men-=n;dead[side]+=n;c.lost.npc+=n;}
      else if(x.npc){const n=Math.min(b.npc,Math.round(x.host.men*rate));b.npc-=n;dead[side]+=n;c.lost.npc+=n;}
      else{const copy=book.edit(x.host.row);for(const m of x.host.moves){const lost=bleed(copy,m.id,rate*(x.share??1),side===by && x.tactic!=='maquinas'?kinds.filter(k=>k!=='siege'):side===by?kinds:kinds.filter(k=>k!=='siege'));noteLost(c,lossSide(b,side),lost);dead[side]+=menGone(lost);}}
    }};
    cutDown(a,by,rateA);cutDown(d,vs,rateD);
    for(const x of a)if(x.tactic==='fuego'){
      let left=warRules.barrels;const copy=book.edit(x.host.row);
      for(const m of x.host.moves){const cur=copy.game.moves.find(k=>k.id===m.id), n=Math.min(left,cur.units?.barril||0);if(!n)continue;left-=n;const units={...cur.units,barril:cur.units.barril-n};if(!units.barril)delete units.barril;setMove(copy,m.id,{units});copy.game=ledgerOf(copy.game,{barril:n},-1);noteLost(c,lossSide(b,by),{units:{barril:n},recruits:{}});}
    }
    for(const x of b.trap?d:[]){
      if(x.tactic==='derrumbe')b.used=true;
      if(x.tactic!=='incendio')continue;
      let left=warRules.barrels;const copy=book.edit(x.host.row);
      for(const m of x.host.moves){const cur=copy.game.moves.find(k=>k.id===m.id), n=Math.min(left,cur.units?.barril||0);if(!n)continue;left-=n;const units={...cur.units,barril:cur.units.barril-n};if(!units.barril)delete units.barril;setMove(copy,m.id,{units});copy.game=ledgerOf(copy.game,{barril:n},-1);noteLost(c,lossSide(b,vs),{units:{barril:n},recruits:{}});}
    }
    // Un héroe puede caer cuando a los suyos les va muy mal donde pelea.
    if(zone==='humillacion')downed.push(...a.filter(x=>x.host.person).map(x=>x.host));
    if(zone==='critico')downed.push(...d.filter(x=>x.host.person).map(x=>x.host));
    const won=zone==='exito' || zone==='critico', step=Math.min({critico:2,exito:1,fallo:0,humillacion:-1}[zone],warForce(fa,fd)<=-6?1:2);
    let text='';
    if(sky){b.edge={front,side:won?by:vs};text=won?'Las bestias de los atacantes dominan el cielo.':'Las bestias de los defensores dominan el cielo.';}
    else{
      b.progress[front]=Math.max(0,(b.progress[front]||0)+step);
      if(b.field && !won)b.rally=(b.rally||0)+(zone==='humillacion'?2:1);
      if(front==='mar')b.edge={front,side:won?by:vs};
      text=front==='retaguardia'?{critico:'Los refuerzos quedan rotos.',exito:'Los atacantes frenan a los refuerzos.',fallo:'Los refuerzos empujan fuerte.',humillacion:'Los refuerzos arrollan a quienes los esperaban.'}[zone]:
        {critico:'Los atacantes rompen '+(front==='mar'?'la flota enemiga':'la defensa')+'.',exito:'Los atacantes ganan terreno.',fallo:'La defensa aguanta.',humillacion:'La defensa destroza el ataque.'}[zone];
      text+=!dead[by] && !dead[vs]?' No cae nadie.':!dead[by]?(dead[vs]===1?' Cae 1 defensor':' Caen '+number.format(dead[vs])+' defensores')+' y ningún atacante.':!dead[vs]?(dead[by]===1?' Cae 1 atacante':' Caen '+number.format(dead[by])+' atacantes')+' y ningún defensor.':' Caen '+number.format(dead[by])+(dead[by]===1?' atacante y ':' atacantes y ')+number.format(dead[vs])+(dead[vs]===1?' defensor.':' defensores.');
      if(front==='retaguardia' && (b.progress.retaguardia>=warRules.need || rear.every(r=>r.men<r.from*.15))){for(const r of rear){c.npc={...c.npc,[r.castle]:(c.npc[r.castle]||0)+r.men};r.men=0;}b.progress.retaguardia=0;text+=' Los que quedan huyen a su castillo.';}
    }
    const orders=list=>[...new Set(list.map(x=>x.tactic))].map(t=>(warTactics.a[t]||warTactics.d[t]).name);
    const named=list=>[...new Set(list.filter(x=>!x.npc && !x.relief && !x.host.npc).flatMap(x=>forcePassives(x.host.row,x.host.moves)))];
    out.push({front,nat,total,zone,parts,text,orders:{a:orders(a),d:orders(d)},...(sky?{}:{passives:{a:named(a),d:named(d),loss:[...thrifty]}}),dead:{a:dead.a,d:dead.d},ideas:[...a,...d].filter(x=>x.text).map(x=>({hero:x.host.id,text:x.text,bonus:x.bonus,why:b.orders[x.host.key]?.why||''}))});
  }
  for(const h of downed)if(!inDuel(c,h.id) && heroDown(h.row,warRules.fall,roll)){
    const side=fightSide(c,b,h.id)||by, text=takeHero(rows,book,c,h.id,captorOf(live(),c,b,otherSide(side)),'batalla',id,now);
    out.push({front:null,text,down:true});warSay(c,now,text,id,'rehen');
  }
  // Los que llegan a la próxima ronda.
  for(const r of b.relief)if(!r.here && r.due<=b.n+1 && r.men>0){r.here=true;out.push({front:'retaguardia',text:'Los hombres de '+castleById(r.castle).name+' llegan por la espalda.'});}
  all=live();
  const left={a:warTotal(all,c,b,'a'),d:warTotal(all,c,b,'d')}, broke=[...land,'mar'].find(f=>(b.progress[f]||0)>=warRules.need);
  let result=null;
  // Sin soldados, las bestias se cansan si pasan las rondas y no logran nada.
  const beat=out.some(o=>o.front && !['cielo','retaguardia'].includes(o.front) && ['exito','critico'].includes(o.zone)), tired=side=>{
    if(hostsAt(all,c,id,side).some(h=>h.moves.some(m=>sackMen(m)>0)) || (side==='d' && by==='a' && b.npc>0) || beat===(side===by))return false;
    b.tire={...b.tire,[side]:(b.tire?.[side]||0)+1};
    if(b.tire[side]<warRules.tire)return false;
    out.push({front:null,text:'Sin soldados que las acompañen, las bestias de los '+warSides[side].toLowerCase()+' se agotan y se marchan.'});return true;
  };
  const alone=!b.trap && !b.field && !hasMen(all,c,b,by);
  if(b.field && b.rally>=thirdRules.hold && left[by]>Math.max(2,b.peak[by]*warRules.rout)){out.push({front:null,text:'Los que atacaban ya no pueden más y dejan el campo.'});result=vs;}
  else if(tired(by) || left[by]<=Math.max(2,b.peak[by]*warRules.rout))result=vs;
  else if(alone && (left[vs]<=Math.max(2,b.peak[vs]*warRules.rout) || broke)){for(const f of land)b.progress[f]=Math.min(b.progress[f]||0,warRules.need-1);out.push({front:null,text:'Las bestias abren camino, pero sin soldados nadie puede quedarse con '+castle.name+'.'});}
  else if(left[vs]<=Math.max(2,b.peak[vs]*warRules.rout) || (broke && b.phase===warStages(castle).length-1))result=by;
  else if(broke){
    b.phase++;b.progress=b.progress.retaguardia?{retaguardia:b.progress.retaguardia}:{};
    out.push({front:broke,text:b.trap?'¡Rompen el cerco! Ahora buscan la salida.':b.phase===1?'¡Entran en '+castle.name+'! La pelea sigue dentro.':'¡Llegan al torreón!'});
  }
  b.rounds=[...b.rounds,{n:b.n,at:now,fronts:out.map(o=>({...o,text:joinThe(o.text)}))}].slice(-warRules.rounds);
  b.orders={};b.until=now+(b.trap?trapRules.choose:warRules.choose)*36e5;
  warSay(c,now,(b.trap?'Emboscada, ':castle.name+', ')+'ronda '+b.n+': '+out.filter(o=>!o.down && (o.zone || !o.front)).map(o=>(o.front?warFronts[o.front].name+'. ':'')+o.text).join(' '),id,'ronda');
  if(result)endBattle(rows,book,c,id,result,now);
  return b;
}
function endBattle(rows,book,c,id,winner,now){
  if(c.battles[id].trap)return endTrap(rows,book,c,id,winner,now);
  if(c.battles[id].field)return endField(rows,book,c,id,winner,now);
  const b=c.battles[id], castle=castleById(id), live=()=>rows.map(r=>book.row(r.id)), loser=otherSide(winner);
  c.duels=(c.duels||[]).filter(d=>d.castle!==id || d.state!=='reto');
  // Al perder la batalla, un héroe que sigue allí puede no salir.
  if(b.n)for(const h of hostsAt(live(),c,id,loser))if(h.person && !inDuel(c,h.id) && heroDown(h.row,warRules.drop,sackRandom))warSay(c,now,takeHero(rows,book,c,h.id,captorOf(live(),c,b,winner),'batalla',id,now),id,'rehen');
  for(const r of b.relief)if(r.men>0)c.npc={...c.npc,[r.castle]:(c.npc[r.castle]||0)+r.men};
  for(const {row,move} of troopsAt(live(),c,id,loser)){
    const copy=book.edit(row), cur=copy.game.moves.find(m=>m.id===move.id);
    if(move.kind==='front')warHome(copy,cur,now);
    else if(castleOfHouse(heroHouseOf(row.hero)).id===id || !move.way)dropMove(copy,cur);
    else setMove(copy,move.id,{status:'back',turned:now,home:now+(move.way||1)*36e5});
  }
  const battles={...c.battles};delete battles[id];c.battles=battles;c.past=[...(c.past||[]),{castle:id,by:b.by,winner,n:b.n,at:now,rounds:b.rounds.slice(-4)}].slice(-12);
  if(winner==='a'){
    c.npc={...c.npc,[id]:0};c.held={...c.held,[id]:{at:now}};
    warSay(c,now,'¡'+castle.name+' cae! Ahora es de la Casa '+c.house+'.',id,'toma');
    if(b.by==='a' && castle.minor){
      const all=live(), full=coffersOf(all,id,now), chest=Math.floor(full*warRules.chest), heroes=[...new Set(hostsAt(all,c,id,'a').map(h=>h.row))], each=Math.floor(chest/Math.max(1,heroes.length));
      if(each>0){for(const row of heroes){const copy=book.edit(row);copy.game.bag={...copy.game.bag,gold:copy.game.bag.gold+each};}
        const copy=book.edit(heroes[0]);copy.game.coffers={...copy.game.coffers,[id]:{at:now,left:full-chest}};c.gold=(c.gold||0)+each*heroes.length;warSay(c,now,'Los vencedores se reparten el tesoro: '+number.format(each*heroes.length)+' de oro.',id);}
    }
    warTell(rows,book,c,castle.name+' cayó en manos de la Casa '+c.house+'.');
    if(id===c.seat)finishWar(rows,book,c,'a','conquista',now);
  }else{
    if(b.by==='d'){const held={...c.held};delete held[id];c.held=held;c.npc={...c.npc,[id]:warRules.stay};warSay(c,now,'Los defensores recuperan '+castle.name+'.',id,'toma');}
    else{c.npc={...c.npc,[id]:b.npc};warSay(c,now,castle.name+' resiste. Los atacantes se retiran.',id,'toma');}
    warTell(rows,book,c,b.by==='d'?'Los defensores recuperaron '+castle.name+'.':castle.name+' resistió el ataque de la Casa '+c.house+'.');
  }
}
function finishWar(rows,book,c,winner,how,now){
  const live=()=>rows.map(r=>book.row(r.id));
  for(const id of Object.keys(c.battles)){const b=c.battles[id];for(const r of b.relief)if(r.men>0)c.npc[r.castle]=(c.npc[r.castle]||0)+r.men;}
  c.battles={};
  if(how==='conquista'){
    const victors=[...new Set(hostsAt(live(),c,c.seat,'a').map(h=>h.row))], losers=rows.filter(p=>p.hero && heroHouseOf(p.hero)===c.foe);
    let total=0;
    for(const p of losers){const copy=book.edit(p), n=Math.floor((copy.game.bag.gold||0)*warRules.loot);if(n>0){copy.game.bag={...copy.game.bag,gold:copy.game.bag.gold-n};total+=n;}}
    const each=Math.floor(total/Math.max(1,victors.length));
    for(const row of victors)if(each){const copy=book.edit(row);copy.game.bag={...copy.game.bag,gold:copy.game.bag.gold+each};}
    c.gold=(c.gold||0)+total;if(total)warSay(c,now,'La Casa '+c.house+' se lleva '+number.format(total)+' de oro del castillo principal.',c.seat);
  }
  for(const row of live())for(const move of frontMoves(row,c))if(move.status!=='back')warHome(book.edit(row),move,now);
  Object.assign(c,{stage:'fin',winner,how,ended:now});
  const seat=castleById(c.seat).name, text=how==='conquista'?'La Casa '+c.house+' tomó '+seat+' y ganó la guerra.':how==='olvido'?'La guerra se apagó sin vencedor.':'La Casa '+(winner==='a'?c.foe:c.house)+' se rindió. Gana la Casa '+(winner==='a'?c.house:c.foe)+'.';
  warSay(c,now,text,c.seat,'fin');warTell(rows,book,c,text+' Todos vuelven a casa.');
  for(const p of rows)if(p.hero && [c.house,c.foe].includes(heroHouseOf(p.hero))){const copy=book.edit(p);copy.game.truce={...copy.game.truce,[heroHouseOf(p.hero)===c.house?c.foe:c.house]:now+warRules.peace*36e5};}
}
// Llega una columna: refuerza, se une a la batalla, la empieza o entra sin pelear.
function warArrive(rows,book,c,row,move,now){
  const copy=book.edit(row), id=move.castle, castle=castleById(id), {side}=move, at=move.arrive, own=copy.game.moves.find(m=>m.id!==move.id && m.kind==='front' && m.war===c.id && m.status==='there' && m.castle===id);
  setMove(copy,move.id,{status:'there'});
  // Un héroe que llega solo se pone al frente de los suyos.
  if(own && move.person && !loadedMove(move)){mergeSquads(copy,c,move.id,own.id);move=copy.game.moves.find(m=>m.id===own.id);}
  if(!castle){copy.game=ravenTo(copy.game,'Tu ejército acampó en '+landName(pointById(id).realm)+'. Puedes dejarlo junto o repartirlo en hasta '+warRules.squads+' escuadrones, en Mis escuadrones.');return;}
  if(move.person){if(castle.realm===homeRealm(row.hero))delete copy.game.place;else copy.game.place=castle.realm;copy.game.castle=id;}
  for(const e of eventsAt(at))if(e.realm===castle.realm && !(move.hit||[]).includes(e.id)){
    const lost={units:{},recruits:{}};
    for(const [kind,rate] of Object.entries(skyEvents[e.kind].harm)){const part=bleed(copy,move.id,rate,[kind]);for(const g of ['units','recruits'])for(const [k,n] of Object.entries(part[g]))lost[g][k]=(lost[g][k]||0)+n;}
    setMove(copy,move.id,{hit:[...(copy.game.moves.find(m=>m.id===move.id).hit||[]),e.id]});
    noteLost(c,side,lost);
    if(Object.keys(lost.units).length || Object.keys(lost.recruits).length){warSay(c,at,skyEvents[e.kind].name+' alcanza a la columna de '+findHero(row.hero).name+' cerca de '+castle.name+'. Pierde: '+lostText(lost)+'.',id,'cielo');}
  }
  if(side==='t'){
    warSay(c,at,'La gente de la Casa '+heroHouseOf(row.hero)+' llega a '+castle.name+'. No está con ninguno de los dos bandos.',id,'batalla');
    copy.game=ravenTo(copy.game,'Tu gente llegó a '+castle.name+'. Entra en la guerra y elige a qué ejército atacas, o vuelve a casa.');
    for(const p of rows)if(p.hero && ['a','d'].includes(warSide(c,p.hero)) && teamsOn(rows.map(r=>book.row(r.id)),c,id).some(team=>team.side===warSide(c,p.hero))){const other=book.quiet(p);other.game=ravenTo(other.game,'Un ejército de la Casa '+heroHouseOf(row.hero)+' llegó a '+castle.name+'. No está con nadie.');}
    return;
  }
  const holder=c.held[id]?'a':'d', live=rows.map(r=>book.row(r.id)), b=c.battles[id];
  if(b){b.peak[side]=Math.max(b.peak[side],warTotal(live,c,b,side));warSay(c,at,findHero(row.hero).name+' llega a la batalla de '+castle.name+(side===b.by?' con los atacantes.':' a defenderla.').replace('defenderla',/^(Isla|Atalaya|Colina|Plaza|Roca|Tumba|Lanza|Piedra|Poza)/.test(castle.name)?'defenderla':'defenderlo'),id);return;}
  if(holder===side){warSay(c,at,findHero(row.hero).name+' llega a '+castle.name+'.',id);return;}
  const foes=troopsAt(live,c,id,holder).length>0 || (holder==='d' && warMen(c,id)>0);
  if(foes){openBattle(live,c,id,side,at);warTell(rows,book,c,'Empieza la batalla de '+castle.name+'. Da tus órdenes en las próximas '+warRules.choose+' horas.');}
  else if(side==='a')c.battles={...c.battles,[id]:{castle:id,by:'a',at,n:0,relief:[],rounds:[]}},endBattle(rows,book,c,id,'a',at);
  else{const held={...c.held};delete held[id];c.held=held;c.npc={...c.npc,[id]:warRules.stay};warSay(c,at,'Los defensores recuperan '+castle.name+' sin pelear.',id,'toma');}
}
function warTick(rows,book,now){
  for(const row of rows){const held=book.row(row.id).game?.captive;if(held && !rows.some(p=>p.hero===held.by))letGo(book,row,'Quien te tenía ya no está. Quedas libre y vuelves a casa.');}
  for(const row of rows)for(const move of book.row(row.id).game?.moves||[]){
    if(move.kind!=='front')continue;
    if(move.status==='back' && now>=move.home)dropWarMove(book.edit(row),move);
    else if(!conflictsOf(rows).some(({c})=>c.id===move.war) && move.status!=='back')warHome(book.edit(row),move,now);
  }
  for(const {row} of openWars(rows)){
    let c=book.row(row.id).game.conflict;
    const due=rows.flatMap(p=>p.hero?frontMoves(book.row(p.id),c).filter(m=>m.status==='going').flatMap(move=>{const trap=trapAhead(rows,book,c,p,move,now);return trap?[{p,move,trap,at:trap.at}]:now>=move.arrive?[{p,move,at:move.arrive}]:[];}):[]).sort((x,y)=>x.at-y.at), late=Object.values(c.battles).filter(b=>now>=b.until), last=Math.max(c.at,c.log.at(-1)?.at||0,...rows.flatMap(p=>frontMoves(p,c).map(m=>m.arrive||0)));
    const left=(c.sides.t||[]).some(id=>{const p=rows.find(x=>x.hero===id);return !p || (!frontMoves(book.row(p.id),c).some(m=>m.status!=='back') && !inDuel(c,id));});
    if(!due.length && !late.length && !left && now-last<warRules.idle*dayMs)continue;
    const copy=book.quiet(row);c=copy.game.conflict=structuredClone(c);
    for(const {p,move,trap} of due)if(c.stage==='abierta'){if(trap)springTrap(rows,book,c,p,move,trap);else warArrive(rows,book,c,p,move,now);}
    for(const id of late.map(b=>b.castle))for(let k=0;k<3 && c.stage==='abierta' && c.battles[id] && now>=c.battles[id].until;k++)warRound(rows,book,c,id,c.battles[id].until);
    // Quien se metió y ya se llevó a toda su gente deja de estar en esa guerra.
    if(c.sides.t?.length)c.sides={...c.sides,t:c.sides.t.filter(id=>{const p=rows.find(x=>x.hero===id);return p && (frontMoves(book.row(p.id),c).some(m=>m.status!=='back') || inDuel(c,id));})};
    if(c.stage==='abierta' && now-last>=warRules.idle*dayMs && !Object.keys(c.battles).length)finishWar(rows,book,c,null,'olvido',now);
    book.quiet(row).game.conflict=c;
  }
}
// ----- Órdenes que pasan por la cuenta de cada uno
const warActions=['warIntrude','declareWar','warInvite','warAnswer','warMove','warSplit','warMerge','warLead','warBack','warYield','freeHostage'];
function warChanges(rows,input,book,now,{open}){
  const actor=rows.find(p=>p.id===input.player), hero=actor.hero, own=heroHouseOf(hero), me=book.edit(actor), {action}=input, name=findHero(hero).name;
  if(action==='declareWar'){
    const foe=input.house, seat=castleOfHouse(foe), invited=[...new Set(input.invited??[])], foes=rows.filter(p=>p.hero && heroHouseOf(p.hero)===foe);
    ensurePlayer(!settings.page?.paused,'El staff ha pausado las salidas.');
    ensurePlayer(typeof foe==='string' && seat && foe!==own,'Elige otra casa.');
    ensurePlayer(foes.length,'Esa casa no tiene jugadores. No se le puede declarar la guerra.');
    ensurePlayer(!areAllies(own,foe),'La Casa '+foe+' es tu aliada.');
    ensurePlayer(speakerOf(own,rows)===hero,'La guerra la declara '+findHero(speakerOf(own,rows)).name+', que manda en tu casa.');
    for(const house of [own,foe])ensurePlayer(!openWars(rows).some(({c})=>[c.house,c.foe].includes(house)),'La Casa '+house+' ya está en guerra. Espera a que termine.');
    const peace=(me.game.truce?.[foe]||0)-now;
    ensurePlayer(peace<=0,'Hay tregua entre las dos casas. Podrás declararla en '+restText(peace)+'.');
    const mates=rows.filter(p=>p.hero && heroHouseOf(p.hero)===own).map(p=>p.hero);
    for(const id of [...mates,...foes.map(p=>p.hero)])ensurePlayer(!warFor(rows,id),findHero(id).name+' ya pelea en otra guerra.');
    ensurePlayer(invited.length+mates.length<=Math.max(warRules.crew,mates.length),'Con los tuyos, van hasta '+warRules.crew+' héroes.');
    for(const id of invited)ensurePlayer(rows.some(p=>p.hero===id) && ![own,foe].includes(heroHouseOf(id)) && !areAllies(heroHouseOf(id),foe),'Uno de los invitados no puede ir.');
    ensurePlayer(me.game.bag.gold>=warRules.price,'Te falta oro: la guerra cuesta '+number.format(warRules.price)+'.');
    me.game.bag.gold-=warRules.price;
    const code=Array.from({length:5},()=>'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.floor(sackRandom()*31)]).join('');
    // A quien se defiende lo llaman solos sus aliados, sus vasallos, su señor y su rey.
    const friends=rows.filter(p=>p.hero && ![own,foe].includes(heroHouseOf(p.hero)) && knownShip(foe,heroHouseOf(p.hero)) && !areAllies(heroHouseOf(p.hero),own) && !invited.includes(p.hero)).map(p=>p.hero);
    const c={id:crypto.randomUUID(),code,leader:hero,house:own,foe,seat:seat.id,realm:seat.realm,at:now,stage:'abierta',sides:{a:mates,d:foes.map(p=>p.hero)},invited:[...invited.map(id=>({hero:id,side:'a',by:hero})),...friends.map(id=>({hero:id,side:'d',by:houseLeaders[foe]||foes[0].hero}))],
      held:{},npc:{},battles:{},past:[],lost:{a:{units:{},recruits:{}},d:{units:{},recruits:{}},npc:0},gold:0,log:[],supervisor:null,notes:[],extra:{},sent:[],camp:campFor(own,seat,rows)};
    warSay(c,now,'La Casa '+own+' declara la guerra a la Casa '+foe+'. Quieren '+seat.name+'.',seat.id,'inicio');
    const zone=warZone(c), where=[...c.sides.a,...c.sides.d].map(id=>{const row=rows.find(p=>p.hero===id);return findHero(id).name+(row.game.travel?' va de viaje':' está en '+castleOf(row).name);});
    warSay(c,now,where.join('. ')+'.',null,'inicio');
    if(zone.length)warSay(c,now,'Entre ellos y '+seat.name+' hay '+zone.length+' pueblos y castillos. Los que queden sin tomar irán a ayudar.',null,'inicio');
    me.game.conflict=c;
    for(const p of rows){
      if(!p.hero || p.hero===hero)continue;
      const call=c.invited.find(i=>i.hero===p.hero), text=c.sides.d.includes(p.hero)?'¡La Casa '+own+' te declaró la guerra! Quieren '+seat.name+'.':call?(call.side==='a'?name+' te llama a la guerra contra la Casa '+foe+'.':'La Casa '+foe+' está en guerra con la Casa '+own+' y te pide ayuda.')+' Responde en el mapa.':'La Casa '+own+' declaró la guerra a la Casa '+foe+'.';
      const copy=book.quiet(p);copy.game=ravenTo(copy.game,text);
    }
    return book.out();
  }
  if(action==='freeHostage'){
    const held=rows.find(p=>p.hero && p.hero===input.hero), captive=held?.game.captive;
    ensurePlayer(captive?.by===hero,'Ese héroe no es tu rehén.');
    letGo(book,held,name+' te dejó libre. Ya estás en casa.');
    const old=openWars(rows).find(({c})=>c.id===captive.war);
    if(old){const copy=book.quiet(old.row);copy.game.conflict=structuredClone(copy.game.conflict);warSay(copy.game.conflict,now,name+' deja libre a '+findHero(held.hero).name+'.',null,'rehen');}
    return book.out();
  }
  const found=typeof input.war==='string'?openWars(rows).find(({c})=>c.id===input.war):warFor(rows,hero);
  ensurePlayer(found,'Esa guerra ya terminó.');
  const chief=book.quiet(found.row), c=chief.game.conflict=structuredClone(chief.game.conflict);
  let side=warSide(c,hero);
  // Meterse en una guerra ajena. Desde ahí, su casa también está en guerra.
  if(action==='warIntrude'){
    ensurePlayer(!settings.page?.paused,'El staff ha pausado las salidas.');
    ensurePlayer(!side,'Ya peleas en esa guerra.');
    ensurePlayer(!warFor(rows,hero),'Ya peleas en otra guerra.');
    ensurePlayer(![c.house,c.foe].includes(own),'Tu casa ya es de esa guerra.');
    ensurePlayer(c.supervisor?.hero!==hero && c.supervisor?.player!==actor.id,'Narras esa guerra. No puedes pelear en ella.');
    ensurePlayer(castleById(input.castle),'Elige a qué castillo vas.');
    const houses=new Set([...(c.sides.t||[]).map(heroHouseOf),own]);
    ensurePlayer(houses.size<=thirdRules.houses,'Ya hay '+thirdRules.houses+' casas metidas en esa guerra.');
    c.sides={...c.sides,t:[...(c.sides.t||[]),hero]};c.invited=c.invited.filter(i=>i.hero!==hero);side='t';
  }
  if(action==='warAnswer'){
    const call=c.invited.find(i=>i.hero===hero);
    ensurePlayer(call && !side,'Esa llamada ya no está disponible.');
    if(input.accept===true){
      ensurePlayer(!warFor(rows,hero),'Ya peleas en otra guerra.');
      ensurePlayer(c.sides[call.side].length<(call.side==='a'?warRules.crew:warRules.helpers),'Ese bando ya está completo.');
      ensurePlayer(!areAllies(own,call.side==='a'?c.foe:c.house),'Tienes una alianza con el otro bando.');
      c.sides={...c.sides,[call.side]:[...c.sides[call.side],hero]};warSay(c,now,name+' (Casa '+own+') se une a los '+warSides[call.side].toLowerCase()+'.');
    }
    c.invited=c.invited.filter(i=>i.hero!==hero);
    return book.out();
  }
  ensurePlayer(side,'No peleas en esa guerra.');
  const lead=side==='a'?hero===c.leader:speakerOf(c.foe,rows)===hero;
  if(action==='warInvite'){
    const to=input.to;
    ensurePlayer(lead,'Solo quien manda en tu bando puede llamar a otros.');
    ensurePlayer(rows.some(p=>p.hero===to) && !warSide(c,to) && !warFor(rows,to),'Ese héroe no puede venir.');
    ensurePlayer(!areAllies(heroHouseOf(to),side==='a'?c.foe:c.house),'Es aliado del otro bando.');
    ensurePlayer(c.sides[side].length+c.invited.filter(i=>i.side===side && i.by===hero).length<(side==='a'?warRules.crew:warRules.helpers),'Tu bando ya está completo.');
    c.invited=[...c.invited.filter(i=>i.hero!==to),{hero:to,side,by:hero}];
    const other=book.quiet(rows.find(p=>p.hero===to));other.game=ravenTo(other.game,name+' te llama a la guerra '+(side==='a'?'contra la Casa '+c.foe:'para defender a la Casa '+c.foe)+'. Responde en el mapa.');
    return book.out();
  }
  if(action==='warYield'){
    ensurePlayer(lead,'Solo quien manda en tu bando puede rendirse.');
    finishWar(rows,book,c,otherSide(side),'rendicion',now);
    return book.out();
  }
  if(action==='warBack'){
    const move=me.game.moves.find(m=>m.id===input.move && m.kind==='front' && m.war===c.id);
    ensurePlayer(move && move.status!=='back','Esas tropas ya vuelven.');
    ensurePlayer(move.status==='going' || !fightsOf(c,actor,move).length,'Están peleando. Para salir, ordena la retirada en la batalla.');
    warHome(me,move,now);
    return book.out();
  }
  if(['warSplit','warMerge','warLead'].includes(action))return squadChanges(me,c,action,input,()=>book.out());
  // Mover: desde donde estén las tropas o el héroe, hasta un castillo de esta guerra o el campamento de los atacantes.
  const camp=side==='a' && c.camp && ['campo',c.camp].includes(input.castle)?pointById(c.camp):null, goal=camp||castleById(input.castle), home=castleOfHouse(own).id;
  ensurePlayer(goal && (camp || goal.id===c.seat || warZone(c).includes(goal.id)),'Ese castillo no está en esta guerra.');
  let move=null, from=home, load=null;
  if(input.source==='sede' || input.source==='heroe'){
    const person=input.source==='heroe' || input.person===true, alone=input.source==='heroe';
    if(!alone)open();
    if(person){ensurePlayer(!me.game.raid && !me.game.travel,'Tu héroe ya está ocupado.');from=alone?castleOf(actor).id:home;ensurePlayer(alone || castleOf(actor).id===home,'Tu héroe está en '+castleOf(actor).name+'. Muévelo aparte.');}
    const units=alone?{}:kitUnits(input.kit), beasts=alone?[]:readBeasts(actor,{beasts:input.kit?.beasts},person), recruits=alone?[]:kitRecruits(me,input.kit);
    load={person,units,beasts,recruits};
    ensurePlayer(person || loadedMove(load),'Elige qué tropas van.');
  }else{
    move=me.game.moves.find(m=>m.id===input.source && m.status==='there' && (m.kind==='guard' || (m.kind==='front' && m.war===c.id)));
    ensurePlayer(move && spotById(move.castle),'Esas tropas ya no están ahí.');
    ensurePlayer(!fightsOf(c,actor,move).length,'Están peleando. Para salir, ordena la retirada en la batalla.');
    if(input.kit && move.kind==='front')move=splitSquad(me,c,move.id,input.kit,input.person===true);
    from=move.castle;load={person:move.kind==='front' && !!move.person,units:move.units,beasts:move.beasts||[],recruits:move.recruits||[]};
    if(!load.person && input.person===true){ensurePlayer(freeAt(actor,from),'Tu héroe no está en '+spotName(from)+'.');load.person=true;}
    me.game.moves=me.game.moves.filter(m=>m.id!==move.id);
  }
  ensurePlayer(from!==goal.id || input.source==='sede','Ya están ahí.');
  ensurePlayer(input.mode!=='barco' || armyUnits.ships.some(u=>load.units[u.id]>0),'Para ir por mar, manda al menos un barco.');
  openWay({from,to:goal.id,mode:input.mode==='barco'?'barco':'caballo'});
  const mode=input.mode==='barco'?'barco':'caballo', way=warHours(from,goal.id,{mode},now)*(c.sides[side].some(x=>wedded(me.hero,x))?1-bondRules.wedSpeed/100:1), id=move?.id||crypto.randomUUID(), squad=move?.kind==='front' && move.squad || squadFree(me,c);
  ensurePlayer(squad,squadFull);
  const next={id,kind:'front',war:c.id,side,squad,status:'going',...load,gold:0,gift:false,house:own,realm:goal.realm,from,castle:goal.id,start:now,arrive:now+way*36e5,way,...(mode==='barco'?{sea:true}:{}),...(move?.hit?{hit:move.hit}:{})};
  me.game.moves=[...me.game.moves,next];
  if(load.person){me.game.raid=marker(next,'Guerra: '+(camp?'el campamento':goal.name),hero);}
  if(side!=='t')warSay(c,now,way?name+' mueve gente desde '+(from===c.camp?'su campamento':spotName(from))+'.':name+' llama a su gente en '+goal.name+'.');
  return book.out();
}
// ----- Órdenes de batalla y narrador
function warWait(rows,c,b){return ['a','d'].flatMap(side=>hostsAt(rows,c,b.castle,side)).filter(h=>!b.orders[h.key] && !b.auto?.[h.key]).map(h=>h.id).filter((id,i,all)=>all.indexOf(id)===i);}
function warOpenCopy(rows,id){
  const found=openWars(rows).find(({c})=>c.id===id);
  ensurePlayer(found,'Esa guerra ya terminó.');
  const book=ledgerBook(rows), copy=book.quiet(found.row);
  return {book,c:copy.game.conflict=structuredClone(copy.game.conflict),row:found.row};
}
// Sin «squad», la orden vale para todos los escuadrones de ese jugador en la batalla.
function warOrder(rows,{war,castle,player,front,tactic,squad,text='',bonus=0,why=''},now=Date.now()){
  const {book,c}=warOpenCopy(rows,war), me=rows.find(p=>p.id===player), b=typeof castle==='string' && Object.hasOwn(c.battles,castle)?c.battles[castle]:null, side=b && fightSide(c,b,me?.hero);
  ensurePlayer(side && b,'Esa batalla ya terminó.');
  const mine=hostsAt(rows,c,castle,side).filter(h=>h.id===me.hero && (squad===undefined || h.key===squad)), role=side===b.by?'a':'d', pick=typeof tactic==='string' && Object.hasOwn(warTactics[role],tactic)?warTactics[role][tactic]:null;
  ensurePlayer(mine.length,squad===undefined?'No tienes tropas en esa batalla.':'Ese escuadrón ya no está en la batalla.');
  ensurePlayer(pick && mine.some(h=>tacticOff(b,pick,h)!=='no'),'Elige una orden.');
  ensurePlayer(!pick.trap || mine.some(h=>!tacticOff(b,pick,h)),'Ya no puedes usar eso.');
  const dare=mine.some(h=>h.person)?inDuel(c,me.hero):null, some=find=>mine.some(find);
  if(pick.leave && b.fight?.in?.[me.hero] && mine.some(h=>h.person)){ensurePlayer(b.fight.state==='llamada','Tu bestia está peleando. Termina esa pelea antes de retirarte.');const rest={...b.fight.in};delete rest[me.hero];if(b.fight.by===me.hero || !Object.keys(rest).length)delete b.fight;else b.fight={...b.fight,in:rest};}
  if(pick.leave && dare){
    ensurePlayer(dare.state==='reto','Tienes un duelo pendiente. Termínalo antes de retirarte.');
    c.duels=c.duels.filter(d=>d.id!==dare.id);warSay(c,now,'El duelo entre '+findHero(dare.from).name+' y '+findHero(dare.to).name+' no llega a pelearse.',castle,'duelo');
  }
  if(!pick.leave){
    ensurePlayer(frontsOf(rows,c,b).includes(front),'Ese lugar ya no está en juego.');
    ensurePlayer(front!=='retaguardia' || side===b.by,'Ahí solo pelean los refuerzos.');
    ensurePlayer(some(h=>hostForce(h,front)>0),front==='mar'?'Necesitas barcos para pelear en el mar.':front==='cielo'?'Necesitas una bestia que vuele.':'No tienes con qué pelear ahí.');
    ensurePlayer(!pick.siege || some(h=>siegeAt(h,front)>0),'No tienes máquinas de asedio.');ensurePlayer(!pick.fire || some(h=>barrelsOf(h)>0),'No tienes barriles de fuego valyrio.');
    ensurePlayer(!pick.fronts || pick.fronts.includes(front),'El derrumbe solo sirve en el paso y en la salida.');
    ensurePlayer(!pick.walls || (!b.phase && ['puerta','muralla'].includes(front)),'El aceite solo sirve en la puerta y en la muralla.');
  }
  // La idea se cuenta una vez, aunque la sigan todos.
  const teller=mine.find(h=>pick.leave || hostForce(h,front)>0);
  // El defensor volvió: la batalla lo espera otra vez.
  if(b.auto)for(const h of mine){b.auto={...b.auto};delete b.auto[h.key];}
  for(const h of mine)b.orders={...b.orders,[h.key]:{front:pick.leave?null:front,tactic,text:h===teller?cleanText(text,400):'',bonus:between(Math.trunc(bonus)||0,-warRules.context,warRules.context),why:cleanText(why,180),at:now}};
  if(!warWait(rows,c,b).length)warRound(rows,book,c,castle,now);
  return book.out();
}
// ----- Lo que adelanta o suelta el supervisor
// Salta el viaje de las tropas en guerra. También el regreso, aunque la guerra ya haya acabado.
function warSkip(rows,{war,move},now=Date.now()){
  const found=conflictsOf(rows).find(({c})=>c.id===war);
  ensurePlayer(found,'Esa guerra ya terminó.');
  const book=ledgerBook(rows), end=m=>m.status==='going'?m.arrive:m.status==='back'?m.home:0;
  const list=rows.flatMap(p=>p.hero?frontMoves(p,found.c).filter(m=>(move==='todos' || m.id===move) && end(m)>now).map(m=>({p,m})):[]).sort((x,y)=>end(x.m)-end(y.m));
  ensurePlayer(list.length,'No hay ningún viaje que saltar.');
  // Llegan en el mismo orden en que iban a llegar.
  list.forEach(({p,m},i)=>{const at=now-list.length+i;setMove(book.quiet(p),m.id,m.status==='going'?{arrive:at}:{home:at});});
  for(const p of new Set(list.map(x=>x.p))){const copy=book.quiet(p);copy.game=ravenTo(copy.game,'El narrador saltó el viaje de tus tropas.');}
  return book.out();
}
// En el saqueo salta hasta lo siguiente que pase: un encuentro en el camino, el castillo o la casa.
function sackSkip(rows,player,now=Date.now()){
  const row=rows.find(p=>p.id===player), old=row?.game?.sack;
  ensurePlayer(old?.stage==='marcha' || (old?.stage==='vuelta' && old.home>now),'No hay ningún viaje que saltar.');
  const book=ledgerBook(rows), copy=book.edit(row), s=structuredClone(old);
  if(s.stage==='vuelta'){s.home=now;setMove(copy,s.move,{home:now});}
  else{
    s.share=Math.min(1,s.share+(1-s.share)*(now-s.start)/Math.max(1,s.way*36e5));
    s.start=now-1;s.way=1/36e5;s.arrive=now;s.prev=null;
    setMove(copy,s.move,{arrive:now});
    sackSay(s,{at:now,facts:'El supervisor salta el viaje.',kind:'tiempo'});
  }
  copy.game.sack=s;
  return book.out();
}
// Los rehenes que puede soltar: los de las guerras que narró.
const wardsOf=(rows,player)=>rows.filter(p=>p.hero && p.game?.captive?.boss===player).map(p=>({hero:p.hero,by:p.game.captive.by,castle:p.game.captive.castle,at:p.game.captive.at}));
function warFree(rows,{player,hero,name},now=Date.now()){
  const held=rows.find(p=>p.hero && p.hero===hero), captive=held?.game?.captive;
  ensurePlayer(captive && captive.boss===player,'Ese rehén no es de una guerra que narres.');
  const book=ledgerBook(rows), who=findHero(hero).name, owner=rows.find(p=>p.hero===captive.by), old=openWars(rows).find(({c})=>c.id===captive.war);
  letGo(book,held,name+', que supervisa, te dejó libre. Ya estás en casa.');
  if(owner){const copy=book.quiet(owner);copy.game=ravenTo(copy.game,name+', que supervisa, liberó a '+who+'.');}
  if(old){const copy=book.quiet(old.row);copy.game.conflict=structuredClone(copy.game.conflict);warSay(copy.game.conflict,now,name+', que supervisa, deja libre a '+who+'.',null,'rehen');}
  return book.out();
}
// Con el código de una guerra que ya acabó se entra solo a soltar a sus rehenes.
function wardJoin(rows,{text,player,name}){
  const held=rows.filter(p=>p.hero && p.game?.captive?.code===text), me=heroHouseOf(rows.find(p=>p.id===player)?.hero);
  ensurePlayer(text.length===5 && held.length,'No hay ninguna guerra ni rehén con ese código.');
  ensurePlayer(!held.some(p=>p.id===player || (me && [heroHouseOf(p.hero),p.game.captive.house].includes(me))),'No puedes supervisar a un rehén de tu casa.');
  const taken=held.find(p=>p.game.captive.boss && p.game.captive.boss!==player);
  ensurePlayer(!taken,'Ese rehén ya tiene supervisor: '+(rows.find(p=>p.id===taken?.game.captive.boss)?.name||'otra persona')+'.');
  const book=ledgerBook(rows);
  for(const p of held)if(!p.game.captive.boss){
    const copy=book.quiet(p), owner=rows.find(x=>x.hero===p.game.captive.by);copy.game.captive={...copy.game.captive,boss:player};copy.game=ravenTo(copy.game,name+' supervisa ahora tu caso y puede liberarte.');
    if(owner){const other=book.quiet(owner);other.game=ravenTo(other.game,name+' supervisa ahora a tu rehén, '+findHero(p.hero).name+', y puede liberar'+loLa(p.hero)+'.');}
  }
  return {id:null,changes:book.out()};
}
function warJoin(rows,{code,player,name}){
  const text=String(code||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8), found=openWars(rows).find(({c})=>c.code===text), me=rows.find(p=>p.id===player);
  if(!found)return wardJoin(rows,{text,player,name});
  ensurePlayer(!warSide(found.c,me?.hero) && ![found.c.house,found.c.foe].includes(heroHouseOf(me?.hero)),'No puedes narrar una guerra en la que está tu casa.');
  ensurePlayer(!found.c.supervisor || found.c.supervisor.player===player,'Esa guerra ya tiene narrador: '+found.c.supervisor?.name+'.');
  const {book,c}=warOpenCopy(rows,found.c.id);
  c.supervisor={player,name,hero:me?.hero||null};c.invited=c.invited.filter(i=>i.hero!==me?.hero);
  for(const p of rows)if(p.game?.captive?.war===c.id && !p.game.captive.boss){const copy=book.quiet(p);copy.game.captive={...copy.game.captive,boss:player};}
  if(!found.c.supervisor)warTell(rows,book,c,name+' ya narra la guerra.');
  return {id:c.id,changes:book.out()};
}
// Lo que toca el narrador: ventajas, recordatorios, eventos, contar algo o cerrar una ronda.
function warTune(rows,{war,extra,note,event,tale,close},now=Date.now()){
  const {book,c}=warOpenCopy(rows,war);
  if(extra!==undefined){
    ensurePlayer(['a','d'].includes(extra?.side) && Number.isInteger(extra.n) && Math.abs(extra.n)<=warRules.context,'La ventaja va de −3 a +3.');
    c.extra={...c.extra,[extra.side]:extra.n?{n:extra.n,text:cleanText(extra.text,60)||'El narrador'}:null};
  }
  if(note!==undefined){const text=cleanText(note,240);ensurePlayer(text,'Escribe qué quieres recordarle.');c.notes=[...c.notes,text].slice(-6);}
  if(tale!==undefined){const text=cleanText(tale,1200);ensurePlayer(text,'Escribe qué pasa.');warSay(c,now,text,null,'narrador');}
  if(event!==undefined){
    ensurePlayer(typeof event?.kind==='string' && Object.hasOwn(skyEvents,event.kind) && Object.hasOwn(skyHabits,event.realm||''),'Elige el evento y el reino.');
    ensurePlayer(skyFits(event.realm).includes(event.kind),'Ese evento no puede pasar allí.');
    ensurePlayer((c.sent||[]).filter(e=>now<e.until).length<2,'Ya hay dos eventos tuyos. Espera a que terminen.');
    const id='narrador-'+crypto.randomUUID().slice(0,8);
    c.sent=[...(c.sent||[]).filter(e=>now<e.until),{id,kind:event.kind,realm:event.realm,at:now,until:now+skyEvents[event.kind].days[0]*dayMs,...skySpot(event.kind,event.realm,id)}];
    warSay(c,now,skyEvents[event.kind].name+' en '+landName(event.realm)+'.',null,'cielo');
  }
  if(close!==undefined){
    ensurePlayer(typeof close==='string' && Object.hasOwn(c.battles,close),'Esa batalla ya terminó.');
    warRound(rows,book,c,close,now);
  }
  return book.out();
}
// ===== Eventos activos =====
// Se ven en el mapa y lo cambian mientras duran: caminos cortados, mares cerrados, castillos en cuarentena. A algunos se puede ir.
const eventRules={river:22,detour:1.4,sea:40,talk:12,rebels:700,pirates:800,wreck:[3000,8000],prize:[4000,7000],zone:30,burn:[.04,.1],fresh:2,turn:3,
  need:16000,air:3000,bows:1/3,wound:4000,least:8000,again:6,join:12,egg:50,share:12,hatch:7,xp:300,calls:2,first:.8,ambushed:4,keep:2,...settings.events};
const eventOf=(id,now=Date.now())=>typeof id==='string'?eventsAt(now).find(e=>e.id===id)||null:null;
const eventLive=(kind,now=Date.now())=>eventsAt(now).filter(e=>e.kind===kind);
// Un río desbordado corta el camino si pasa por allí: hay que dar un rodeo.
const roadHit=(from,to,mode,via,e,near)=>{const a=spotById(from), b=spotById(to);if(!a || !b || (a.x===b.x && a.y===b.y))return false;const hit=passOf(a,b,mode,{id:e.id,x:e.x,y:e.y},false,via||[]);return hit.far<=near && hit.share>.02 && hit.share<.98;};
const floodOn=(from,to,mode,via,now=Date.now())=>mode==='caballo'?eventLive('flood',now).find(e=>roadHit(from,to,'caballo',via,e,eventRules.river))||null:null;
const pirateOn=(from,to,via,now=Date.now())=>eventLive('pirates',now).find(e=>{const a=spotById(from), b=spotById(to);if(!a || !b || (a.x===b.x && a.y===b.y))return false;return passOf(a,b,'barco',{id:e.id,x:e.x,y:e.y},true,via||[]).far<=eventRules.sea;})||null;
const plagueAt=(id,now=Date.now())=>eventLive('plague',now).find(e=>e.spot===id)||null, revoltAt=(id,now=Date.now())=>eventLive('revolt',now).find(e=>e.spot===id)||null;
const ashOn=(realm,now=Date.now())=>eventLive('ash',now).some(e=>e.realm===realm);
// Lo que impide una salida, en palabras. Vacío si se puede.
function wayShut({from,to,mode='caballo',via=null},now=Date.now()){
  for(const id of [from,to]){const sick=plagueAt(id,now);if(sick)return 'Hay peste en '+spotName(id)+'. Nadie entra ni sale hasta que pase.';}
  if(mode==='barco'){const e=pirateOn(from,to,via,now);if(e)return 'Los piratas cerraron el mar cerca de '+spotName(pointById(e.spot)?.near||e.spot)+'. Ve por tierra, espera o échalos con tu flota.';}
  if(mode==='volar' && ashOn('rey-valyria',now)){const a=spotById(from), b=spotById(to);if([a?.realm,b?.realm].includes('rey-valyria') || (a && b && skiesOf([a,...(via||[]),b]).some(s=>s.realm==='rey-valyria')))return 'La ceniza cubre el cielo de Valyria. No se puede volar por allí hasta que pase.';}
  return '';
}
const openWay=way=>{const why=wayShut(way);ensurePlayer(!why,why);};
// ----- Ir a un evento
const eventMoves=(row,id=null)=>(row.game?.moves||[]).filter(m=>m.kind==='event' && (!id || m.event===id));
const eventArmy=move=>({units:move.units||{},recruits:move.recruits||[],beasts:move.beasts||[]});
function eventHome(copy,id,now){
  const move=copy.game.moves.find(m=>m.id===id);if(!move || move.status==='back')return;
  const way=move.status==='going'?Math.max(.05,Math.min((now-move.start)/36e5,move.way)):move.way;
  if(!loadedMove(move) && !move.person)return dropMove(copy,move);
  setMove(copy,id,{status:'back',turned:now,home:now+way*36e5});
}
const closeSky=(copy,e)=>{copy.game.skyDone=[...(copy.game.skyDone||[]).filter(d=>d.until>Date.now()),{id:e.id,until:e.until||Date.now()+4*dayMs}].slice(-12);};
const pickIn=([low,high],roll,step=100)=>low+Math.round(roll()*(high-low)/step)*step;
// La gente llega: lo que pasa depende de qué evento sea.
function eventArrive(rows,book,row,move,now,roll){
  const copy=book.edit(row), at=move.arrive, e=eventsAt(now).find(x=>x.id===move.event), tell=text=>{copy.game=ravenTo(copy.game,text);}, name=findHero(row.hero).name, kind=skyEvents[move.what]?.name||'El evento', place=spotName(move.spot);
  setMove(copy,move.id,{status:'there'});
  if(!e){tell('Tu gente llegó cerca de '+place+', pero ya no queda nada: '+kind.toLowerCase()+' terminó. Vuelven a casa.');return eventHome(copy,move.id,at);}
  if(move.what==='dragon'){tell('Tu gente ya está donde anda el dragón salvaje. Toca el evento en el mapa para preparar el ataque o volver.');return;}
  if(move.what==='wreck'){
    const gold=pickIn(eventRules.wreck,roll), pearls=roll()<.5?1+Math.floor(roll()*2):0;
    copy.game.bag={...copy.game.bag,gold:copy.game.bag.gold+gold,...(pearls?{materials:{...copy.game.bag.materials,'Perla negra':(copy.game.bag.materials?.['Perla negra']||0)+pearls}}:{})};
    closeSky(copy,e);tell('Llegaste primero al barco naufragado. Te llevas '+number.format(gold)+' de oro'+(pearls?' y '+pearls+(pearls>1?' perlas negras':' perla negra'):'')+'.');
    return eventHome(copy,move.id,at);
  }
  if(move.what==='pirates'){
    const force=Math.round(seaForce(row,move)), chance=winChance(force,eventRules.pirates), won=roll()*100<chance, lost=wound(copy,move.id,won?roll()*.12:.25+roll()*.2), odds=' Eran '+number.format(force)+' de poder contra '+number.format(eventRules.pirates)+'. Tus bajas: '+lostText(lost)+'.';
    if(won){const gold=pickIn(eventRules.prize,roll);copy.game.bag={...copy.game.bag,gold:copy.game.bag.gold+gold};closeSky(copy,e);tell('Tu flota echó a los piratas de '+place+'. El mar vuelve a estar abierto y te llevas '+number.format(gold)+' de oro.'+odds);}
    else tell('Los piratas de '+place+' rechazaron a tu flota. El mar sigue cerrado.'+odds);
    return eventHome(copy,move.id,at);
  }
  if(move.what==='revolt'){
    const attrs={...findHero(row.hero).attrs};for(const key of progressAt(row.game).breaks||[])attrs[key]++;
    let won=false, text='';
    if(move.how==='dialogo'){
      const love=book.row(row.id).game.civic?.love||0, nat=1+Math.floor(roll()*20), bonus=duelMod(attrs.carisma)+(love>=20?2:love<=-20?-2:0);won=nat===20 || (nat>1 && nat+bonus>=eventRules.talk);
      text=(won?name+' habló con la gente de '+place+' y la rebelión terminó.':'La gente de '+place+' no quiso escuchar a '+name+'. La rebelión sigue. Podrás volver a intentarlo mañana.')+' Sacaste '+nat+(bonus?' '+(bonus>0?'+':'−')+' '+Math.abs(bonus):'')+' y hacía falta '+eventRules.talk+'.';
    }else{
      const force=Math.round(landForce(row,eventArmy(move))*(move.person?warRules.person:1)+(move.person?10:0)), chance=winChance(force,eventRules.rebels);won=roll()*100<chance;
      const lost=wound(copy,move.id,(won?roll()*.1:.2+roll()*.2)*(won?winnerLoss(heroHouseOf(row.hero)):1));
      text=(won?'Tu gente aplastó la rebelión de '+place+'. El pueblo te teme más y te quiere menos.':'Los rebeldes de '+place+' aguantaron. La rebelión sigue.')+' Eran '+number.format(force)+' de poder contra '+number.format(eventRules.rebels)+'. Tus bajas: '+lostText(lost)+'.';
    }
    copy.game.calmed={...copy.game.calmed,[e.house]:at};
    if(won)for(const {id,civic} of courtLink.calm(rows.map(r=>book.row(r.id)),row.hero,move.how,now)){const other=book.edit(rows.find(r=>r.id===id));other.game={...other.game,civic};}
    tell(text);
    if(won)for(const p of rows)if(p.hero && p.hero!==row.hero && heroHouseOf(p.hero)===e.house){const other=book.edit(p);other.game=ravenTo(other.game,(move.how==='dialogo'?name+' calmó con palabras':name+' aplastó')+' la rebelión de '+place+'.');}
    return eventHome(copy,move.id,at);
  }
  eventHome(copy,move.id,at);
}
// ----- El dragón salvaje
// Lo que hay contra él. En el aire solo cuentan los escorpiones y lo que vuela; los arqueros ayudan hasta un tercio de lo que pide. Abajo cuenta todo.
const dragonFoe={id:'dragon-salvaje',beasts:['Dragón valyrio']};
function dragonForce(row,move){
  const part=(units,beasts,recruits=[])=>{const group=recruits.map((g,i)=>({id:'puesto-'+i,species:g.species,count:g.count,xp:g.xp||0})), pick=list=>Object.fromEntries(list.map(u=>[u.id,units?.[u.id]||0])), p=memberPower({...row,game:{...row.game,xp:0,equipped:{},stable:[...stableOf(row.hero,row.game),...group]}},{...emptyKit(),troops:pick(armyUnits.troops),siege:pick(armyUnits.siege.filter(u=>!u.only)),beasts,recruits:Object.fromEntries(group.map(g=>[g.id,g.count]))},dragonFoe,0,{resonance:0}), raw=p.hero+p.mount+p.army;return raw?(p.mount+p.army)*(p.total/raw):0;};
  const wings=(move.beasts||[]).filter(id=>isFlyer(row,id)), bowmen=(move.recruits||[]).filter(g=>recruitKinds.Arqueros.includes(g.species));
  const bolts=part({escorpion:move.units?.escorpion||0},[]), air=part({},wings), bows=part({arqueros:move.units?.arqueros||0},[],bowmen), hero=move.person?memberPower(row,emptyKit(),dragonFoe,0,{resonance:0}).hero:0;
  return {bolts,air,bows,all:part(move.units,move.beasts||[],move.recruits||[])+hero};
}
const dragonWounds=(rows,id)=>rows.reduce((n,p)=>n+(p.game?.scars||[]).filter(s=>s===id).length,0);
const atDragon=(rows,id)=>rows.flatMap(p=>p.hero?eventMoves(p,id).filter(m=>m.status==='there').map(move=>({row:p,move})):[]);
function dragonOdds(rows,id,heroes){
  const sum={bolts:0,air:0,bows:0,all:0};
  for(const {row,move} of atDragon(rows,id))if(heroes.includes(row.hero)){const f=dragonForce(row,move);for(const k of Object.keys(sum))sum[k]+=f[k];}
  const need=Math.max(eventRules.least,eventRules.need-eventRules.wound*dragonWounds(rows,id)), archers=Math.min(sum.bows,eventRules.air*eventRules.bows), sky=Math.round(sum.bolts+sum.air+archers), all=Math.round(sum.all);
  return {bolts:Math.round(sum.bolts),wings:Math.round(sum.air),bows:Math.round(archers),sky,air:eventRules.air,all,need,down:sum.bolts+sum.air>0?winChance(sky,eventRules.air):0,kill:winChance(all,need)};
}
const huntsOf=rows=>rows.filter(p=>p.hero && p.game?.hunt).map(row=>({row,h:row.game.hunt}));
const huntOn=(rows,id)=>huntsOf(rows).find(({h})=>h.event===id && h.stage==='junta')||null;
const huntTell=(rows,book,heroes,text,skip=null)=>{for(const p of rows)if(heroes.includes(p.hero) && p.hero!==skip){const copy=book.quiet(p);copy.game=ravenTo(copy.game,text);}};
const setHunt=(rows,book,h)=>{const copy=book.quiet(rows.find(p=>p.hero===h.by));copy.game.hunt=h;};
function strikeDragon(rows,book,old,now,roll){
  const h=structuredClone(old), live=()=>rows.map(r=>book.row(r.id)), crew=atDragon(live(),h.event).filter(({row})=>h.in.includes(row.hero)), place=spotName(h.spot);
  h.in=crew.map(({row})=>row.hero);
  if(!crew.length){Object.assign(h,{stage:'fin',ended:now,result:'nadie'});return setHunt(rows,book,h);}
  const o=dragonOdds(live(),h.event,h.in), houses=[...new Set(h.in.map(heroHouseOf))], down=roll()*100<o.down, dead=down && roll()*100<o.kill, lines=[];
  const bleedAll=([low,high],won)=>crew.map(({row,move})=>{const lost=wound(book.edit(row),move.id,(low+roll()*(high-low))*(won?winnerLoss(heroHouseOf(row.hero)):1));return {hero:row.hero,lost};});
  const who=new Intl.ListFormat('es').format(houses.map(x=>'la Casa '+x));
  lines.push('Atacan '+who+' con '+number.format(o.sky)+' de poder contra el aire y '+number.format(o.all)+' en total.');
  const fell=bleedAll(!down?[.25,.45]:!dead?[.2,.35]:[.05,.15],dead);
  if(!down)lines.push('No logran bajarlo del cielo. El dragón los quema desde arriba.');
  else if(!dead)lines.push('Lo bajan del cielo y lo hieren, pero se levanta otra vez. La próxima vez pedirá menos fuerza.');
  else lines.push('Lo bajan del cielo y lo rematan en el suelo. El dragón salvaje cae.');
  for(const f of fell)lines.push('Bajas de '+findHero(f.hero).name+': '+lostText(f.lost)+'.');
  const chief=book.edit(rows.find(p=>p.hero===h.by)), e=eventsAt(now).find(x=>x.id===h.event);
  Object.assign(h,{at:now,odds:o,lines,result:!down?'arriba':!dead?'herido':'caido'});
  if(!dead){if(down)chief.game.scars=[...(chief.game.scars||[]),h.event].slice(-6);Object.assign(h,{stage:'fin',ended:now,again:now+eventRules.again*36e5});setHunt(rows,book,h);huntTell(rows,book,h.in,lines.slice(1,2)[0]+' '+'Podrán intentarlo otra vez en '+eventRules.again+' horas.');return;}
  if(e)closeSky(chief,e);
  for(const {row,move} of crew)if(move.person){const copy=book.edit(row);copy.game.xp=(copy.game.xp||0)+eventRules.xp;}
  const egg=roll()*100<eventRules.egg;
  lines.push(egg?'Entre las cenizas de su nido hay un huevo.':'En su nido no hay ningún huevo.');
  // Quien estaba allí sin pelear vuelve a casa.
  for(const {row,move} of atDragon(live(),h.event))if(!h.in.includes(row.hero)){const copy=book.edit(row);copy.game=ravenTo(copy.game,'Otros tumbaron al dragón salvaje. Tu gente vuelve a casa.');eventHome(copy,move.id,now);}
  if(!egg){Object.assign(h,{stage:'fin',ended:now});setHunt(rows,book,h);huntTell(rows,book,h.in,'¡Cayó el dragón salvaje cerca de '+place+'! En su nido no había ningún huevo.');for(const {row,move} of crew)eventHome(book.edit(row),move.id,now);return;}
  const seats=Object.fromEntries(houses.map(x=>[x,(crew.find(({row,move})=>heroHouseOf(row.hero)===x && move.person)||crew.find(({row})=>heroHouseOf(row.hero)===x)).row.hero]));
  if(houses.length===1){setHunt(rows,book,h);return grantEgg(rows,book,h,h.in.includes(h.by)?h.by:seats[houses[0]],now);}
  Object.assign(h,{stage:'huevo',egg:{until:now+eventRules.share*36e5,says:{},seats,rivals:null,fight:null}});setHunt(rows,book,h);
  huntTell(rows,book,h.in,'¡Cayó el dragón salvaje y hay un huevo! Tienen '+eventRules.share+' horas para acordar quién se lo queda. Toca el evento en el mapa.');
}
function grantEgg(rows,book,h,hero,now){
  const row=rows.find(p=>p.hero===hero), live=()=>rows.map(r=>book.row(r.id));
  Object.assign(h,{stage:'fin',ended:now,owner:hero});if(h.egg)h.egg={...h.egg,fight:null};
  h.lines=[...h.lines,findHero(hero).name+', de la Casa '+heroHouseOf(hero)+', se queda con el huevo.'];
  if(row){const copy=book.edit(row);copy.game.eggs=[...(copy.game.eggs||[]),{id:crypto.randomUUID(),at:now,born:now+eventRules.hatch*dayMs}];copy.game=ravenTo(copy.game,'Tienes un huevo de dragón. Nacerá en '+eventRules.hatch+' días.');}
  setHunt(rows,book,h);huntTell(rows,book,h.in,findHero(hero).name+' se queda con el huevo de dragón.',hero);
  for(const {row:p,move} of atDragon(live(),h.event))eventHome(book.edit(p),move.id,now);
}
// Choque rápido entre dos ejércitos: la página tira una ronda tras otra hasta que uno cede.
function clashArmies(rows,book,a,b,{edge=0}={},roll=sackRandom){
  const side=x=>{const row=book.row(rows.find(p=>p.hero===x.hero).id), move=row.game.moves.find(m=>m.id===x.move);return {row,move,men:move?sackMen(move):0,bows:move?.units?.arqueros||0,house:heroHouseOf(x.hero),power:move?(landForce(row,eventArmy(move))*(move.person?warRules.person:1)+(move.person?10:0))*(x.scale??1):0,wings:(move?.beasts||[]).some(id=>isFlyer(row,id))};};
  const lines=[], first=[side(a).power,side(b).power];let push=0;
  for(let n=1;n<=8;n++){
    const A=side(a), B=side(b);
    if(A.power<=Math.max(2,first[0]*.15) || B.power<=Math.max(2,first[1]*.15)){push=A.power/Math.max(1,first[0])>=B.power/Math.max(1,first[1])?3:-3;break;}
    const own=houseEdges([A],{flyers:B.wings}).length, his=houseEdges([B],{flyers:A.wings}).length, total=between(warForce(A.power,B.power)+own-his+edge,-warRules.cap,warRules.cap), nat=Math.floor(roll()*21), zone=sackZone(nat,total), [mine,theirs]=sackLosses[sackEven(nat,total)];
    const hurt=(x,rate)=>{const p=side(x);return p.men?menGone(wound(book.edit(rows.find(r=>r.hero===x.hero)),x.move,Math.min(1,rate))):0;};
    const la=hurt(a,Math.min(warRules.cut*mine/100*(['exito','critico'].includes(zone)?winnerLoss(A.house):1),warRules.kill*B.power/Math.max(1,A.power))), lb=hurt(b,Math.min(warRules.cut*theirs/100*(['humillacion','fallo'].includes(zone)?winnerLoss(B.house):1),warRules.kill*A.power/Math.max(1,B.power)));
    push+={critico:2,exito:1,fallo:-1,humillacion:-2}[zone];
    lines.push('Ronda '+n+': '+{critico:'la gente de la Casa '+A.house+' rompe la línea',exito:'la Casa '+A.house+' gana terreno',fallo:'la Casa '+B.house+' aguanta y empuja',humillacion:'la Casa '+B.house+' destroza a los otros'}[zone]+'. Caen '+number.format(la)+' de la Casa '+A.house+' y '+number.format(lb)+' de la Casa '+B.house+'.');
    if(Math.abs(push)>=3)break;
  }
  if(!push)push=roll()<.5?1:-1;
  return {winner:push>0?0:1,lines};
}
const eggMove=(rows,h,hero)=>atDragon(rows,h.event).find(({row})=>row.hero===hero)?.move||null;
const canCall=(rows,h,hero)=>{const move=eggMove(rows,h,hero);return !!move && sackMen(move)>=20;};
// Qué dijo cada casa sobre el huevo. Ceder es ponerse de acuerdo; quien no contesta, cede.
function settleEgg(rows,book,h,now,roll){
  const g=h.egg, houses=Object.keys(g.seats);
  if(g.rivals || (houses.some(x=>!g.says[x]) && now<g.until))return setHunt(rows,book,h);
  const want=houses.filter(x=>g.says[x]?.want);
  if(want.length<2)return grantEgg(rows,book,h,g.seats[want[0]]||(h.in.includes(h.by)?h.by:g.seats[houses[0]]),now);
  const order=[...want];for(let i=order.length-1;i>0;i--){const j=Math.floor(roll()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
  g.rivals=order;h.lines=[...h.lines,'No se ponen de acuerdo: lo quieren '+new Intl.ListFormat('es').format(want.map(x=>'la Casa '+x))+'.'];
  nextEgg(rows,book,h,now,roll);
}
function nextEgg(rows,book,h,now,roll){
  const g=h.egg, live=rows.map(r=>book.row(r.id));
  while(g.rivals.length>1){
    const [x,y]=g.rivals, a=g.seats[x], b=g.seats[y], duel=g.says[x].how==='duelo' && g.says[y].how==='duelo' && grownUp(a) && grownUp(b);
    if(duel){
      g.fight={id:crypto.randomUUID(),a,b,state:'pelea',until:now+eventRules.share*36e5};setHunt(rows,book,h);
      huntTell(rows,book,[a,b],'El huevo de dragón se decide en un duelo: '+findHero(a).name+' contra '+findHero(b).name+'. Entra antes de '+eventRules.share+' horas desde el evento en el mapa. Si no, la IA pelea por ti.');return;
    }
    const ma=eggMove(live,h,a), mb=eggMove(live,h,b), out=clashArmies(rows,book,{hero:a,move:ma?.id},{hero:b,move:mb?.id},{},roll);
    h.lines=[...h.lines,'Los ejércitos de la Casa '+x+' y la Casa '+y+' pelean por el huevo.',...out.lines];eggLoser(rows,book,h,out.winner?x:y,now);
  }
  grantEgg(rows,book,h,g.seats[g.rivals[0]],now);
}
function eggLoser(rows,book,h,house,now){
  const g=h.egg, hero=g.seats[house];g.rivals=g.rivals.filter(x=>x!==house);g.fight=null;
  h.lines=[...h.lines,'La Casa '+house+' pierde y se retira.'];
  for(const {row,move} of atDragon(rows.map(r=>book.row(r.id)),h.event))if(heroHouseOf(row.hero)===house){const copy=book.edit(row);copy.game=ravenTo(copy.game,'Perdieron la pelea por el huevo de dragón. Tu gente vuelve a casa.');eventHome(copy,move.id,now);}
}
// El duelo por el huevo terminó, o alguien llamó a sus soldados. «side» es quien gana el duelo o quien rodeó al otro.
function eggDuelEnd(rows,{hunt,fight,how,side},now=Date.now(),roll=sackRandom){
  const found=huntsOf(rows).find(({h})=>h.id===hunt), book=ledgerBook(rows);
  if(!found || found.h.egg?.fight?.id!==fight)return {changes:[],text:''};
  const h=structuredClone(found.h), g=h.egg, heroes=[g.fight.a,g.fight.b], names=heroes.map(x=>findHero(x).name), houses=heroes.map(heroHouseOf), live=rows.map(r=>book.row(r.id)), army=i=>({hero:heroes[i],move:eggMove(live,h,heroes[i])?.id});
  let winner=side, text='';
  if(how==='duelo' && side!==0 && side!==1){winner=roll()<.5?0:1;text='Los dos acaban agotados. El huevo se decide a suertes: gana '+names[winner]+'.';}
  else if(how==='duelo')text=names[winner]+(g.rivals.length>2?' gana el duelo.':' gana el duelo y se queda con el huevo.');
  else if(how==='rendido')text=names[side]+' llamó a sus soldados a traición y rodearon a '+names[1-side]+', que dejó el huevo y se fue.';
  else if(how==='juntos'){const out=clashArmies(rows,book,army(0),army(1),{},roll);winner=out.winner;text='Los dos llamaron a sus soldados y llegaron a la vez. El duelo se volvió una batalla y la ganó la Casa '+houses[winner]+'.';h.lines=[...h.lines,...out.lines];}
  else{
    // Rodeado: su gente llega tarde y pelea con desventaja. Si pierde, queda de rehén.
    const a=army(side), b=army(1-side), out=clashArmies(rows,book,a,{...b,scale:.5},{edge:eventRules.ambushed},roll);winner=out.winner?1-side:side;h.lines=[...h.lines,...out.lines];
    if(out.winner)text=names[side]+' llamó a sus soldados a traición, pero '+names[1-side]+' rompió el cerco y se quedó con el huevo.';
    else{
      const loser=rows.find(p=>p.hero===heroes[1-side]), copy=book.edit(loser), mine=copy.game.moves.find(m=>m.id===b.move);
      if(mine){if(loadedMove(mine)){setMove(copy,mine.id,{person:false});eventHome(copy,mine.id,now);}else dropMove(copy,mine);}
      text=names[side]+' llamó a sus soldados a traición. '+takeHero(rows,book,{id:h.id,code:null,supervisor:null,battles:{}},heroes[1-side],heroes[side],'batalla',h.spot,now);
    }
  }
  h.lines=[...h.lines,text];if(['rendido','rodeado','juntos'].includes(how))h.betrayed=heroes[side]||true;
  eggLoser(rows,book,h,houses[1-winner],now);
  if(g.rivals.length>1)nextEgg(rows,book,h,now,roll);else grantEgg(rows,book,h,g.seats[g.rivals[0]],now);
  return {changes:book.out(),text};
}
// El dragón ataca a todo el que pase por su zona. Escapan, pero con bajas; quien quiera puede quedarse a pelear.
function dragonTick(rows,book,now,roll){
  for(const e of eventLive('dragon',now))for(const mover of moversOf(rows.map(r=>book.row(r.id))))for(const leg of mover.legs){
    const a=legPoint(leg.from,mover.heroes[0]), b=legPoint(leg.to,mover.heroes[0]), key=e.id+':'+mover.key;
    if(now<leg.start || !a || !b || (a.x===b.x && a.y===b.y) || mover.raid?.turned)continue;
    const hit=passOf(a,b,mover.mode,{id:e.id,x:e.x,y:e.y},false,leg.via||[]), at=leg.start+(hit.share-leg.at)/Math.max(.001,1-leg.at)*(leg.end-leg.start);
    if(hit.far>eventRules.zone || hit.share<leg.at || at>now || at>leg.end || at<e.at || at<now-eventRules.fresh*36e5)continue;
    const owner=rows.find(p=>p.hero===mover.heroes[0]);
    if(!owner || (book.row(owner.id).game.burnt||[]).some(x=>x.key===key))continue;
    const mark=(copy,more={})=>{copy.game.burnt=[...(copy.game.burnt||[]).filter(x=>now-x.at<4*dayMs),{key,event:e.id,at:Math.round(at),...more}].slice(-20);}, rate=eventRules.burn[0]+roll()*(eventRules.burn[1]-eventRules.burn[0]), place=spotName(e.spot), end=' Si quieres enfrentarlo, toca el dragón en el mapa.';
    if(mover.raid){
      const crew=rows.filter(p=>p.hero && book.row(p.id).game.raid?.id===mover.raid.id), raid=crew.length && book.row(crew[0].id).game.raid, kits={...raid?.kits}, hurt=new Map();
      if(!raid)continue;
      for(const p of crew)if(kits[p.hero] && mover.heroes.includes(p.hero)){const part=woundKit(book.edit(p),kits[p.hero],rate);kits[p.hero]=part.kit;hurt.set(p.id,part);}
      for(const p of crew){const copy=book.edit(p);copy.game.raid={...copy.game.raid,kits};if(p.id===owner.id)mark(copy);if(hurt.has(p.id))copy.game=ravenTo(copy.game,'El dragón salvaje atacó a tu grupo cerca de '+place+'. Escaparon. Bajas: '+lostText(hurt.get(p.id))+'.');}
      if(!crew.some(p=>p.id===owner.id))mark(book.edit(owner));
    }else if(mover.kind==='viaje'){
      const copy=book.edit(owner);mark(copy);copy.game.travel={...copy.game.travel,arrive:copy.game.travel.arrive+18e5};copy.game=ravenTo(copy.game,'El dragón salvaje te persiguió cerca de '+place+'. Lograste esconderte, pero llegarás media hora más tarde.');
    }else{
      const copy=book.edit(owner), id=mover.key.replace(/:b$/,''), move=copy.game.moves.find(m=>m.id===id);
      if(!move){mark(copy);continue;}
      const lost=wound(copy,id,rate);mark(copy,{move:id});
      copy.game=ravenTo(copy.game,'El dragón salvaje atacó a tu gente cerca de '+place+'. Escaparon y siguen su camino. Bajas: '+lostText(lost)+'.'+end);
    }
  }
}
function eventTick(rows,book,now,roll=sackRandom){
  for(const row of rows){
    const game=book.row(row.id).game;if(!row.hero || !findHero(row.hero))continue;
    const born=(game.eggs||[]).filter(x=>x.born<=now);
    if(born.length){
      const copy=book.edit(row);copy.game.eggs=copy.game.eggs.filter(x=>x.born>now);
      copy.game.gifts=[...(copy.game.gifts||[]),...born.map(()=>({id:crypto.randomUUID(),at:now,species:'Dragón valyrio',level:1,xp:0,stats:{}}))];
      copy.game=ravenTo(copy.game,'¡Nació tu dragón! Ábrelo en Equipo y bestias y ponle nombre.');
    }
    for(const move of eventMoves({game}))if(move.status==='back' && now>=move.home)dropMove(book.edit(row),move);
  }
  const due=rows.flatMap(p=>p.hero?eventMoves(book.row(p.id)).filter(m=>m.status==='going' && now>=m.arrive).map(move=>({p,move})):[]).sort((x,y)=>x.move.arrive-y.move.arrive);
  for(const {p,move} of due){refreshSky(rows.map(r=>book.row(r.id)),now);eventArrive(rows,book,p,move,now,roll);}
  if(due.length)refreshSky(rows.map(r=>book.row(r.id)),now);
  dragonTick(rows,book,now,roll);
  for(const {h} of huntsOf(rows.map(r=>book.row(r.id)))){
    if(h.stage==='junta' && now>=h.until)strikeDragon(rows,book,h,now,roll);
    else if(h.stage==='huevo' && !h.egg.rivals && now>=h.egg.until)settleEgg(rows,book,structuredClone(h),now,roll);
  }
  const live=new Set(eventsAt(now).map(e=>e.id)), held=new Set(huntsOf(rows.map(r=>book.row(r.id))).filter(({h})=>h.stage==='huevo').flatMap(({h})=>h.in.map(x=>h.event+x)));
  for(const row of rows)for(const move of eventMoves(book.row(row.id)))if(move.status==='there' && !live.has(move.event) && !held.has(move.event+row.hero)){const copy=book.edit(row);copy.game=ravenTo(copy.game,(skyEvents[move.what]?.name||'El evento')+' terminó. Tu gente vuelve a casa.');eventHome(copy,move.id,now);}
}
const eventActions=['eventGo','eventBack','eventTurn','huntCall','huntJoin','huntStrike','eggSay'];
function eventChanges(rows,input,book,now){
  const {edit,out}=book, actor=rows.find(p=>p.id===input.player), hero=actor.hero, own=heroHouseOf(hero), me=edit(actor), {action}=input, name=findHero(hero).name, e=eventOf(input.event,now), seat=castleOfHouse(own);
  if(action==='eventGo'){
    const kind=skyEvents[e?.kind], person=input.person===true, how=input.how;
    ensurePlayer(e && kind.go,'Ese evento ya terminó.');
    ensurePlayer(!settings.page?.paused,'El staff ha pausado las salidas.');
    ensurePlayer((actor.game.moves||[]).filter(m=>m.kind!=='guard').length<marchRules.moves,'Tienes demasiadas marchas a la vez. Espera a que vuelva alguna.');
    ensurePlayer(!person || !actor.game.captive,'Tu héroe es rehén. No puede salir.');
    ensurePlayer(!person || (!actor.game.raid && !actor.game.travel),'Tu héroe ya está ocupado.');
    ensurePlayer(!eventMoves(actor,e.id).some(m=>m.status!=='back'),'Ya tienes gente en ese evento.');
    const units=kitUnits(input.kit), beasts=readBeasts(actor,{beasts:input.kit?.beasts},person), recruits=kitRecruits(me,input.kit), load={units,beasts,recruits}, full=loadedMove(load), here=castleOf(actor), from=person && !full?here:seat, mode=['barco','volar'].includes(input.mode)?input.mode:'caballo';
    ensurePlayer(person || full,'Elige quién va.');
    ensurePlayer(!person || !full || here.id===seat.id,'Tu héroe está en '+here.name+'. Manda la tropa con un capitán, o ve tú solo.');
    if(e.kind==='revolt'){
      ensurePlayer(e.house===own,'Esa rebelión la resuelve la Casa '+e.house+'.');
      ensurePlayer(['dialogo','fuerza'].includes(how),'Elige si hablas o usas la fuerza.');
      ensurePlayer(how!=='dialogo' || (person && !full),'Para dialogar va tu héroe solo.');
      ensurePlayer(how!=='dialogo' || now-(actor.game.calmed?.[own]||0)>20*36e5,'Hoy ya lo intentaste. Vuelve mañana.');
      ensurePlayer(how!=='fuerza' || sackMen(load)>0,'Para usar la fuerza necesitas tropas.');
    }
    if(e.kind==='pirates'){ensurePlayer(armyUnits.ships.some(u=>units[u.id]>0),'Contra los piratas necesitas barcos.');ensurePlayer(mode!=='volar','Ve con tus barcos.');}
    ensurePlayer(mode!=='barco' || armyUnits.ships.some(u=>units[u.id]>0),'Para ir por mar, manda al menos un barco.');
    if(mode==='volar')ensurePlayer(person && !full && flyersOf(hero,actor.game).length,'Solo tu héroe puede ir volando, con un dragón o un grifo de tier 2 o más.');
    if(e.kind!=='pirates' && from.id!==e.spot)openWay({from:from.id,to:e.spot,mode});
    const sea=e.kind==='pirates' || mode==='barco', way=Math.max(.5,warHours(from.id,e.spot,{mode:sea?'barco':'caballo'},now)*(mode==='volar'?.5:1)), id=crypto.randomUUID();
    const move={id,kind:'event',event:e.id,what:e.kind,spot:e.spot,...(e.kind==='revolt'?{how}:{}),status:'going',person,...load,gold:0,gift:false,house:own,realm:e.realm,from:from.id,castle:e.spot,start:now,arrive:now+way*36e5,way,...(sea?{sea:true}:{}),...(mode==='volar'?{fly:true}:{})};
    me.game.moves=[...me.game.moves,move];
    if(person)me.game.raid=marker(move,'Va a: '+kind.name.toLowerCase(),hero);
    return out();
  }
  if(action==='eventBack'){
    const move=eventMoves(me).find(m=>m.id===input.move && m.status!=='back'), hunt=move && huntsOf(rows).find(({h})=>h.event===move.event && h.in.includes(hero) && h.stage!=='fin');
    ensurePlayer(move,'Esa gente ya vuelve.');
    ensurePlayer(hunt?.h.stage!=='huevo','Primero decidan de quién es el huevo.');
    if(hunt){const h={...hunt.h,in:hunt.h.in.filter(x=>x!==hero)};if(!h.in.length || h.by===hero)Object.assign(h,{stage:'fin',ended:now,result:'nadie'});setHunt(rows,book,h);if(h.stage==='fin')huntTell(rows,book,hunt.h.in,name+' se fue y el ataque al dragón se deshizo.',hero);}
    eventHome(me,move.id,now);
    return out();
  }
  // Quien fue atacado en el camino puede quedarse a pelear.
  if(action==='eventTurn'){
    const burn=(actor.game.burnt||[]).find(x=>x.event===e?.id && x.move===input.move), move=me.game.moves.find(m=>m.id===input.move && ['front','guard','aid'].includes(m.kind) && m.status==='going');
    ensurePlayer(e?.kind==='dragon' && burn && now-burn.at<eventRules.turn*36e5,'Ya están lejos del dragón.');
    ensurePlayer(move && !move.gift && !move.gold,'Esa gente no puede pararse.');
    ensurePlayer(!eventMoves(actor,e.id).some(m=>m.status!=='back'),'Ya tienes gente en ese evento.');
    const way=warHours(seat.id,e.spot,{},now);
    me.game.moves=me.game.moves.map(m=>m.id===move.id?{id:m.id,kind:'event',event:e.id,what:'dragon',spot:e.spot,status:'there',person:!!m.person,units:m.units||{},beasts:m.beasts||[],recruits:m.recruits||[],gold:0,gift:false,house:own,realm:e.realm,from:seat.id,castle:e.spot,start:now,arrive:now,way}:m);
    if(move.person)me.game.raid=marker({id:move.id,start:now},'Va a: dragón salvaje',hero);
    return out();
  }
  if(action==='huntCall'){
    const live=rows, mine=atDragon(live,e?.id).find(({row})=>row.hero===hero), last=huntsOf(live).filter(({h})=>h.event===e?.id && h.again>now).map(({h})=>h.again);
    ensurePlayer(e?.kind==='dragon' && mine,'Primero manda a tu gente hasta el dragón.');
    ensurePlayer(!huntOn(live,e.id),'Ya se prepara un ataque. Únete a ese.');
    ensurePlayer(!last.length,'Tu gente se recupera. Podrán atacar otra vez en '+restText(Math.max(0,...last)-now)+'.');
    ensurePlayer(!['junta','huevo'].includes(actor.game.hunt?.stage),'Ya diriges otro ataque.');
    me.game.hunt={id:crypto.randomUUID(),event:e.id,spot:e.spot,realm:e.realm,by:hero,at:now,until:Math.min(e.until,now+eventRules.join*36e5),in:[hero],stage:'junta',lines:[]};
    huntTell(live,book,atDragon(live,e.id).map(({row})=>row.hero),name+' prepara el ataque al dragón salvaje. Únete desde el evento en el mapa.',hero);
    return out();
  }
  const found=huntsOf(rows).find(({h})=>h.id===input.hunt);
  ensurePlayer(found && found.h.stage!=='fin','Eso ya terminó.');
  const h=structuredClone(found.h);
  if(action==='huntJoin'){
    ensurePlayer(h.stage==='junta' && !h.in.includes(hero),'Ya no te puedes unir.');
    ensurePlayer(atDragon(rows,h.event).some(({row})=>row.hero===hero),'Primero manda a tu gente hasta el dragón.');
    h.in=[...h.in,hero];setHunt(rows,book,h);huntTell(rows,book,[h.by],name+' se une al ataque contra el dragón.',hero);
    return out();
  }
  if(action==='huntStrike'){
    ensurePlayer(h.stage==='junta' && h.by===hero,'El ataque lo ordena '+findHero(h.by).name+'.');
    strikeDragon(rows,book,h,now,sackRandom);
    return out();
  }
  // De quién es el huevo.
  ensurePlayer(h.stage==='huevo' && !h.egg.rivals && h.egg.seats[own]===hero,'Por tu casa decide '+(findHero(h.egg?.seats?.[own])?.name||'otro héroe')+'.');
  ensurePlayer(typeof input.want==='boolean','Elige si lo quieres o lo cedes.');
  ensurePlayer(!input.want || ['duelo','ejercito'].includes(input.how),'Elige cómo lo pelearías.');
  ensurePlayer(!input.want || input.how!=='ejercito' || canCall(rows,h,hero),'Para pelear con tu ejército necesitas tropas allí.');
  ensurePlayer(!input.want || input.how!=='duelo' || !actor.game.captive,'Tu héroe es rehén.');
  h.egg.says={...h.egg.says,[own]:{want:input.want,...(input.want?{how:input.how}:{})}};
  settleEgg(rows,book,h,now,sackRandom);
  return out();
}
// Lo que se ve de los eventos: quién está allí, los ataques en marcha y mis huevos.
function eventsView(rows,hero,now=Date.now()){
  const live=eventsAt(now), me=rows.find(p=>p.hero===hero), crowd=id=>rows.flatMap(p=>p.hero?eventMoves(p,id).filter(m=>m.status!=='back').map(m=>({hero:p.hero,house:heroHouseOf(p.hero),move:p.hero===hero?m.id:null,status:m.status,men:p.hero===hero?number.format(sackMen(m)):aboutMen(sackMen(m)),load:p.hero===hero?loadList(m,p):'',person:!!m.person,...(p.hero===hero?{arrive:m.arrive}:{})})):[]);
  return {crowds:Object.fromEntries(live.filter(e=>skyEvents[e.kind].go).map(e=>[e.id,crowd(e.id).filter(x=>x.hero===hero || x.status==='there')]).filter(([,list])=>list.length)),
    hunts:huntsOf(rows).filter(({h})=>h.stage!=='fin' || now-h.ended<eventRules.keep*dayMs).map(({h})=>({...h,odds:h.stage==='junta' && h.in.includes(hero)?dragonOdds(rows,h.event,h.in):h.odds||null,mine:h.in.includes(hero),armed:h.stage==='huevo' && !!hero && canCall(rows,h,hero)})),
    need:Math.max(0,...live.filter(e=>e.kind==='dragon').map(e=>Math.max(eventRules.least,eventRules.need-eventRules.wound*dragonWounds(rows,e.id)))),
    burnt:(me?.game.burnt||[]).filter(x=>x.move && now-x.at<eventRules.turn*36e5 && me.game.moves?.some(m=>m.id===x.move && m.status==='going')).map(x=>({event:x.event,move:x.move}))};
}
// ----- Lo que ve cada uno
const aboutMen=n=>n<=0?'nadie':n<20?'unos pocos':'unos '+number.format(Math.round(n/10**Math.max(1,Math.floor(Math.log10(n))-1))*10**Math.max(1,Math.floor(Math.log10(n))-1));
// Resumen público: quién pelea, qué castillos cayeron y dónde hay batalla.
const warsBrief=(rows,hero,now=Date.now())=>conflictsOf(rows).filter(({c})=>c.stage==='abierta' || now-c.ended<2*dayMs).map(({c})=>({id:c.id,house:c.house,foe:c.foe,seat:c.seat,at:c.at,stage:c.stage,winner:c.winner||null,how:c.how||null,ended:c.ended||null,sides:c.sides,held:Object.keys(c.held),fights:[...new Set(Object.values(c.battles).map(b=>b.spot||b.castle))],thirds:[...new Set((c.sides.t||[]).map(heroHouseOf))],zone:warZone(c),
  dare:hero?((c.duels||[]).filter(d=>d.to===hero || (d.from===hero && d.state==='pelea')).map(d=>({castle:d.castle,state:d.state,foe:d.to===hero?d.from:d.to}))[0]||null):null,
  camp:hero && c.camp && c.stage==='abierta' && warSide(c,hero)==='a'?c.camp:null,
  side:hero?warSide(c,hero):null,call:hero && c.stage==='abierta'?c.invited.find(i=>i.hero===hero)?.side||null:null,
  relief:hero && warSide(c,hero)?Object.values(c.battles).flatMap(b=>b.relief.filter(r=>!r.here && r.men>0).map(r=>({from:r.castle,to:b.castle,men:r.men,share:between(b.n/r.due,.08,.92)}))):[]}));
function warView(rows,c,hero,boss=false,now=Date.now()){
  const side=warSide(c,hero), sees=s=>boss || s===side, open=c.stage==='abierta', me=rows.find(p=>p.hero===hero), zone=warZone(c), lead=side==='a'?hero===c.leader:side==='d' && speakerOf(c.foe,rows)===hero;
  const people=s=>(c.sides[s]||[]).map(id=>{const row=rows.find(p=>p.hero===id), move=row && frontMoves(row,c).find(m=>m.person);return {hero:id,house:heroHouseOf(id),where:!row?'':row.game.captive?'rehén de '+findHero(row.game.captive.by)?.name:move?move.status==='there'?castleById(move.castle)?.name||(c.battles[move.castle]?'en una emboscada':sees(s)?'en el campamento':'en marcha'):sees(s)?(move.status==='going'?castleById(move.castle)?'va a '+castleById(move.castle).name:'va al campamento':'vuelve a casa'):'en marcha':row.game.travel?'de viaje':castleOf(row)?.name||''};});
  const battle=b=>{
    const side=fightSide(c,b,hero), sees=s=>boss || s===side;
    const castle=fieldOf(c,b.castle), fronts=frontsOf(rows,c,b), hosts=s=>[...hostsAt(rows,c,b.castle,s).map((h,_,list)=>({id:h.id,name:findHero(h.id).name,...(list.filter(x=>x.id===h.id).length>1?{squad:h.squad}:{}),person:h.person,ready:!!b.orders[h.key],men:sees(s)?number.format(hostMen(h)):aboutMen(hostMen(h)),load:sees(s)?h.moves.map(m=>loadList(m,h.row)).filter(Boolean).join(', '):''})),
      ...(s==='d' && b.npc>0?[{id:'npc',name:'La guarnición de '+castle.name,npc:true,ready:true,men:sees(s)?number.format(b.npc):aboutMen(b.npc)}]:[])];
    const own=side?hostsAt(rows,c,b.castle,side).filter(h=>h.id===hero):[], host=own.length?{...own[0],moves:own.flatMap(h=>h.moves),person:own.some(h=>h.person)}:null, role=side===b.by?'a':'d';
    const offOf=(h,t)=>tacticOff(b,t,h), mineOf=h=>{const o=b.orders[h.key];return {key:h.key,squad:h.squad,person:h.person,men:number.format(hostMen(h)),load:h.moves.map(m=>loadList(m,h.row)).filter(Boolean).join(', '),order:o?{front:o.front,tactic:o.tactic,text:o.text}:null,can:fronts.filter(f=>(f!=='retaguardia' || side===b.by) && hostForce(h,f)>0),off:Object.fromEntries(Object.entries(warTactics[role]).map(([id,t])=>[id,offOf(h,t)]).filter(([,why])=>why && why!=='no'))};};
    return {beasts:open?beastSight(rows,c,b,hero,side,sees,now):null,dares:side && open?dareTargets(rows,c,b,hero):[],duels:(c.duels||[]).filter(d=>d.castle===b.castle).map(({id,from,to,side,until,state,ai})=>({id,from,to,side,until,state,ai})),castle:b.castle,name:castle.name,...(b.trap?{trap:true,sea:castle.sea,house:b.house,traps:b.traps.filter(k=>sees('d') || trapKinds[k].n).map(k=>trapKinds[k].name),known:b.known,...(sees('d')?{auto:Object.keys(b.auto||{}).length>0}:{})}:{}),...(b.field?{field:true,spot:b.spot,houses:{a:teamHouse(c,b.teams.a),d:teamHouse(c,b.teams.d)},rally:b.rally||0}:{}),side,by:b.by,n:b.n,until:b.until,phase:b.phase,stages:warStages(castle).length,edge:b.edge,hosts:{a:hosts('a'),d:hosts('d')},relief:b.relief.filter(r=>r.men>0).map(r=>({castle:r.castle,men:sees('d')?number.format(r.men):aboutMen(r.men),here:!!r.here,rounds:Math.max(1,r.due-b.n)})),
      fronts:fronts.map(f=>({id:f,name:warFronts[f].name,text:warFronts[f].text,progress:b.progress[f]||0,need:warRules.need,mods:[...(!b.phase && ['puerta','muralla'].includes(f)?[{text:'Muros',n:castle.minor?-3:-4}]:[]),...trapMods({...b,n:b.n+1},f,hostsAt(rows,c,b.castle,'a').some(h=>h.moves.some(m=>m.units?.caballeria>0))),...skyMods(castle.realm,warFronts[f].sky,now)],can:!!host && (f!=='retaguardia' || side===b.by) && hostForce(host,f)>0})),
      ...(host?{role,mine:own.map(mineOf),tactics:Object.entries(warTactics[role]).filter(([,t])=>offOf(host,t)!=='no').map(([id,t])=>({id,name:t.name,hint:b.trap?({retirarse:role==='a'?'Dejas a los que cubren la huida y vuelves a casa.':'Sacas a los tuyos de allí.',fuego:'Gasta barriles. Muy fuerte contra quien aguanta.'}[id]||t.hint):t.hint,leave:!!t.leave,off:offOf(host,t),...(t.walls?{fronts:['puerta','muralla']}:t.fronts?{fronts:t.fronts}:{})}))}:{}),
      waiting:warWait(rows,c,b),rounds:b.rounds.slice(-8)};
  };
  const sources=[];
  if(side && open && me){
    const seat=castleOfHouse(heroHouseOf(hero));
    sources.push({id:'sede',from:seat.id,text:'Tropas de tu inventario'});
    if(!me.game.raid && !me.game.travel)sources.push({id:'heroe',from:castleOf(me).id,text:'Solo tu héroe'});
    for(const m of me.game.moves||[])if(m.status==='there' && spotById(m.castle) && !fightsOf(c,me,m).length && (m.kind==='guard' || (m.kind==='front' && m.war===c.id)))sources.push({id:m.id,from:m.castle,text:(m.kind==='front' && m.person?'Tu héroe'+(loadedMove(m)?' con ':''):'')+loadList(m,me),guard:m.kind==='guard'});
  }
  return {id:c.id,house:c.house,foe:c.foe,seat:c.seat,realm:c.realm,at:c.at,stage:c.stage,winner:c.winner||null,how:c.how||null,ended:c.ended||null,side,lead,boss,...(lead || boss?{code:c.code}:{}),supervisor:c.supervisor?.name||null,people:{a:people('a'),d:people('d'),t:c.sides.t?.length?people('t'):[]},strikes:side?strikesFor(rows,c,hero):[],gold:c.gold||0,
    lost:{a:lostText(c.lost.a),d:lostText(c.lost.d),...(c.lost.t?{t:lostText(c.lost.t)}:{}),npc:c.lost.npc},hostages:rows.filter(p=>p.game?.captive?.war===c.id).map(p=>({hero:p.hero,by:p.game.captive.by})),zone:[c.seat,...zone].map(id=>({id,holder:c.held[id]?'a':'d',fight:!!c.battles[id],men:sees('d')?warMen(c,id):null})),
    camp:c.camp && (boss || side==='a')?{id:c.camp}:null,squadMax:warRules.squads,
    squads:me && side?frontMoves(me,c).map(m=>({id:m.id,squad:m.squad||1,status:m.status,castle:m.castle,fight:m.status==='there' && fightsOf(c,me,m).length>0,person:!!m.person,men:sackMen(m),load:loadList(m,me),units:m.units||{},recruits:(m.recruits||[]).map(g=>({species:g.species,count:g.count})),beasts:(m.beasts||[]).map(id=>({id,name:beastNames(me,[id])[0]||'Bestia'})),arrive:m.arrive,home:m.home||null})).sort((a,b)=>(a.status==='back')-(b.status==='back') || a.squad-b.squad):[],
    columns:rows.flatMap(p=>p.hero && warSide(c,p.hero) && sees(warSide(c,p.hero)) && (boss || side!=='t' || heroHouseOf(p.hero)===heroHouseOf(hero))?frontMoves(p,c).map((m,_,list)=>({id:m.id,...(m.status!=='back' && list.filter(x=>x.status!=='back').length>1?{squad:m.squad||1}:{}),hero:p.hero,side:m.side,status:m.status,from:m.from,castle:m.castle,arrive:m.arrive,home:m.home||null,person:!!m.person,load:loadList(m,p),mine:p.hero===hero,busy:m.status==='there' && fightsOf(c,p,m).length>0})):[]),
    battles:Object.values(c.battles).map(battle),past:c.past||[],sources,invited:lead || boss?c.invited.filter(i=>boss || i.side===side).map(i=>i.hero):[],log:c.log.slice(-60),...(boss?{notes:c.notes,extra:c.extra,sent:(c.sent||[]).filter(e=>now<e.until)}:{})};
}
return { climates, canCourt, skyEvents, skyKinds, skyHarm, skyHabits, setSky, climateAt, eventsAt, skyMods, skyTravel, warRules, warFronts, warTactics, warStages, warSides, conflictsOf, openWars, warSide, warFor, warZone, warHours, warView, warJoin, warOrder, warTune, warSkip, warAtName, squadsOf, campFor, postsOf, knowsPost, trapRules, trapKinds, trapFire, trapTitle, trapCover, trapPass, fieldOf, inField, beastRules, beastMoves, beastPowers, beastStates, beastPower, beastFit, beastFighter, newBeastFight, beastBlock, beastAims, needsAim, beastTurn, beastPick, beastAlone, beastHealth, beastSay, beastFacts, beastText, beastEnd, mountRiders, beastSetup, beastDuelKinds, beastDuelPlaces, beastNpcs, beastDuelist, beastNpc, warBeast, warBeastEnd, warPass, passBlock, warAnswer, passKinds, castleAnswers, castleGroups, isWinged, boltsAt, edgeRules, edgeOf, edgeOn, wornPercent, wedded, wedHouses, worthOf, storeOf, townBolts, isTown, castleName, nameCastle, marksCastle, hasPhoto, addHero, dropHero, heroSheet, sheetRules, riteRules, thinGold, recruitTotal, recruitRoom, takeRecruits, recruitKind, recruitKinds, thinRules, thinOf, materialChance, warFree, wardsOf, warDare, warReply, warDuelEnd, warDuelPlace, duelAlone, hostagesOf, loLa, warRound, warOdds, warForce, linkCourt, refreshSky, eventRules, eventOf, eventLive, wayShut, floodOn, pirateOn, plagueAt, revoltAt, ashOn, skyFits, wildOdds, revoltTown, dragonOdds, dragonForce, landForce, flyersOf, atDragon, huntsOf, canCall, eggDuelEnd, clashArmies, eventActions, eventMoves, thirdRules, fightSide, teamHouse, fieldSpot, strikesFor, warStrike, teamsOn, fightsOf, houseEdges, forcePassives, warsBrief, frontMoves, ownGuards, keeperOf, coffersOf, quietGame, roadVia, legRoad, routeRules, routesOf, routeFor, routeStretch, stretched, stopFits, pathMode, headingOf, realmAt, skiesOf, newsHours, newsRules, ofLand, sackRules, sackVerbs, sackZones, sackKinds, sackHarm, sackTopics, sackPrice, sackMen, sackCrowd, sackHours, sackZone, sackForce, sackView, sackDo, sackFix, sackJoin, sackTune, sackSkip, sackLeave, sackHost, sackChoices, sackMods, sackLayout, peaceOf, campModes, toLand, beastTaken, raidBreak, restText, houseMax, housesIn, nativeOdds, questPay, questXp, questGold, goldRange, promisedGold, otherHouses, canQuit, questRules, bossWindow, bossClosed, bossById, bossPlace, raidTarget, villageRules, raiderSites, raiderHome, tournaments, tournamentById, heroOrigin, tournamentRules, tournamentRest, tournamentEnd, tournamentOffer, tournamentOutcome, partyActions, partyView, raidLeader, raidHouse, partyChanges, raidHouses, heroes, maxLevel, breakLevels, attributes, hitDie, levelXp, dayXp, difficulties, defeatShare, levelAt, number, daysText, isAttribute, progressAt, attributesAt, raidXp, modifier, signed, missions, missionById, missionPoint, beastOdds, rareOdds, rareBeasts, zoneOdds, materialOdds, recruits, isKingdom, zoneBeasts, beastChance, shopGroups, shopItems, shopItem, steel, alphaHeart, tiers, emptyBag, openBag, gearNames, victoryLoot, addLoot, houseStock, houseBags, changedBags, forge, marketDayMs, marketDay, marketActions, dailyRoll, personalRoll, drawOffers, marketFor, marketOrder, loseGear, newJourney, findHero, usedMessage, sessionMessage, staleMessage, movePlayer, houseMembers, bosses, realms, supplies, dayMs, armyUnits, flyingBeasts, recruitTiers, recruitRules, recruitTier, isRecruit, beastKinds, kindOf, signatureBeasts, growBeast, beastView, stableOf, gearValue, gearSlot, heroBase, houseWorn, readKit, settleBattle, itemFits, itemKind, kitEffects, emptyKit, missionTraits, raidDays, memberPower, powerNeed, winChance, partyPower, fallChance, lossRates, levelCost, topLevel, tierIndex, missionPower, powerScale, missionNeed, powerRange, victoryLossCap, heroHouseOf, passivesOf, passiveEffects, kingdomPassives, housePassives, houseKingdom, kingdomMissions, resonanceCount, resonanceScale, moraleOf, raidTrip, tripRules, missionRest, hoursText, gearPercent, gearBoost, heroPower, foodXp, kingdomCrafts, growthRate, ambushRoute, ambushTarget, returning, beastAway, lands, landName, landOfHouse, homeRealm, marchHours, marchRules, marchActions, marchChanges, marchTick, withMarches, kingdomView, committedUnits, unitList, tripModes, placeOf, travelHours, travelBlock, bossRules, crewMax, bossBeaten, goldOf, duelOdds, tournamentBreak, dragonSpeed, recruitNames, beastXp, beastShare, fightShare, recruitCounts, isRidden, kitBeasts, beastMarching, loadList, tripFor, roadMates, roadKey, raidHome, baseOf, castles, castleById, castleOfHouse, castleOf, castlesOf, capitalOf, seatFor, spotName, realmOf, isKing, duelRules, duelMoves, duelStates, duelSkills, duelNpcs, duelModes, duelPlaces, newDuel, duelist, duelNpc, duelBlock, duelTurn, npcPick, skillName, adultDuel, duelFacts, duelSentence, duelText, duelSummary, duelEnd, duelHealth, theLand, seaPoints, fleetModes, placeName, canTurn, catchRisk, headCount, crowdText, moversOf, passesBy, passOf, seaForce, knownShip, legPoint, watchTick, terrain, cellOf, roadPath, alongRoad, waypoints, pointById, spotById, governs, lordOver, postRules, spyRules, planRules, postNames, guardHours, spyHours, garrisonOf, garrisonText, cleanPlan, plainPlan, planWarnings, planOf, besieged, wishText, kitUnits, bondRules, vassalsOf, houseLeaders, speakerOf, grownUp, setBonds, alliesOf, areAllies, isVassal, spouseOf, companyOf, aidHours, alliedLand, bondActions, weddingReady, duelPower, relicName, relicRules, gearSlots, sellPrice, horseRoom, recruitWorth, recruitWord, beastWorth, bossShut, neverFalls, seaRecruits, villageRecruits, stableRecruits, starterGear, lateArms, signatureOf, ravenTo, joinRecruits, mixXp, fightStyles, fighterClasses, styleOf, classText, heroTitles, titleOf, setTitles, sheetInfo, leaderOf, shutTrips, tripsClosed, shutText, };
}

const realmData=globalThis.__ExpeditionRules || {revision:0,settings:{}};
const world=createWorld(realmData.settings);
const { climates, canCourt, skyEvents, skyKinds, skyHarm, skyHabits, setSky, climateAt, eventsAt, skyMods, skyTravel, warRules, warFronts, warTactics, warStages, warSides, conflictsOf, openWars, warSide, warFor, warZone, warHours, warView, warJoin, warOrder, warTune, warSkip, warAtName, squadsOf, campFor, postsOf, knowsPost, trapRules, trapKinds, trapFire, trapTitle, trapCover, trapPass, fieldOf, inField, beastRules, beastMoves, beastPowers, beastStates, beastPower, beastFit, beastFighter, newBeastFight, beastBlock, beastAims, needsAim, beastTurn, beastPick, beastAlone, beastHealth, beastSay, beastFacts, beastText, beastEnd, mountRiders, beastSetup, beastDuelKinds, beastDuelPlaces, beastNpcs, beastDuelist, beastNpc, warBeast, warBeastEnd, warPass, passBlock, warAnswer, passKinds, castleAnswers, castleGroups, isWinged, boltsAt, edgeRules, edgeOf, edgeOn, wornPercent, wedded, wedHouses, worthOf, storeOf, townBolts, isTown, castleName, nameCastle, marksCastle, hasPhoto, addHero, dropHero, heroSheet, sheetRules, riteRules, thinGold, recruitTotal, recruitRoom, takeRecruits, recruitKind, recruitKinds, thinRules, thinOf, materialChance, warFree, wardsOf, warDare, warReply, warDuelEnd, warDuelPlace, duelAlone, hostagesOf, loLa, warRound, warOdds, warForce, linkCourt, refreshSky, eventRules, eventOf, eventLive, wayShut, floodOn, pirateOn, plagueAt, revoltAt, ashOn, skyFits, wildOdds, revoltTown, dragonOdds, dragonForce, landForce, flyersOf, atDragon, huntsOf, canCall, eggDuelEnd, clashArmies, eventActions, eventMoves, thirdRules, fightSide, teamHouse, fieldSpot, strikesFor, warStrike, teamsOn, fightsOf, houseEdges, forcePassives, warsBrief, frontMoves, ownGuards, keeperOf, coffersOf, quietGame, roadVia, legRoad, routeRules, routesOf, routeFor, routeStretch, stretched, stopFits, pathMode, headingOf, realmAt, skiesOf, newsHours, newsRules, ofLand, sackRules, sackVerbs, sackZones, sackKinds, sackHarm, sackTopics, sackPrice, sackMen, sackCrowd, sackHours, sackZone, sackForce, sackView, sackDo, sackFix, sackJoin, sackTune, sackSkip, sackLeave, sackHost, sackChoices, sackMods, sackLayout, peaceOf, campModes, toLand, beastTaken, raidBreak, restText, houseMax, housesIn, nativeOdds, questPay, questXp, questGold, goldRange, promisedGold, otherHouses, canQuit, questRules, bossWindow, bossClosed, bossById, bossPlace, raidTarget, villageRules, raiderSites, raiderHome, tournaments, tournamentById, heroOrigin, tournamentRules, tournamentRest, tournamentEnd, tournamentOffer, tournamentOutcome, partyActions, partyView, raidLeader, raidHouse, partyChanges, raidHouses, heroes, maxLevel, breakLevels, attributes, hitDie, levelXp, dayXp, difficulties, defeatShare, levelAt, number, daysText, isAttribute, progressAt, attributesAt, raidXp, modifier, signed, missions, missionById, missionPoint, beastOdds, rareOdds, rareBeasts, zoneOdds, materialOdds, recruits, isKingdom, zoneBeasts, beastChance, shopGroups, shopItems, shopItem, steel, alphaHeart, tiers, emptyBag, openBag, gearNames, victoryLoot, addLoot, houseStock, houseBags, changedBags, forge, marketDayMs, marketDay, marketActions, dailyRoll, personalRoll, drawOffers, marketFor, marketOrder, loseGear, newJourney, findHero, usedMessage, sessionMessage, staleMessage, movePlayer, houseMembers, bosses, realms, supplies, dayMs, armyUnits, flyingBeasts, recruitTiers, recruitRules, recruitTier, isRecruit, beastKinds, kindOf, signatureBeasts, growBeast, beastView, stableOf, gearValue, gearSlot, heroBase, houseWorn, readKit, settleBattle, itemFits, itemKind, kitEffects, emptyKit, missionTraits, raidDays, memberPower, powerNeed, winChance, partyPower, fallChance, lossRates, levelCost, topLevel, tierIndex, missionPower, powerScale, missionNeed, powerRange, victoryLossCap, heroHouseOf, passivesOf, passiveEffects, kingdomPassives, housePassives, houseKingdom, kingdomMissions, resonanceCount, resonanceScale, moraleOf, raidTrip, tripRules, missionRest, hoursText, gearPercent, gearBoost, heroPower, foodXp, kingdomCrafts, growthRate, ambushRoute, ambushTarget, returning, beastAway, lands, landName, landOfHouse, homeRealm, marchHours, marchRules, marchActions, marchChanges, marchTick, withMarches, kingdomView, committedUnits, unitList, tripModes, placeOf, travelHours, travelBlock, bossRules, crewMax, bossBeaten, goldOf, duelOdds, tournamentBreak, dragonSpeed, recruitNames, beastXp, beastShare, fightShare, recruitCounts, isRidden, kitBeasts, beastMarching, loadList, tripFor, roadMates, roadKey, raidHome, baseOf, castles, castleById, castleOfHouse, castleOf, castlesOf, capitalOf, seatFor, spotName, realmOf, isKing, duelRules, duelMoves, duelStates, duelSkills, duelNpcs, duelModes, duelPlaces, newDuel, duelist, duelNpc, duelBlock, duelTurn, npcPick, skillName, adultDuel, duelFacts, duelSentence, duelText, duelSummary, duelEnd, duelHealth, theLand, seaPoints, fleetModes, placeName, canTurn, catchRisk, headCount, crowdText, moversOf, passesBy, passOf, seaForce, knownShip, legPoint, watchTick, terrain, cellOf, roadPath, alongRoad, waypoints, pointById, spotById, governs, lordOver, postRules, spyRules, planRules, postNames, guardHours, spyHours, garrisonOf, garrisonText, cleanPlan, plainPlan, planWarnings, planOf, besieged, wishText, kitUnits, bondRules, vassalsOf, houseLeaders, speakerOf, grownUp, setBonds, alliesOf, areAllies, isVassal, spouseOf, companyOf, aidHours, alliedLand, bondActions, weddingReady, duelPower, relicName, relicRules, gearSlots, sellPrice, horseRoom, recruitWorth, recruitWord, beastWorth, bossShut, neverFalls, seaRecruits, villageRecruits, stableRecruits, starterGear, lateArms, signatureOf, ravenTo, joinRecruits, mixXp, fightStyles, fighterClasses, styleOf, classText, heroTitles, titleOf, setTitles, sheetInfo, leaderOf, shutTrips, tripsClosed, shutText, }=world;

// Los desenlaces quedan en el servidor. El HTML local lleva su propia copia.
const courtHouses={
  "Targaryen": {
    "region": "Valyria",
    "role": "Príncipe",
    "leader": "samael-i-targaryen",
    "noble": null
  },
  "Belaerys": {
    "region": "Valyria",
    "role": "Lord",
    "leader": "arion-belaerys",
    "noble": "vhaella-belaerys"
  },
  "Reyne": {
    "region": "Oeste",
    "role": "Rey",
    "leader": "rylandd-reyne",
    "noble": null
  },
  "Gardener": {
    "region": "Dominio",
    "role": "Rey",
    "leader": "gareth-gardener",
    "noble": "ceryse-gardener"
  },
  "Durrandon": {
    "region": "Tormenta",
    "role": "Rey",
    "leader": "boros-durrandon",
    "noble": "isabella-durrandon"
  },
  "Tully": {
    "region": "Ríos",
    "role": "Rey",
    "leader": "brandon-i-tully",
    "noble": "celia-tully"
  },
  "Arryn": {
    "region": "Valle",
    "role": "Rey",
    "leader": "august-arryn",
    "noble": null
  },
  "Martell": {
    "region": "Dorne",
    "role": "Princesa",
    "leader": "tyene-nymeros-martell",
    "noble": null
  },
  "Lannister": {
    "region": "Oeste",
    "role": "Lord",
    "leader": "nartex-lannister",
    "noble": "arlet-lannister"
  },
  "Hightower": {
    "region": "Dominio",
    "role": "Lord",
    "leader": "lucian-hightower",
    "noble": null
  },
  "Greyjoy": {
    "region": "Islas del Hierro",
    "role": "Lord",
    "leader": "garrell-greyjoy",
    "noble": null
  },
  "Dayne": {
    "region": "Dorne",
    "role": "Lady",
    "leader": "aella-dayne",
    "noble": "nymeria-dayne"
  },
  "Stark": {
    "region": "Norte",
    "role": "Reina",
    "leader": "ovidia-stark",
    "noble": null
  },
  "Bolton": {
    "region": "Norte",
    "role": "Rey",
    "leader": "vaegon-bolton",
    "noble": "darian-bolton"
  },
  "Velaryon": {
    "region": "Valyria",
    "role": "Lord",
    "leader": "maelor-velaryon",
    "noble": null
  },
  "Blackfyre": {
    "region": "Valyria",
    "role": "Lord",
    "leader": "perzyx-blackfyre",
    "noble": null
  },
  "Hoare": {
    "region": "Ríos",
    "role": "Reina",
    "leader": "dragna-hoare",
    "noble": null
  },
  "Serrett": {
    "region": "Oeste",
    "role": "Lord",
    "leader": "jared-serrett",
    "noble": null
  },
  "Royce": {
    "region": "Valle",
    "role": "Lord",
    "leader": "bennar-royce",
    "noble": null
  }
};
const courtStories=[
  {"id":1,"region":null,"who":"Un campesino","request":"Los hombres de tu castellano se llevaron mi cosecha y mis hijos no tienen qué comer.","choices":[{"label":"Pagarle la cosecha de tu bolsa","base":85,"attr":"carisma","risk":"segura, con oro","cost":300,"success":[4,0,"Se va llorando de gratitud y lo cuenta en cada taberna."],"failure":[-1,0,"Acepta el oro, pero teme que el castellano vuelva a robarle."]},{"label":"Castigar al castellano frente al pueblo","base":60,"attr":"fuerza","risk":"mano dura arriesgada","cost":0,"success":[2,4,"El pueblo aplaude al ver al castellano de rodillas."],"failure":[-2,1,"Tus soldados murmuran que traicionas a los tuyos."]},{"label":"Investigar y devolver lo robado a toda la aldea","base":40,"attr":"inteligencia","risk":"arriesgada","cost":0,"success":[8,0,"Encuentras el granero escondido y la aldea entera recupera su cosecha."],"failure":[-3,0,"El castellano escondió bien el grano y la aldea siente que prometiste en vano."]}]},
  {"id":2,"region":null,"who":"Una viuda","request":"Mi esposo murió luchando por tu casa. No tengo cómo alimentar a mis hijos.","choices":[{"label":"Darle una pensión","base":85,"attr":"carisma","risk":"segura, con oro","cost":400,"success":[4,0,"La viuda te bendice frente a todo el mercado."],"failure":[-1,0,"Recibe la pensión, pero dice que ningún oro le devuelve a su esposo."]},{"label":"Ofrecer a su hijo mayor un puesto de escudero","base":60,"attr":"sabiduria","risk":"media","cost":0,"success":[4,0,"El muchacho crece en tu castillo y su madre habla maravillas de ti."],"failure":[-2,0,"El muchacho no soporta la disciplina y vuelve a casa avergonzado."]},{"label":"Honrar a los caídos con un funeral público","base":40,"attr":"carisma","risk":"arriesgada","cost":0,"success":[8,0,"Todo el pueblo llora contigo y te sienten uno de ellos."],"failure":[-3,0,"La ceremonia parece un espectáculo y muchos la ven vacía."]}]},
  {"id":3,"region":null,"who":"Dos familias","request":"Ese lindero es nuestro desde los tiempos de mi abuelo, pero ellos dicen que es suyo.","choices":[{"label":"Dividir la tierra a la mitad","base":80,"attr":"sabiduria","risk":"segura","cost":0,"success":[2,0,"Ninguna queda feliz del todo, pero aceptan tu palabra."],"failure":[-1,0,"Las dos familias sienten que perdieron algo."]},{"label":"Escuchar a los ancianos y juzgar según la costumbre","base":60,"attr":"sabiduria","risk":"media","cost":0,"success":[4,0,"Los ancianos recuerdan el lindero original y tu juicio se respeta."],"failure":[-2,0,"Los ancianos se contradicen y tu juicio parece al azar."]},{"label":"Casar al hijo de una con la hija de la otra","base":40,"attr":"carisma","risk":"arriesgada","cost":0,"success":[8,0,"La boda une a las familias y la aldea entera baila."],"failure":[-3,0,"Los novios no se soportan y ahora las familias pelean más."]}]},
  {"id":4,"region":null,"who":"Un septón","request":"Un incendio destruyó el septo de la aldea. La gente reza bajo la lluvia.","choices":[{"label":"Donar oro para reconstruirlo","base":85,"attr":"carisma","risk":"segura, con oro","cost":300,"success":[4,0,"El septón pronuncia tu nombre en cada oración."],"failure":[-1,0,"El oro no alcanza y la obra queda a medias."]},{"label":"Prestar albañiles del castillo","base":60,"attr":"inteligencia","risk":"media","cost":0,"success":[4,0,"Tus albañiles levantan un septo más firme que el anterior."],"failure":[-2,0,"Los albañiles trabajan sin ganas y el techo gotea."]},{"label":"Organizar una colecta con una gran fiesta","base":40,"attr":"carisma","risk":"arriesgada","cost":0,"success":[8,0,"La fiesta reúne al pueblo y sobra oro para la campana."],"failure":[-3,0,"Llueve, nadie va y el septón se siente burlado."]}]},
  {"id":5,"region":null,"who":"Un guardia con un ladrón","request":"Lo atrapamos robando pan del mercado. Dice que es para sus hijos.","choices":[{"label":"Perdonarlo y darle trabajo en los establos","base":60,"attr":"sabiduria","risk":"media","cost":0,"success":[4,0,"El hombre trabaja como nadie y el pueblo alaba tu clemencia."],"failure":[-2,0,"Vuelve a robar a la semana y los mercaderes se quejan."]},{"label":"Castigarlo con azotes en la plaza","base":80,"attr":"fuerza","risk":"mano dura","cost":0,"success":[-1,3,"Nadie más se atreve a robar en el mercado."],"failure":[-2,1,"La gente ve a un padre azotado por un pan y te mira con rencor."]},{"label":"Hacer un juicio abierto y que el pueblo decida","base":40,"attr":"carisma","risk":"arriesgada","cost":0,"success":[8,0,"El pueblo lo perdona y siente que la justicia es suya."],"failure":[-3,0,"El juicio se vuelve un alboroto y nadie queda conforme."]}]},
  {"id":6,"region":null,"who":"Una curandera","request":"La fiebre se extiende en mi aldea. Ya murieron tres niños.","choices":[{"label":"Enviar a tu maestre","base":80,"attr":"inteligencia","risk":"segura","cost":0,"success":[2,0,"El maestre baja la fiebre y la aldea respira."],"failure":[-1,0,"El maestre llega tarde para muchos, pero la fiebre cede."]},{"label":"Cerrar la aldea hasta que pase la fiebre","base":60,"attr":"sabiduria","risk":"media","cost":0,"success":[4,0,"La fiebre no llega a las demás aldeas y te agradecen tu prudencia."],"failure":[-2,0,"La aldea encerrada siente que la abandonaste."]},{"label":"Visitar a los enfermos en persona","base":40,"attr":"constitucion","risk":"arriesgada","cost":0,"success":[8,0,"Te ven junto a sus camas y nunca lo olvidarán."],"failure":[-3,0,"Caes con fiebre unos días y la aldea se siente culpable."]}]},
  {"id":7,"region":null,"who":"Un mercader","request":"Los bandidos atacan cada caravana en el camino real. Ya nadie quiere traer mercancía.","choices":[{"label":"Pagar guardias para el camino","base":85,"attr":"inteligencia","risk":"segura, con oro","cost":200,"success":[4,0,"Las caravanas vuelven y el mercado se llena."],"failure":[-1,0,"Los guardias cobran, pero los bandidos se mueven a otro camino."]},{"label":"Ofrecer a los bandidos trabajo a cambio de paz","base":60,"attr":"inteligencia","risk":"media","cost":0,"success":[4,0,"Los bandidos se vuelven escoltas y el camino queda tranquilo."],"failure":[-2,0,"Aceptan el trato y vuelven a robar a la semana."]},{"label":"Perseguir a los bandidos tú mismo","base":40,"attr":"destreza","risk":"arriesgada","cost":0,"success":[8,2,"Vuelves con los bandidos encadenados y el camino es seguro."],"failure":[-3,0,"Se te escapan entre los árboles y los mercaderes dudan de ti."]}]},
  {"id":8,"region":null,"who":"Un niño huérfano","request":"Mi señor, quiero ser caballero como usted. Puedo cargar lo que sea.","choices":[{"label":"Darle un puesto de mozo de cuadra","base":80,"attr":"sabiduria","risk":"segura","cost":0,"success":[2,0,"El niño cuida tus caballos con orgullo."],"failure":[-1,0,"El niño esperaba más y se va decepcionado."]},{"label":"Entrenarlo tú mismo una tarde","base":60,"attr":"fuerza","risk":"media","cost":0,"success":[4,0,"El pueblo ve a su señor enseñando a un huérfano y te admira."],"failure":[-2,0,"El niño se lastima y su aldea murmura que fue un capricho."]},{"label":"Nombrarlo escudero frente a la corte","base":40,"attr":"carisma","risk":"arriesgada","cost":0,"success":[8,0,"Los pobres sienten que en tu casa cualquiera puede subir."],"failure":[-3,0,"Los nobles se burlan y el niño no aguanta las miradas."]}]},
  {"id":9,"region":null,"who":"Unos campesinos","request":"El herrero cobra el triple por las herramientas. Dice que no hay hierro.","choices":[{"label":"Fijar un precio justo por decreto","base":80,"attr":"inteligencia","risk":"segura","cost":0,"success":[2,0,"Los precios bajan y los campesinos vuelven a trabajar."],"failure":[-1,0,"El herrero cierra su taller unos días por protesta."]},{"label":"Comprar hierro para el pueblo","base":85,"attr":"carisma","risk":"segura, con oro","cost":300,"success":[4,0,"Las herramientas vuelven a precio justo gracias a ti."],"failure":[-1,0,"El hierro llega tarde, justo después de la siembra."]},{"label":"Reabrir una mina abandonada","base":35,"attr":"inteligencia","risk":"arriesgada","cost":0,"success":[8,0,"La mina da hierro de sobra y trabajo para muchos."],"failure":[-3,0,"La mina está inundada y el esfuerzo se pierde."]}]},
  {"id":10,"region":null,"who":"Una joven","request":"Mi padre quiere casarme con un viejo al que no conozco. Ayúdeme, se lo ruego.","choices":[{"label":"Respetar la decisión del padre","base":80,"attr":"sabiduria","risk":"segura","cost":0,"success":[2,0,"Las familias aprecian que respetes la tradición."],"failure":[-1,0,"La joven llora en el portón y algunos te creen frío."]},{"label":"Hablar con el padre en privado","base":60,"attr":"carisma","risk":"media","cost":0,"success":[4,0,"El padre cede y la joven elige a su prometido."],"failure":[-2,0,"El padre se ofende y la joven queda igual que antes."]},{"label":"Anular el compromiso frente a ambas familias","base":40,"attr":"carisma","risk":"arriesgada","cost":0,"success":[8,0,"Los jóvenes del pueblo te ven como un señor justo."],"failure":[-3,0,"Las dos familias se sienten humilladas por ti."]}]},
  {"id":11,"region":null,"who":"Un veterano mutilado","request":"Perdí el brazo en tu guerra. Ahora pido limosna en tu puerta.","choices":[{"label":"Darle una pequeña granja","base":85,"attr":"carisma","risk":"segura, con oro","cost":250,"success":[4,0,"El veterano cultiva su granja y cuenta tus favores."],"failure":[-1,0,"La granja es demasiado para un hombre con un solo brazo."]},{"label":"Hacerlo instructor de reclutas","base":60,"attr":"sabiduria","risk":"media","cost":0,"success":[4,0,"Los reclutas lo respetan y él recupera su orgullo."],"failure":[-2,0,"Los reclutas se burlan de él y deja el puesto."]},{"label":"Contar su historia en la plaza y nombrarlo héroe","base":40,"attr":"carisma","risk":"arriesgada","cost":0,"success":[8,0,"El pueblo lo aclama y ve que tu casa honra a los suyos."],"failure":[-3,0,"El veterano se siente exhibido y se marcha furioso."]}]},
  {"id":12,"region":null,"who":"Una sirvienta","request":"Escuché a un caballero de tu corte hablar de traición. No sé a quién más decírselo.","choices":[{"label":"Arrestar al caballero sin más pruebas","base":75,"attr":"fuerza","risk":"mano dura","cost":0,"success":[-1,3,"Toda la corte entiende que nadie conspira contra ti."],"failure":[-2,1,"Era inocente y la corte habla de tu desconfianza."]},{"label":"Vigilarlo en secreto","base":60,"attr":"inteligencia","risk":"media","cost":0,"success":[4,0,"Lo atrapas con las cartas en la mano y la sirvienta es premiada."],"failure":[-2,0,"No descubres nada y la sirvienta queda en peligro."]},{"label":"Enfrentarlo frente a toda la corte","base":40,"attr":"carisma","risk":"arriesgada","cost":0,"success":[8,2,"Confiesa frente a todos y tu autoridad crece."],"failure":[-3,0,"Lo niega con elegancia y quedas como un paranoico."]}]},
  {"id":13,"region":null,"who":"Un aldeano empapado","request":"La lluvia se llevó el puente. Las aldeas del otro lado no tienen comida.","choices":[{"label":"Enviar carros con comida por otro camino","base":85,"attr":"inteligencia","risk":"segura, con oro","cost":300,"success":[4,0,"La comida llega a tiempo y nadie pasa hambre."],"failure":[-1,0,"Los carros llegan tarde, pero llegan."]},{"label":"Que tus soldados levanten un puente nuevo","base":60,"attr":"fuerza","risk":"media","cost":0,"success":[4,0,"El puente nuevo aguanta mejor que el viejo."],"failure":[-2,0,"El puente se cae otra vez con la siguiente lluvia."]},{"label":"Trabajar en el puente con tus propias manos","base":40,"attr":"constitucion","risk":"arriesgada","cost":0,"success":[8,0,"Te ven con barro hasta las rodillas y te adoran."],"failure":[-3,0,"Te resbalas al río y el pueblo se ríe de ti."]}]},
  {"id":14,"region":null,"who":"Tu mayordomo","request":"Un bardo canta en las tabernas una canción burlándose de ti.","choices":[{"label":"Ignorarlo","base":80,"attr":"sabiduria","risk":"segura","cost":0,"success":[2,0,"La canción pasa de moda en una semana."],"failure":[-1,0,"La canción sigue sonando en cada taberna."]},{"label":"Prohibir la canción","base":80,"attr":"fuerza","risk":"mano dura","cost":0,"success":[-1,3,"Nadie se atreve a cantarla en voz alta."],"failure":[-2,1,"Ahora la cantan en secreto y con más ganas."]},{"label":"Retarlo a componer frente al pueblo","base":40,"attr":"carisma","risk":"arriesgada","cost":0,"success":[8,0,"Tu canción es mejor y el pueblo canta contigo."],"failure":[-3,0,"El bardo te gana y la burla crece."]}]},
  {"id":15,"region":null,"who":"Una madre angustiada","request":"Mis dos hijos entraron al bosque ayer y no han vuelto.","choices":[{"label":"Enviar a tus cazadores","base":80,"attr":"destreza","risk":"segura","cost":0,"success":[2,0,"Los cazadores traen a los niños asustados pero sanos."],"failure":[-1,0,"Los encuentran al día siguiente, con frío y hambre."]},{"label":"Organizar una batida con el pueblo","base":60,"attr":"sabiduria","risk":"media","cost":0,"success":[4,0,"Todo el pueblo busca unido y los niños aparecen pronto."],"failure":[-2,0,"La batida se desordena y tarda dos días."]},{"label":"Encabezar la búsqueda tú mismo de noche","base":40,"attr":"destreza","risk":"arriesgada","cost":0,"success":[8,0,"Tú mismo cargas a los niños de vuelta a casa."],"failure":[-3,0,"Te pierdes en el bosque y otros encuentran a los niños."]}]},
  {"id":16,"region":null,"who":"Un molinero","request":"Mi vecino envenenó mis vacas. ¡Exijo justicia!","choices":[{"label":"Pagarle las vacas muertas","base":85,"attr":"sabiduria","risk":"segura, con oro","cost":200,"success":[4,0,"El molinero se calma y la disputa termina."],"failure":[-1,0,"Acepta el oro, pero sigue odiando a su vecino."]},{"label":"Investigar qué pasó","base":60,"attr":"inteligencia","risk":"media","cost":0,"success":[4,0,"Descubres una hierba venenosa en el pasto y salvas al vecino."],"failure":[-2,0,"No encuentras nada y ambos te culpan."]},{"label":"Ordenar un juicio por combate","base":40,"attr":"fuerza","risk":"arriesgada","cost":0,"success":[8,2,"El combate es limpio y nadie discute el resultado."],"failure":[-3,0,"El combate termina mal y la aldea queda dividida."]}]},
  {"id":17,"region":null,"who":"Los ancianos de la aldea","request":"Viene la fiesta de la cosecha. El pueblo espera que su señor la pague.","choices":[{"label":"Pagar una fiesta sencilla","base":85,"attr":"carisma","risk":"segura, con oro","cost":200,"success":[4,0,"Hay pan, cerveza y música para todos."],"failure":[-1,0,"La fiesta es pobre y algunos esperaban más."]},{"label":"Que cada aldea aporte algo","base":60,"attr":"inteligencia","risk":"media","cost":0,"success":[4,0,"Cada aldea trae lo suyo y la fiesta sale enorme."],"failure":[-2,0,"Algunas aldeas no traen nada y hay peleas."]},{"label":"Organizar un torneo con premios","base":50,"attr":"carisma","risk":"arriesgada","cost":500,"success":[8,0,"El torneo se recuerda durante años."],"failure":[-3,0,"Llueve y el torneo se cancela a la mitad."]}]},
  {"id":18,"region":null,"who":"Un prisionero de guerra","request":"Fui soldado de tus enemigos. Solo obedecí órdenes. Pido clemencia.","choices":[{"label":"Mantenerlo preso","base":80,"attr":"fuerza","risk":"mano dura","cost":0,"success":[-1,3,"Tus enemigos saben que no eres blando."],"failure":[-2,1,"El preso enferma y se habla de tu crueldad."]},{"label":"Liberarlo con un juramento","base":60,"attr":"sabiduria","risk":"media","cost":0,"success":[4,0,"Cumple su juramento y habla bien de ti al otro lado."],"failure":[-2,0,"Rompe el juramento y vuelve a luchar contra ti."]},{"label":"Canjearlo por tus propios hombres presos","base":40,"attr":"inteligencia","risk":"arriesgada","cost":0,"success":[8,0,"Tus soldados vuelven a casa y sus familias te aclaman."],"failure":[-3,0,"El canje falla y tus hombres siguen presos."]}]},
  {"id":19,"region":null,"who":"Unos tenderos","request":"Mercaderes de Essos quieren puestos en nuestro mercado. Nos van a arruinar.","choices":[{"label":"Negarles el permiso","base":80,"attr":"sabiduria","risk":"segura","cost":0,"success":[2,0,"Los tenderos agradecen tu protección."],"failure":[-1,0,"Los precios suben y los compradores se quejan."]},{"label":"Cobrarles un impuesto para los tenderos","base":60,"attr":"inteligencia","risk":"media","cost":0,"success":[4,0,"Todos venden y los tenderos reciben su parte."],"failure":[-2,0,"Los extranjeros se van y los tenderos igual se quejan."]},{"label":"Abrir una feria para todos","base":40,"attr":"carisma","risk":"arriesgada","cost":0,"success":[8,0,"La feria trae gente de todo el reino y todos ganan."],"failure":[-3,0,"La feria es un caos y los tenderos pierden clientes."]}]},
  {"id":20,"region":null,"who":"Un carbonero","request":"Se quemó el barrio pobre. Cientos duermen en la calle.","choices":[{"label":"Darles refugio en el patio del castillo","base":80,"attr":"sabiduria","risk":"segura","cost":0,"success":[2,0,"Duermen bajo techo y te lo agradecen."],"failure":[-1,0,"El patio queda abarrotado y hay peleas por la comida."]},{"label":"Pagar la reconstrucción de las casas","base":85,"attr":"carisma","risk":"segura, con oro","cost":400,"success":[4,0,"El barrio renace con casas de piedra."],"failure":[-1,0,"La obra va lenta y muchos pasan el invierno afuera."]},{"label":"Dirigir tú mismo la reconstrucción","base":40,"attr":"constitucion","risk":"arriesgada","cost":0,"success":[8,0,"Trabajas con ellos hasta el anochecer y te consideran uno más."],"failure":[-3,0,"La obra se retrasa y te culpan por meterte."]}]},
  {"id":21,"region":null,"who":"Unos aldeanos","request":"La curandera del pueblo es una bruja. ¡Queremos que la quemen!","choices":[{"label":"Desterrarla para calmar al pueblo","base":80,"attr":"fuerza","risk":"mano dura","cost":0,"success":[-1,3,"El pueblo se calma y nadie discute tu palabra."],"failure":[-2,1,"Sin curandera, los enfermos sufren y algunos te culpan."]},{"label":"Protegerla bajo tu techo","base":60,"attr":"sabiduria","risk":"media","cost":0,"success":[4,0,"Con el tiempo, el pueblo entiende que solo cura."],"failure":[-2,0,"El pueblo cree que tú también estás embrujado."]},{"label":"Demostrar frente a todos que sus remedios funcionan","base":40,"attr":"inteligencia","risk":"arriesgada","cost":0,"success":[8,0,"Cura a un niño frente a todos y la acusación muere."],"failure":[-3,0,"El remedio no funciona a tiempo y el miedo crece."]}]},
  {"id":22,"region":null,"who":"Un campesino","request":"Tu recaudador nos cobra el doble y se queda con la diferencia.","choices":[{"label":"Bajar el impuesto de este año","base":85,"attr":"carisma","risk":"segura, con oro","cost":300,"success":[4,0,"Las aldeas respiran y bendicen tu nombre."],"failure":[-1,0,"El impuesto baja, pero el recaudador sigue cobrando de más."]},{"label":"Cambiar al recaudador","base":60,"attr":"sabiduria","risk":"media","cost":0,"success":[4,0,"El nuevo recaudador es honesto y el pueblo lo nota."],"failure":[-2,0,"El nuevo recaudador es igual de ladrón."]},{"label":"Revisar las cuentas tú mismo y devolver lo robado","base":40,"attr":"inteligencia","risk":"arriesgada","cost":0,"success":[8,0,"Cada familia recupera su dinero de tus manos."],"failure":[-3,0,"Las cuentas están quemadas y no puedes probar nada."]}]},
  {"id":23,"region":null,"who":"Una mujer armada","request":"Quiero servir en tu guardia. Peleo mejor que muchos de tus hombres.","choices":[{"label":"Darle un puesto en la guardia de la puerta","base":80,"attr":"sabiduria","risk":"segura","cost":0,"success":[2,0,"Cumple su guardia sin una sola falta."],"failure":[-1,0,"Algunos guardias no la aceptan y hay roces."]},{"label":"Ponerla a prueba contra tus guardias","base":60,"attr":"fuerza","risk":"media","cost":0,"success":[4,0,"Derrota a dos guardias y se gana su lugar."],"failure":[-2,0,"Pierde la prueba y se marcha humillada."]},{"label":"Nombrarla ejemplo frente a todo el pueblo","base":40,"attr":"carisma","risk":"arriesgada","cost":0,"success":[8,0,"Muchas jóvenes se presentan a servir a tu casa."],"failure":[-3,0,"Los nobles se escandalizan y la corte murmura."]}]},
  {"id":24,"region":null,"who":"Unos peregrinos","request":"Vamos al gran septo. Pedimos paso seguro por tus tierras.","choices":[{"label":"Darles escolta hasta tu frontera","base":85,"attr":"fuerza","risk":"segura, con oro","cost":150,"success":[4,0,"Los peregrinos rezan por ti en cada septo del camino."],"failure":[-1,0,"Llegan bien, pero la escolta les cobró en secreto."]},{"label":"Hospedarlos en la aldea una noche","base":60,"attr":"carisma","risk":"media","cost":0,"success":[4,0,"La aldea y los peregrinos comparten una noche de cantos."],"failure":[-2,0,"Los peregrinos se comen las reservas de la aldea."]},{"label":"Unirte a su oración en el septo","base":40,"attr":"sabiduria","risk":"arriesgada","cost":0,"success":[8,0,"Los fieles ven a su señor rezar con humildad."],"failure":[-3,0,"Parece un gesto vacío y los septones lo critican."]}]},
  {"id":25,"region":null,"who":"Un cazador furtivo","request":"Cacé un ciervo en tu bosque. Mi familia no comía desde hace días.","choices":[{"label":"Ponerle una multa leve","base":80,"attr":"sabiduria","risk":"segura","cost":0,"success":[2,0,"El pueblo ve que eres firme, pero no cruel."],"failure":[-1,0,"El cazador no puede pagar y su familia te maldice."]},{"label":"Permitir cazar un día a la semana","base":60,"attr":"inteligencia","risk":"media","cost":0,"success":[4,0,"Las familias pobres comen carne y el bosque no se vacía."],"failure":[-2,0,"Cazan de más y el bosque queda vacío."]},{"label":"Abrir el bosque a todos durante el invierno","base":40,"attr":"carisma","risk":"arriesgada","cost":0,"success":[8,0,"Nadie pasa hambre ese invierno."],"failure":[-3,0,"Los nobles cazadores se quejan y hay peleas en el bosque."]}]},
  {"id":26,"region":null,"who":"Un desertor","request":"Huí de tu ejército. Me arrepiento y quiero volver.","choices":[{"label":"Devolverlo a filas con castigo","base":80,"attr":"fuerza","risk":"mano dura","cost":0,"success":[-1,3,"Ningún otro soldado piensa en huir."],"failure":[-2,1,"El castigo es duro y la tropa se resiente."]},{"label":"Escuchar por qué huyó","base":60,"attr":"sabiduria","risk":"media","cost":0,"success":[4,0,"Huyó por un capitán cruel; lo cambias y la tropa lo celebra."],"failure":[-2,0,"Solo era un cobarde y quedas como ingenuo."]},{"label":"Perdonarlo frente a la tropa","base":40,"attr":"carisma","risk":"arriesgada","cost":0,"success":[8,0,"Se vuelve el soldado más leal de tu ejército."],"failure":[-3,0,"Otros soldados piensan que huir no tiene castigo."]}]},
  {"id":27,"region":null,"who":"Una panadera","request":"Un mercader compró todo el grano y ahora lo vende a precio de oro.","choices":[{"label":"Abrir los graneros del castillo","base":85,"attr":"carisma","risk":"segura, con oro","cost":300,"success":[4,0,"El pan vuelve a la mesa de todos."],"failure":[-1,0,"El grano dura poco y el mercader espera."]},{"label":"Obligar al mercader a vender a precio justo","base":60,"attr":"fuerza","risk":"mano dura arriesgada","cost":0,"success":[2,4,"El mercader obedece y el pueblo ve tu firmeza."],"failure":[-2,1,"El mercader esconde el grano y escasea más."]},{"label":"Racionar con un plan para todo el invierno","base":40,"attr":"inteligencia","risk":"arriesgada","cost":0,"success":[8,0,"Nadie pasa hambre y tu plan se recuerda."],"failure":[-3,0,"El plan falla a mitad del invierno."]}]},
  {"id":28,"region":null,"who":"Una maestra de aldea","request":"Los niños no saben leer. Pedimos libros o alguien que les enseñe.","choices":[{"label":"Enviar algunos libros","base":85,"attr":"inteligencia","risk":"segura, con oro","cost":150,"success":[4,0,"Los niños aprenden sus primeras letras."],"failure":[-1,0,"Los libros son demasiado difíciles para niños."]},{"label":"Prestar a tu maestre una vez por semana","base":60,"attr":"inteligencia","risk":"media","cost":0,"success":[4,0,"Los niños esperan al maestre como a una fiesta."],"failure":[-2,0,"El maestre se aburre y deja de ir."]},{"label":"Fundar una escuela","base":45,"attr":"sabiduria","risk":"arriesgada","cost":500,"success":[8,0,"La escuela llena de orgullo a toda la aldea."],"failure":[-3,0,"La escuela queda vacía porque los niños deben trabajar."]}]},
  {"id":29,"region":null,"who":"Unos tejedores","request":"Los tintoreros ensucian el río y arruinan nuestras telas.","choices":[{"label":"Separar sus zonas del río","base":80,"attr":"inteligencia","risk":"segura","cost":0,"success":[2,0,"Cada gremio tiene su tramo y se acaban las quejas."],"failure":[-1,0,"Ninguno queda contento con su tramo."]},{"label":"Reunir a los dos gremios y llegar a un acuerdo","base":60,"attr":"carisma","risk":"media","cost":0,"success":[4,0,"Firman un acuerdo y hasta comparten ganancias."],"failure":[-2,0,"La reunión termina a gritos."]},{"label":"Construir un canal nuevo para los tintoreros","base":40,"attr":"inteligencia","risk":"arriesgada","cost":0,"success":[8,0,"El canal resuelve todo y da trabajo a muchos."],"failure":[-3,0,"El canal se desborda en la primera lluvia."]}]},
  {"id":30,"region":null,"who":"El encargado del granero","request":"Las ratas se están comiendo el grano del invierno.","choices":[{"label":"Pagar a cazadores de ratas","base":85,"attr":"inteligencia","risk":"segura, con oro","cost":150,"success":[4,0,"Las ratas desaparecen en una semana."],"failure":[-1,0,"Matan muchas, pero vuelven pronto."]},{"label":"Pedir a cada familia que ayude a limpiar","base":60,"attr":"carisma","risk":"media","cost":0,"success":[4,0,"El pueblo entero limpia y el granero queda impecable."],"failure":[-2,0,"Pocos ayudan y los que sí se quejan de los demás."]},{"label":"Quemar el granero y construir uno mejor","base":40,"attr":"inteligencia","risk":"arriesgada","cost":0,"success":[8,0,"El granero nuevo es de piedra y ninguna rata entra."],"failure":[-3,0,"Se pierde el grano y el nuevo granero tarda meses."]}]},
  {"id":31,"region":null,"who":"Un caballero errante","request":"Pido hospitalidad y reto al mejor de tus guardias.","choices":[{"label":"Darle hospitalidad sin aceptar el reto","base":80,"attr":"carisma","risk":"segura","cost":0,"success":[2,0,"El caballero cuenta que tu casa es generosa."],"failure":[-1,0,"Se va diciendo que tus guardias tienen miedo."]},{"label":"Que tu mejor guardia acepte el reto","base":60,"attr":"fuerza","risk":"media","cost":0,"success":[4,0,"Tu guardia gana y el pueblo celebra."],"failure":[-2,0,"Tu guardia pierde frente a todos."]},{"label":"Aceptar el reto tú mismo","base":40,"attr":"fuerza","risk":"arriesgada","cost":0,"success":[8,3,"Lo derribas frente a tu pueblo y te aclaman."],"failure":[-3,0,"Te derriba, aunque el pueblo admira tu valor."]}]},
  {"id":32,"region":null,"who":"Una novia plantada","request":"Mi prometido huyó el día de la boda con la dote de mi familia.","choices":[{"label":"Obligar a su familia a devolver la dote","base":80,"attr":"sabiduria","risk":"segura","cost":0,"success":[2,0,"La dote vuelve y la familia queda en paz."],"failure":[-1,0,"La familia del novio no tiene con qué pagar."]},{"label":"Buscar al novio","base":60,"attr":"destreza","risk":"media","cost":0,"success":[4,0,"Lo encuentras en la taberna del pueblo vecino con la dote."],"failure":[-2,0,"Se escapó al otro lado del mar."]},{"label":"Presentarle a un caballero de tu corte","base":40,"attr":"carisma","risk":"arriesgada","cost":0,"success":[8,0,"Se casan en primavera y te hacen padrino."],"failure":[-3,0,"El caballero la rechaza y ella queda más humillada."]}]},
  {"id":33,"region":"Norte","who":"Un leñador","request":"El invierno llegó antes. No hay leña y los lobos rondan la aldea.","choices":[{"label":"Enviar leña del castillo","base":85,"attr":"carisma","risk":"segura, con oro","cost":200,"success":[4,0,"Las chimeneas vuelven a humear."],"failure":[-1,0,"La leña llega húmeda y no alcanza."]},{"label":"Organizar partidas de caza contra los lobos","base":60,"attr":"destreza","risk":"media","cost":0,"success":[4,0,"Los lobos se alejan y los cazadores vuelven con pieles."],"failure":[-2,0,"Los lobos se esconden y vuelven de noche."]},{"label":"Traer a la aldea a pasar el invierno en tus murallas","base":40,"attr":"sabiduria","risk":"arriesgada","cost":0,"success":[8,0,"Toda la aldea sobrevive el invierno bajo tu techo."],"failure":[-3,0,"Dentro de las murallas no hay espacio y hay peleas."]}]},
  {"id":34,"region":"Norte","who":"Un explorador","request":"Un grupo de salvajes cruzó el río. Huyen del frío y piden refugio.","choices":[{"label":"Echarlos de tus tierras","base":80,"attr":"fuerza","risk":"mano dura","cost":0,"success":[-1,3,"Los salvajes se van y nadie más intenta cruzar."],"failure":[-2,1,"Vuelven a escondidas y roban ganado."]},{"label":"Darles tierras lejos de las aldeas","base":55,"attr":"sabiduria","risk":"media","cost":0,"success":[4,0,"Los salvajes trabajan su tierra en paz."],"failure":[-2,0,"Los aldeanos protestan por tenerlos cerca."]},{"label":"Que trabajen junto a tu pueblo","base":35,"attr":"carisma","risk":"arriesgada","cost":0,"success":[8,0,"Con el tiempo, aldeanos y salvajes comparten el fuego."],"failure":[-3,0,"Hay peleas desde el primer día."]}]},
  {"id":35,"region":"Ríos","who":"Una barquera","request":"El Tridente se desbordó. Los campos están bajo el agua.","choices":[{"label":"Repartir grano a las familias","base":85,"attr":"carisma","risk":"segura, con oro","cost":300,"success":[4,0,"Nadie pasa hambre mientras baja el agua."],"failure":[-1,0,"El grano llega mojado y se pudre."]},{"label":"Levantar diques con tus soldados","base":60,"attr":"constitucion","risk":"media","cost":0,"success":[4,0,"Los diques salvan los campos río abajo."],"failure":[-2,0,"El agua rompe el dique a los pocos días."]},{"label":"Mover la aldea a tierras altas","base":40,"attr":"inteligencia","risk":"arriesgada","cost":0,"success":[8,0,"La aldea nueva nunca más se inunda."],"failure":[-3,0,"La gente no quiere dejar sus tierras y te culpa."]}]},
  {"id":36,"region":"Ríos","who":"Un posadero","request":"Una banda de forajidos dice que protege a los campesinos mejor que tú.","choices":[{"label":"Perseguirlos y colgarlos","base":75,"attr":"fuerza","risk":"mano dura","cost":0,"success":[-1,3,"Nadie vuelve a desafiar tu ley en el río."],"failure":[-2,1,"Los campesinos los esconden y te ven como enemigo."]},{"label":"Averiguar si dicen la verdad","base":60,"attr":"sabiduria","risk":"media","cost":0,"success":[4,0,"Descubres a un castellano abusivo y lo reemplazas."],"failure":[-2,0,"Solo eran ladrones con buenas palabras."]},{"label":"Ofrecerles servirte como guardia del río","base":40,"attr":"carisma","risk":"arriesgada","cost":0,"success":[8,0,"Los forajidos se vuelven tus guardias más queridos."],"failure":[-3,0,"Aceptan el trato y siguen robando con tu emblema."]}]},
  {"id":37,"region":"Valle","who":"Un arriero","request":"Los clanes de la montaña atacaron el paso. Perdimos tres mulas y dos hombres.","choices":[{"label":"Reforzar el paso con soldados","base":85,"attr":"fuerza","risk":"segura, con oro","cost":300,"success":[4,0,"Las caravanas cruzan seguras otra vez."],"failure":[-1,0,"Los clanes buscan otro paso para atacar."]},{"label":"Escoltar en persona la próxima caravana","base":60,"attr":"fuerza","risk":"media","cost":0,"success":[4,2,"Los clanes ven tu estandarte y no atacan."],"failure":[-2,0,"Te emboscan y vuelves con heridas leves."]},{"label":"Subir a hablar con los jefes de los clanes","base":35,"attr":"carisma","risk":"arriesgada","cost":0,"success":[8,0,"Firmas una tregua que nadie creía posible."],"failure":[-3,0,"Te despiden a pedradas desde las rocas."]}]},
  {"id":38,"region":"Valle","who":"Un pastor","request":"Un grifo baja de las cumbres y se lleva mis ovejas.","choices":[{"label":"Pagarle las ovejas perdidas","base":85,"attr":"carisma","risk":"segura, con oro","cost":200,"success":[4,0,"El pastor recupera su rebaño."],"failure":[-1,0,"El grifo vuelve la semana siguiente."]},{"label":"Poner vigías en las cumbres","base":60,"attr":"sabiduria","risk":"media","cost":0,"success":[4,0,"Los vigías avisan a tiempo y el grifo se va con las garras vacías."],"failure":[-2,0,"Los vigías se duermen y el grifo ataca otra vez."]},{"label":"Rastrear el nido del grifo","base":35,"attr":"destreza","risk":"arriesgada","cost":0,"success":[8,0,"Encuentras el nido y el grifo se muda a otras cumbres."],"failure":[-3,0,"Pierdes el rastro entre las rocas."]}]},
  {"id":39,"region":"Oeste","who":"La esposa de un minero","request":"Hubo un derrumbe en la mina. Mi esposo está herido y no podrá trabajar.","choices":[{"label":"Pagar a las familias de los heridos","base":85,"attr":"carisma","risk":"segura, con oro","cost":300,"success":[4,0,"Las familias mineras te defienden en cada taberna."],"failure":[-1,0,"El oro alcanza poco para tantos heridos."]},{"label":"Reforzar los túneles","base":60,"attr":"inteligencia","risk":"media","cost":0,"success":[4,0,"La mina vuelve a abrir y es más segura."],"failure":[-2,0,"Los refuerzos no bastan y la mina se cierra."]},{"label":"Bajar a la mina con los mineros","base":40,"attr":"constitucion","risk":"arriesgada","cost":0,"success":[8,0,"Los mineros cuentan que su señor bajó con ellos."],"failure":[-3,0,"Sales cubierto de polvo y nada mejora."]}]},
  {"id":40,"region":"Oeste","who":"Un cambista","request":"Circulan monedas de oro falso en el mercado. Nadie confía en nadie.","choices":[{"label":"Prohibir las monedas extranjeras","base":80,"attr":"sabiduria","risk":"segura","cost":0,"success":[2,0,"El mercado vuelve a confiar en tu moneda."],"failure":[-1,0,"Los mercaderes extranjeros se van enfadados."]},{"label":"Rastrear al falsificador","base":55,"attr":"inteligencia","risk":"media","cost":0,"success":[4,0,"Encuentras el taller y el mercado te aplaude."],"failure":[-2,0,"El falsificador huye antes de que llegues."]},{"label":"Tenderle una trampa en el mercado","base":40,"attr":"destreza","risk":"arriesgada","cost":0,"success":[8,0,"Lo atrapas con las manos llenas de oro falso."],"failure":[-3,0,"La trampa falla y espantas a los compradores."]}]},
  {"id":41,"region":"Dominio","who":"Un vinatero","request":"La vendimia fue mala. Si pagamos el impuesto, no podremos vivir.","choices":[{"label":"Bajar el impuesto al vino este año","base":85,"attr":"carisma","risk":"segura, con oro","cost":300,"success":[4,0,"Los vinateros brindan a tu salud."],"failure":[-1,0,"Bajas el impuesto, pero aún así algunos quiebran."]},{"label":"Comprar la cosecha para el castillo","base":60,"attr":"inteligencia","risk":"media","cost":0,"success":[4,0,"Los vinateros cobran y tu bodega se llena."],"failure":[-2,0,"El vino es tan malo que nadie lo bebe."]},{"label":"Organizar una feria del vino","base":40,"attr":"carisma","risk":"arriesgada","cost":0,"success":[8,0,"La feria atrae compradores de todo el Dominio."],"failure":[-3,0,"La feria fracasa y los vinateros pierden más."]}]},
  {"id":42,"region":"Dominio","who":"El alcalde de una aldea","request":"Unos caballeros jóvenes destrozaron la aldea después del torneo.","choices":[{"label":"Pagar los daños","base":85,"attr":"sabiduria","risk":"segura, con oro","cost":250,"success":[4,0,"La aldea se repara con tu oro."],"failure":[-1,0,"Pagas, pero los caballeros no reciben castigo."]},{"label":"Obligarlos a reparar todo con sus manos","base":60,"attr":"fuerza","risk":"mano dura arriesgada","cost":0,"success":[2,4,"Los caballeros cargan piedras y el pueblo se ríe."],"failure":[-2,1,"Sus familias se quejan ante tu corte."]},{"label":"Quitarles el título frente al pueblo","base":40,"attr":"carisma","risk":"arriesgada","cost":0,"success":[8,2,"El pueblo ve que la ley es igual para todos."],"failure":[-3,0,"Los nobles se ponen de su lado y tu corte se divide."]}]},
  {"id":43,"region":"Tormenta","who":"Un pescador","request":"Un barco naufragó en la bahía. La gente de la costa está saqueando la carga.","choices":[{"label":"Enviar guardias a proteger la carga","base":80,"attr":"fuerza","risk":"segura","cost":0,"success":[2,0,"La carga se salva y el mercader te paga una recompensa."],"failure":[-1,0,"La gente ya escondió casi todo."]},{"label":"Rescatar a los náufragos primero","base":60,"attr":"constitucion","risk":"media","cost":0,"success":[4,0,"Salvas a la tripulación y el pueblo admira tu valor."],"failure":[-2,0,"Las olas son muy fuertes y salvas a pocos."]},{"label":"Dejar que la costa se quede con parte de la carga","base":40,"attr":"sabiduria","risk":"arriesgada","cost":0,"success":[8,0,"La costa celebra el regalo de la tormenta."],"failure":[-3,0,"El mercader te acusa ante otras casas."]}]},
  {"id":44,"region":"Tormenta","who":"Un techador","request":"La tormenta se llevó los techos de medio pueblo.","choices":[{"label":"Regalar madera del castillo","base":85,"attr":"carisma","risk":"segura, con oro","cost":200,"success":[4,0,"El pueblo tiene techo antes de la siguiente lluvia."],"failure":[-1,0,"La madera alcanza para la mitad."]},{"label":"Prestar a tus carpinteros","base":60,"attr":"inteligencia","risk":"media","cost":0,"success":[4,0,"Los techos nuevos resisten mejor el viento."],"failure":[-2,0,"Los carpinteros trabajan lento y muchos se mojan."]},{"label":"Reconstruir con tus soldados en persona","base":40,"attr":"constitucion","risk":"arriesgada","cost":0,"success":[8,0,"Tú y tus soldados techan el pueblo en tres días."],"failure":[-3,0,"Una tormenta nueva deshace el trabajo."]}]},
  {"id":45,"region":"Dorne","who":"Un jefe de caravana","request":"Dos tribus pelean por el único oasis del camino.","choices":[{"label":"Repartir el agua por turnos","base":80,"attr":"sabiduria","risk":"segura","cost":0,"success":[2,0,"Las tribus aceptan tus turnos."],"failure":[-1,0,"Una tribu no respeta su turno."]},{"label":"Cavar un pozo nuevo","base":55,"attr":"inteligencia","risk":"media","cost":0,"success":[4,0,"El pozo nuevo da agua para las dos tribus."],"failure":[-2,0,"Solo encuentras arena seca."]},{"label":"Llevar agua del castillo en caravana","base":50,"attr":"constitucion","risk":"arriesgada","cost":300,"success":[8,0,"Las tribus beben del agua de tu casa y te honran."],"failure":[-3,0,"El sol seca los barriles antes de llegar."]}]},
  {"id":46,"region":"Dorne","who":"Un catador","request":"Me acusan de envenenar al invitado del banquete. ¡Soy inocente!","choices":[{"label":"Encarcelarlo hasta saber la verdad","base":80,"attr":"fuerza","risk":"mano dura","cost":0,"success":[-1,3,"La corte ve que no toleras venenos."],"failure":[-2,1,"Era inocente y su familia te guarda rencor."]},{"label":"Investigar el veneno","base":60,"attr":"inteligencia","risk":"media","cost":0,"success":[4,0,"Descubres al verdadero envenenador."],"failure":[-2,0,"El rastro se enfría y nadie sabe quién fue."]},{"label":"Probar tú mismo el antídoto para limpiar su nombre","base":35,"attr":"constitucion","risk":"arriesgada","cost":0,"success":[8,0,"El antídoto funciona y el pueblo admira tu valor."],"failure":[-3,0,"Pasas dos días enfermo y el misterio sigue."]}]},
  {"id":47,"region":"Islas del Hierro","who":"Un capitán","request":"Mis hombres quieren saquear la costa como en la Antigua Usanza.","choices":[{"label":"Negar el permiso","base":80,"attr":"sabiduria","risk":"segura","cost":0,"success":[2,0,"La costa respira tranquila."],"failure":[-1,0,"Tus marineros te llaman blando."]},{"label":"Permitir pescar en aguas lejanas","base":60,"attr":"inteligencia","risk":"media","cost":0,"success":[4,0,"Vuelven con las bodegas llenas de pescado."],"failure":[-2,0,"Las aguas lejanas no dan nada."]},{"label":"Liderar una incursión contra los piratas","base":40,"attr":"fuerza","risk":"arriesgada","cost":0,"success":[8,3,"Vuelves con botín y la gloria del hierro."],"failure":[-3,0,"Los piratas escapan y vuelves con las manos vacías."]}]},
  {"id":48,"region":"Islas del Hierro","who":"Un sacerdote ahogado","request":"El Dios Ahogado está furioso. Exige una ofrenda.","choices":[{"label":"Ofrecer un barco viejo al mar","base":85,"attr":"sabiduria","risk":"segura, con oro","cost":200,"success":[4,0,"El sacerdote bendice tu casa."],"failure":[-1,0,"El sacerdote dice que la ofrenda fue pobre."]},{"label":"Asistir al rito en persona","base":60,"attr":"constitucion","risk":"media","cost":0,"success":[4,0,"El pueblo te ve salir del agua bendecido."],"failure":[-2,0,"Tragas agua y sales tosiendo frente a todos."]},{"label":"Dar un discurso en la playa","base":40,"attr":"carisma","risk":"arriesgada","cost":0,"success":[8,0,"Los isleños gritan tu nombre sobre las olas."],"failure":[-3,0,"El viento se lleva tus palabras."]}]},
  {"id":49,"region":"Valyria","who":"Un pastor","request":"Un dragón salvaje baja del volcán y se come mi ganado.","choices":[{"label":"Pagarle el ganado","base":85,"attr":"carisma","risk":"segura, con oro","cost":250,"success":[4,0,"El pastor recupera su ganado."],"failure":[-1,0,"El dragón vuelve a la semana."]},{"label":"Llevar el ganado lejos del volcán","base":60,"attr":"sabiduria","risk":"media","cost":0,"success":[4,0,"El ganado pasta seguro en los valles."],"failure":[-2,0,"El pasto lejos del volcán es pobre."]},{"label":"Ir a ahuyentar al dragón","base":35,"attr":"fuerza","risk":"arriesgada","cost":0,"success":[8,3,"El dragón huye a otras cumbres y el pueblo lo celebra."],"failure":[-3,0,"El dragón ni te mira y vuelves con las cejas chamuscadas."]}]},
  {"id":50,"region":"Valyria","who":"Un erudito","request":"La tierra tiembla cerca de las Catorce Llamas. La gente quiere huir.","choices":[{"label":"Abrir el castillo a quien quiera refugio","base":80,"attr":"sabiduria","risk":"segura","cost":0,"success":[2,0,"La gente duerme tranquila tras tus muros."],"failure":[-1,0,"El castillo se llena y faltan provisiones."]},{"label":"Estudiar el volcán con tus eruditos","base":55,"attr":"inteligencia","risk":"media","cost":0,"success":[4,0,"Tus eruditos prueban que no hay peligro y la gente se calma."],"failure":[-2,0,"Los eruditos no llegan a nada y el miedo crece."]},{"label":"Prometer en público que la ciudad aguantará","base":40,"attr":"carisma","risk":"arriesgada","cost":0,"success":[8,0,"La tierra se calma y tu palabra vale oro."],"failure":[-3,0,"Un temblor fuerte llega esa misma noche."]}]}
];

const courtDay=86400000;
const courtStart=Date.UTC(2026,11,21,21);
const courtClamp=(n,lo=-100,hi=100)=>Math.min(hi,Math.max(lo,n));
function courtAssert(value,message){ if(!value)throw new PlayerError(message); }

// La semilla escoge las visitas. El desenlace usa una tirada privada e independiente.
function courtDeck(w,hero,day) {
  let seed=day;
  for(const c of hero.id)seed=Math.imul(seed^c.charCodeAt(0),16777619);
  const next=w.dailyRoll(seed);
  const region=courtHouses[hero.house]?.region;
  const deck=courtStories.filter(q=>!q.region || q.region===region);
  return Array.from({length:3},()=>deck.splice(Math.floor(next()*deck.length),1)[0]);
}
// Fallar resta una vez y media, cada respuesta es un 5 % más difícil, el cariño baja 3 al día y desde 50 se gana la mitad.
const courtRules={fail:1.5,harder:5,fade:3,soft:50};
const courtFade=Date.UTC(2026,11,24,12);
function courtChance(w,attrs,{base,attr}) {
  base-=courtRules.harder;
  const primary=w.modifier(attrs[attr])*2.5;
  // En las opciones de carisma ya se aplica el modificador completo.
  const charisma=attr==='carisma'?0:w.modifier(attrs.carisma)*1.25;
  return {percent:courtClamp(base+primary+charisma,5,95),primary,charisma};
}

// El reloj pertenece a la casa. Al vencer, su próxima aldea estará en peligro
// 72 horas después. Un ataque pendiente nunca se reemplaza ni genera otro.
const villageLaunch=Date.UTC(2026,11,21,22,49);
const reprieve=3*courtDay;
const villageHour=courtDay/24;
function royalGroup(h){
  return h.members.filter(m=>m===h.ruler || m.state.family);
}
function villageBonus(hours){
  const tier=hours<6?4:hours<12?3:hours<24?2:1;
  return {morale:tier*3,royal:tier*2,personal:tier*3,royalCost:4};
}
function villageConsequences(h,until){
  const v=h.village;
  const days=Math.max(0,Math.floor((until-v.since)/courtDay));
  const overdue=days-v.days;
  if(overdue<=0)return;
  v.days=days;
  v.morale=Math.max(-30,v.morale-6*overdue);
  for(const k of royalGroup(h))k.state.love=courtClamp(k.state.love-4*overdue);
}
function readVillage(w,h,now){
  const residents=h.members.filter(k=>k.row);
  const zone=w.raiderHome(h.name);
  if(!residents.length || !zone)return;
  const previous=residents.find(k=>k.state.village)?.state.village;
  const earliest=Math.min(...residents.map(k=>k.state.claimedAt??Math.min(villageLaunch,now)));
  // El registro es común. Se copia al escribir la casa completa y se proyecta
  // sin mutar las filas en las consultas, incluso si nadie abrió la web ayer.
  h.village=previous?{...previous}:{since:earliest,days:0,morale:0};
  const v=h.village;
  if(v.seat!=null)h.ruler.state.love=v.seat;
  h.defender=residents.find(k=>k.row.game.raid?.kind==='defense');
  if(now<v.since)return;
  // Al empezar un nuevo ataque termina la bonificación de la defensa anterior.
  // La parte del descontento que no se recuperó permanece.
  v.morale=Math.min(0,v.morale);
  villageConsequences(h,h.defender?.row.game.raid.date??now);
}
function villageView(w,h,m,exact,now){
  const v=h.village;
  if(!v)return {phase:'empty'};
  const raid=h.defender?.row?.game.raid;
  const phase=raid?'fighting':v.since>now?'safe':'open';
  const out={phase,hero:raid?.leader||(phase==='safe'?v.winner:null)};
  if(!exact)return out;
  const age=(raid?.date??now)-v.since;
  const nextTier=[6,12,24].find(hour=>age<hour*villageHour);
  Object.assign(out,{since:v.since,days:v.days,morale:v.morale,
    asRoyal:!!m && (m===h.ruler || !!m.state.family),
    changeAt:phase==='safe'?v.since:raid?null:v.since+(nextTier??(v.days+1)*24)*villageHour});
  if(phase==='safe')out.report=v.report;
  else{
    out.bonus=villageBonus(age/villageHour);
    if(raid)out.party={prize:raid.prize,units:raid.units,power:raid.power,date:raid.date,difficulty:raid.difficulty,paused:!!raid.paused};
    if(m && phase==='open'){
      out.prizes=Object.fromEntries(Object.keys(w.difficulties).map(d=>[d,villagePrize(w,m.row,d,h.revolt)]));
    }
  }
  return out;
}
function villagePrize(w,row,difficulty,revolt,items=[]){
  // Los saqueadores piden la mitad de poder que una misión del mismo nivel y dan la mitad de oro.
  const baseGold=Math.round(w.difficulties[difficulty].gold*.5), fx=w.kitEffects(items), house=w.findHero(row.hero).house;
  const pfx=w.passiveEffects(house,w.raiderHome(house));
  const gold=Math.round(baseGold*(1+(fx.gold+pfx.gold)/100));
  const gain=won=>Math.round(w.raidXp(w.levelAt(row.game.xp),difficulty,won)*.75*(1+(fx.xp+pfx.xp)/100));
  return {gold:revolt?Math.floor(gold/2):gold,xp:gain(true),defeatXp:gain(false),baseGold,revolt};
}
function startVillage(w,rows,h,m,input,now){
  const v=h.village,site=w.raiderHome(h.name),row=m.row;
  courtAssert(site && input.site===site.id && input.house===h.name && !input.invited && !input.heroes,
    'Solo un héroe puede defender la aldea de su propia casa.');
  courtAssert(!w.villageRules.paused,'El staff ha pausado las salidas.');
  courtAssert(!row.game.raid,'Tu héroe ya está en otra partida.');
  courtAssert(!h.defender,'Otro héroe ya salió a defender esta aldea.');
  courtAssert(v && v.since===input.since && v.since<=now,'Tu aldea no está bajo ataque.');
  courtAssert(Object.hasOwn(w.difficulties,input.difficulty) && typeof input.difficulty==='string','Elige una dificultad.');
  courtAssert(!input.units,'Vuelve a abrir Saqueadores y prepara tu equipo antes de salir.');
  const {kit,equipped}=w.readKit(row,input,site,input.difficulty,rows);
  const raid={kind:'defense',id:crypto.randomUUID(),date:now,leader:row.hero,heroes:[row.hero],invited:[],waiting:false,
    house:h.name,houses:{[row.hero]:h.name},mission:site.id,point:w.missionPoint(site),destination:site.name,kits:{[row.hero]:kit},
    difficulty:input.difficulty,prize:villagePrize(w,row,input.difficulty,h.revolt,kit.items),since:v.since};
  raid.power=w.partyPower(raid,[{...row,game:{...row.game,equipped}}]);
  const stable=w.stableOf(row.hero,row.game);
  const units={};
  for(const entry of stable){
    if(w.kitBeasts(kit).includes(entry.id))units[entry.name+' · '+entry.species]=1;
    if(kit.recruits[entry.id])units[entry.species]=(units[entry.species]||0)+kit.recruits[entry.id];
  }
  for(const key of ['troops','siege']){
    for(const unit of w.armyUnits[key])if(kit[key][unit.id])units[unit.name]=kit[key][unit.id];
  }
  raid.units=units;
  return {raid,receipt:null,equipped};
}
function endVillage(w,rows,h,m,input,staff,now,changes){
  const row=m.row,raid=row.game.raid,v=h.village;
  courtAssert(raid?.kind==='defense' && h.defender===m && raid.id===input.raid && raid.since===v.since,
    'Esta defensa ya terminó o pertenece a otro héroe.');
  if(staff && ['pause','resume'].includes(input.mode))return {raid:{...raid,paused:input.mode==='pause'}};
  const cancel=staff && input.mode==='cancel';
  courtAssert(staff || (!raid.paused && !w.villageRules.paused && !w.villageRules.staffOnly),
    'Solo el staff puede resolver esta defensa.');
  if(cancel){
    villageConsequences(h,now);
    return {raid:null,receipt:null};
  }
  let battle=null;
  if(raid.power){
    for(const update of w.settleBattle(rows,raid,[row],input,staff,[],now))changes.set(update.id,update);
    battle=changes.get(row.id).game.receipt;
  }else courtAssert(typeof input.won==='boolean','Registra el resultado de esta defensa anterior.');
  const won=battle?battle.won:input.won;
  const {gold,xp,revolt}=battle||(won?raid.prize:{gold:0,xp:0,revolt:false});
  const report={hero:row.hero,won,gold,xp,revolt,house:h.name,time:now,royal:m===h.ruler || !!m.state.family};
  if(won){
    const bonus=villageBonus((raid.date-v.since)/villageHour);
    const before=h.content,leaderBefore=h.ruler.state.love,ownBefore=m.state.love;
    for(const member of royalGroup(h)){
      member.state.love=courtClamp(member.state.love+(report.royal?bonus.royal:-bonus.royalCost));
      if(report.royal)Object.assign(member.state,{last:now,penalty:0});
    }
    if(!report.royal)m.state.love=courtClamp(m.state.love+bonus.personal);
    Object.assign(m.state,{last:now,own:now,penalty:0});
    v.since=now+reprieve;
    v.winner=row.hero;
    v.days=0;
    // El contento nunca debe nada por debajo de cero. Una aldea devastada
    // también empieza a recuperarse en cuanto el defensor vuelve victorioso.
    v.morale=Math.max(v.morale,-courtBase(h))+bonus.morale;
    courtScore(h);
    Object.assign(report,{before:Math.round(before*100)/100,after:Math.round(h.content*100)/100,
      personal:m.state.love-ownBefore,ruler:h.ruler.state.love-leaderBefore,morale:bonus.morale});
    v.report=report;
  }else{
    // La derrota mantiene el ataque y vuelve a contar el tiempo de la marcha.
    villageConsequences(h,now);
  }
  if(battle)return {receipt:{...battle,...report,kind:'defense'}};
  const bag=w.openBag(row.game.bag);
  bag.gold+=gold;
  return {raid:null,xp:row.game.xp+xp,bag,receipt:{...report,kind:'defense',raid:raid.id,destination:raid.destination,
    difficulty:raid.difficulty,awards:[{hero:row.hero,house:h.name,gold,xp,revolt}]}};
}

function courtBase(h) {
  const rest=h.members.filter(m=>m!==h.ruler && m.row && !m.state.family);
  const royal=h.ruler?.state.love||0;
  const mean=rest.length?rest.reduce((v,m)=>v+m.state.love,0)/rest.length:royal;
  // Una casa neutral parte de 50. Conservamos la precisión al evaluar los umbrales.
  return (1000+7*royal+3*mean)/20;
}
// Lo que queda de una rebelión calmada: se va perdiendo 3 puntos por día.
const calmLeft=(v,now=Date.now())=>v?.calm?Math.max(0,v.calm.n-3*Math.floor((now-v.calm.at)/courtDay)):0;
function courtScore(h) {
  h.content=courtClamp(courtBase(h)+(h.village?.morale||0)+calmLeft(h.village),0);
  h.revolt=h.content<25 || (h.content<40 && h.revolt);
}
function courtSnapshot(w,rows,now) {
  const records=new Map(rows.map(p=>[p.hero,p]));
  const houses=[];
  for(const [name,details] of Object.entries(courtHouses)){
    const members=w.heroes.filter(hero=>hero.house===name).map(hero=>{
      const row=records.get(hero.id),saved=row?.game.civic||{};
      const state={love:0,fear:0,...saved};
      state.last??=Math.min(now,courtStart);
      state.own??=state.last;
      return {hero,row,state};
    });
    if(!members.length)continue;
    const ruler=members.find(m=>m.hero.id===details.leader);
    const h={name,details,members,ruler,revolt:members.some(m=>m.state.revolt===true)};
    const king=ruler?.state;
    for(const {state:s,row} of members){
      if(!row)continue;
      // Cada copia conserva el último perfil compartido. Al separarse, el cariño
      // parte del valor compartido que había en el instante de la separación.
      if(s.family && (!king || now-Math.max(s.own,s.family)>=7*courtDay ||
          now-Math.max(king.own,s.family)>=7*courtDay))delete s.family;
      // El pueblo olvida: se pierde cariño cada día, aunque se atiendan las visitas.
      const from=Math.max(s.fade||0,courtFade,s.claimedAt||0), gone=Math.max(0,Math.floor((now-from)/courtDay));
      s.love=courtClamp(s.love-courtRules.fade*gone);
      s.fade=from+gone*courtDay;
    }
    readVillage(w,h,now);
    courtScore(h);
    houses.push(h);
  }
  return houses;
}
function civicRevolts(w,rows,now=Date.now()){
  return courtSnapshot(w,rows,now).filter(h=>h.revolt).map(h=>h.name);
}
// Termina una rebelión: con palabras sube un poco el cariño; a la fuerza sube el miedo y baja el cariño. El contento queda en 45 %.
function civicCalm(w,rows,hero,how,now=Date.now()){
  const h=courtSnapshot(w,rows,now).find(h=>h.members.some(m=>m.row?.hero===hero));
  if(!h?.revolt || !h.village)return [];
  const me=h.members.find(m=>m.row?.hero===hero), kin=royalGroup(h), group=kin.includes(me)?kin:[me], force=how==='fuerza';
  for(const k of group){k.state.love=courtClamp(k.state.love+(force?-10:5));k.state.fear=courtClamp(k.state.fear+(force?15:0),0);}
  h.village.calm={n:Math.max(0,45-courtBase(h)-(h.village.morale||0)),at:now};courtScore(h);
  if(h.ruler.row)delete h.village.seat;else h.village.seat=h.ruler.state.love;
  return h.members.filter(k=>k.row).map(k=>({id:k.row.id,civic:{...k.state,revolt:h.revolt,village:h.village}}));
}
world.linkCourt({revolts:(rows,now)=>civicRevolts(world,rows.filter(p=>p.hero && p.game),now),calm:(rows,hero,how,now)=>civicCalm(world,rows,hero,how,now)});
function courtLabels(s,female) {
  const labels=[s.love>=40?'Amado':s.love<=-40?'Odiado':s.love>0?'Apreciado':s.love<0?'Impopular':'Neutral'];
  if(s.fear>=40)labels.push('Temido');
  if(s.traitor)labels.push('Traidor');
  if(!female)return labels;
  const feminine={Amado:'Amada',Apreciado:'Apreciada',Temido:'Temida',Odiado:'Odiada',Traidor:'Traidora'};
  return labels.map(n=>feminine[n]||n);
}
function courtSupport(h,m){
  const ruler=h.ruler?.state;
  if(!ruler || m===h.ruler || m.state.family)return null;
  const eligible=h.content<50 && ruler.love<=0 && m.state.love>=40;
  return {eligible,support:eligible?courtClamp(m.state.love-ruler.love-ruler.fear/2,0):0};
}
function civicView(w,rows,id,staff=false,now=Date.now()) {
  const hero=w.findHero(id),day=w.marketDay(now);
  const result={day,until:(day+1)*courtDay+7200000,own:hero?.house||null,houses:[],news:[],visits:[]};
  for(const h of courtSnapshot(w,rows,now)){
    const own=hero?.house===h.name,exact=own||staff;
    const village=villageView(w,h,h.members.find(m=>m.hero.id===id),exact,now);
    const house={name:h.name,region:h.details.region,revolt:h.revolt,village,
      mood:h.revolt?'En revuelta':h.content>=70?'Leal':h.content>=50?'En calma':'Descontento',
      ...(exact?{content:Math.round(h.content*100)/100}:{}),members:[]};
    for(const m of h.members){
      const {hero:person,state:s,row}=m;
      const female=person.info?.some(([k,v])=>k==='Género' && v==='Femenino');
      const role=w.titleOf(person.id)||(m===h.ruler?h.details.role:'Miembro');
      const member={id:person.id,role,leader:m===h.ruler,family:!!s.family,labels:courtLabels(s,female)};
      if(exact)Object.assign(member,{love:s.love,fear:s.fear,invited:!!s.invited,active:!!row,
        traitor:!!s.traitor});
      house.members.push(member);
      if(s.event)result.news.push({house:h.name,id:person.id,war:s.event.war,time:s.event.time,...(exact?{support:s.event.support}:{})});
      if(person.id!==id || !row)continue;
      result.coup=courtSupport(h,m);
      const attrs=w.attributesAt(person,w.progressAt(row.game));
      result.visits=courtDeck(w,person,day).map(q=>{
        const view={id:q.id,who:q.who,request:q.request,region:q.region};
        const done=s.day===day && s.answers?.[q.id];
        if(done)return {...view,outcome:done};
        return {...view,choices:q.choices.map(c=>({label:c.label,attr:c.attr,cost:c.cost,base:c.base-courtRules.harder,...courtChance(w,attrs,c)}))};
      });
    }
    house.members.sort((a,b)=>Number(b.leader)-Number(a.leader));
    result.houses.push(house);
  }
  result.news.sort((a,b)=>b.time-a.time);
  return result;
}
function civicChanges(w,rows,input,staff=false,now=Date.now()){
  const row=rows.find(p=>p.id===input.player);
  courtAssert(row?.hero && row.revision===input.revision,w.staleMessage);
  const h=courtSnapshot(w,rows,now).find(h=>h.members.some(m=>m.row===row));
  courtAssert(h,'Tu héroe necesita una casa con ficha.');
  const m=h.members.find(m=>m.row===row),s=m.state;
  const kin=royalGroup(h);
  const collective=kin.includes(m)?kin:[m];
  const target=h.members.find(x=>x.hero.id===input.target && x.row);
  const day=w.marketDay(now);
  const changes=new Map();
  let bag=null,villageChange=null;
  const setProfile=(love,fear,attend=false)=>{
    for(const k of collective){
      k.state.love=courtClamp(love);
      k.state.fear=courtClamp(fear,0);
      k.state.fade=s.fade;
      if(attend)Object.assign(k.state,{last:now,penalty:0});
    }
  };
  switch(input.op){
    case 'defend':
      villageChange=startVillage(w,rows,h,m,input,now);
      break;
    case 'endDefense':
      villageChange=endVillage(w,rows,h,m,input,staff,now,changes);
      break;
    case 'answer':{
      courtAssert(input.day===day,'Las visitas ya cambiaron. Vuelve a abrir el portón.');
      const q=courtDeck(w,m.hero,day).find(q=>q.id===input.quest);
      courtAssert(q && Number.isInteger(input.choice) && q.choices[input.choice],'Elige una respuesta de las visitas de hoy.');
      const c=q.choices[input.choice];
      const answered=s.day===day ? {...s.answers} : {};
      courtAssert(!answered[q.id],'Ya atendiste esta petición.');
      bag=w.openBag(row.game.bag);
      courtAssert(bag.gold>=c.cost,'Te falta oro para responder de esa forma.');
      bag.gold-=c.cost;
      const {percent}=courtChance(w,w.attributesAt(m.hero,w.progressAt(row.game)),c);
      const won=w.personalRoll()*100<percent;
      let [love,fear,story]=won?c.success:c.failure;
      if(!won && love<0)love*=courtRules.fail;
      else if(love>0 && s.love>=courtRules.soft)love=Math.ceil(love/2);
      setProfile(s.love+love,s.fear+fear,true);
      s.own=now;s.day=day;
      answered[q.id]={won,story,answer:c.label,cost:c.cost,percent};
      s.answers=answered;
      break;
    }
    case 'invite':
    case 'withdraw':
      courtAssert(m===h.ruler && target && target!==m && !target.state.family,'Solo el líder puede invitar a otro miembro de la casa.');
      target.state.invited=input.op==='invite';
      break;
    case 'accept':
    case 'decline':{
      courtAssert(s.invited && !s.family && h.ruler?.row && h.ruler!==m,'Esta invitación ya no está disponible.');
      delete s.invited;
      if(input.op==='accept'){
        const {love,fear,last,penalty,fade}=h.ruler.state;
        Object.assign(s,{family:now,love,fear,last,penalty,fade});
      }
      break;
    }
    case 'coup':{
      const bid=courtSupport(h,m);
      courtAssert(bid,'Los líderes y su familia real no pueden solicitar un golpe de Estado.');
      courtAssert(input.confirm===true && input.support===bid.support,'Revisa el apoyo del pueblo antes de confirmar.');
      const war=bid.eligible && bid.support>0;
      if(!war){s.traitor=true;s.love=courtClamp(s.love-30);}
      s.event={time:now,war,support:bid.support};
      break;
    }
    case 'adjust':
      courtAssert(staff && [input.love*2,input.fear].every(Number.isInteger) && input.love===courtClamp(input.love) &&
        input.fear===courtClamp(input.fear,0),'Solo Dioses puede ajustar esos valores dentro de sus límites.');
      setProfile(input.love,input.fear);
      if(input.clearTraitor===true)delete s.traitor;
      if(input.archive===true)delete s.event;
      break;
    default:throw new PlayerError('Acción de reputación desconocida.');
  }
  courtScore(h);
  if(h.ruler.row)delete h.village.seat;
  else h.village.seat=h.ruler.state.love;
  // Una sola revisión por cuenta reúne los consumos de la casa y el estado político.
  for(const k of h.members.filter(k=>k.row)){
    const p=k.row;
    const game={...(changes.get(p.id)?.game||p.game),civic:{...k.state,revolt:h.revolt,village:h.village}};
    if(k===m && villageChange)Object.assign(game,villageChange);
    if(k===m && bag)game.bag=bag;
    changes.set(p.id,{...p,game,revision:p.revision+1});
  }
  return [...changes.values()];
}

'use strict';

// Crónicas. De cada salida terminada sale un relato por héroe, con sus propios datos.
// Aquí solo se reúnen los hechos; el servidor se los pasa a la IA que escribe.
// Quién asaltó a un grupo no aparece nunca en lo que leen los demás.
const chronicleKinds={mision:'Misiones',jefe:'Jefes',torneo:'Torneos',saqueo:'Saqueos',guerra:'Guerras',evento:'Eventos'};
const chronicleThreat={facil:'un peligro menor',media:'un peligro serio',normal:'un enemigo duro',dificil:'un enemigo mucho más fuerte de lo habitual',mortal:'un enemigo del que casi nadie vuelve'};
const chronicleClip=(text,max)=>{
  const clean=String(text||'').replace(/\s+/g,' ').trim();
  if(clean.length<=max)return clean;
  const cut=clean.slice(0,max), dot=Math.max(cut.lastIndexOf('. '),cut.lastIndexOf('; '));
  return dot>max/2?cut.slice(0,dot+1):cut.slice(0,cut.lastIndexOf(' '))+'…';
};
const chronicleTally=names=>[...(names||[]).reduce((map,name)=>map.set(name,(map.get(name)||0)+1),new Map())].map(([name,n])=>recruitLabelOf(name,n));
const recruitLabelOf=(name,n)=>number.format(n)+' '+(isRecruit(name)?recruitWord(name,n):n===1?name.toLowerCase():'× '+name.toLowerCase());
const chronicleWords={arqueros:['arquero','arqueros'],infanteria:['soldado de infantería','soldados de infantería'],caballeria:['jinete','jinetes'],barril:['barril de fuego valyrio','barriles de fuego valyrio'],
  catapulta:['catapulta','catapultas'],escorpion:['escorpión','escorpiones'],ariete:['ariete','arietes'],trebuquete:['trebuquete','trebuquetes'],barco:['barco','barcos'],galeon:['galeón de guerra','galeones de guerra'],destructor:['destructor','destructores']};
const chronicleArmy=units=>chronicleJoin(Object.entries(chronicleWords).filter(([id])=>units?.[id]>0).map(([id,[one,many]])=>number.format(units[id])+' '+(units[id]===1?one:many)));
const chronicleJoin=list=>list.length>1?list.slice(0,-1).join(', ')+' y '+list.at(-1):list[0]||'';
const chronicleSheet=id=>{
  const hero=findHero(id), info=Object.fromEntries(hero.info||[]);
  return {hero,info,woman:/^f/i.test(info['Género']||'')};
};
// Lo que llevó un héroe: del plan de la salida o, si ya no está, del informe de su regreso.
function chronicleForce({hero,receipt,raid,game}){
  const kit=raid?.kits?.[hero], soldiers={...(kit?.troops||{})}, news=receipt.beastNews||[];
  if(!kit)for(const [id,n] of Object.entries(receipt.declared||{}))soldiers[id]=n;
  const units=kit?{...kit.troops,...kit.siege,...kit.ships}:{...soldiers};
  delete units.suministros;
  const stable=kit?stableOf(hero,game):[];
  const beasts=kit?kitBeasts(kit).map(id=>stable.find(entry=>entry.id===id)).filter(Boolean):news.filter(b=>!b.count);
  const recruits=kit?Object.entries(kit.recruits||{}).map(([id,n])=>[stable.find(entry=>entry.id===id)?.species,n]).filter(([species,n])=>species && n>0):news.filter(b=>b.count).map(b=>[b.species,b.count]);
  const beastNames=beasts.map(b=>(b.name===b.species?'un ejemplar de '+b.species.toLowerCase():chronicleClip(b.name,40)+' ('+b.species.toLowerCase()+')')+(isRidden(b.species)?', su montura':''));
  const men=armyUnits.troops.filter(unit=>unit.id!=='suministros').reduce((sum,unit)=>sum+(units[unit.id]||0),0);
  return {units:chronicleArmy(units),men,beasts:beastNames,recruits:recruits.map(([species,n])=>recruitLabelOf(species,n))};
}
const chronicleLost=receipt=>{
  const lost={...(receipt.losses||{})};
  delete lost.suministros;
  return {text:chronicleArmy(lost),men:armyUnits.troops.reduce((sum,unit)=>sum+(lost[unit.id]||0),0)};
};
const chronicleFate={victoria:'volvió en pie',derrota:'sobrevivió a la derrota',retirada:'ordenó la retirada a tiempo y salió con vida',
  caida:'cayó malherido y lo sacaron de allí; sigue vivo',salvado:'cayó, y el Beso de fuego lo levantó de nuevo'};
function chroniclePlace(receipt,raid){
  const byName=list=>list.find(item=>item.name===receipt.destination);
  if(receipt.kind==='tournament')return {kind:'torneo',name:receipt.destination,story:'Un torneo en '+receipt.destination+', ante el público y los señores del reino.'};
  if(receipt.kind==='defense'){
    const site=raiderSites.find(item=>item.id===raid?.mission)||byName(raiderSites);
    return {kind:'saqueo',name:receipt.destination,story:'Unos saqueadores atacaban una aldea de la Casa '+receipt.house+'. '+(site?.story||'')};
  }
  if(receipt.kind==='ambush')return {kind:'saqueo',name:raid?.near||receipt.destination,story:'Un asalto en el camino.'};
  const boss=receipt.kind==='boss' && (bossById(raid?.mission)||byName(bosses));
  if(boss)return {kind:'jefe',name:boss.name,story:'Una bestia única: '+boss.name+'. «'+boss.title+'». '+boss.intro};
  const mission=missionById(raid?.mission)||byName(missions);
  return {kind:'mision',name:receipt.destination,story:mission?'«'+mission.title+'». '+mission.intro+(mission.ship?' Se llega por mar.':''):''};
}
function chronicleResult(receipt){
  const ratio=receipt.power && receipt.need?receipt.power/receipt.need:null;
  if(receipt.outcome==='tarde')return 'No llegaron a tiempo: el grupo ya había entrado en su casa. No hubo pelea y volvieron con las manos vacías.';
  if(receipt.won)return 'Victoria'+(ratio==null?'.':ratio>=1.5?' clara: eran muy superiores.':ratio>=1?' peleada.':' contra todo pronóstico: eran más débiles que el enemigo.');
  return 'Derrota'+(ratio==null?'.':ratio>=1?', aunque tenían fuerza de sobra.':ratio>=.6?' después de pelear casi de igual a igual.':': el enemigo los superaba desde el principio.');
}
// entries: [{hero, receipt, raid, game}], todos de la misma salida y con el estado anterior a cobrarla.
function chroniclesOf(entries){
  const alive=entries.filter(entry=>findHero(entry.hero) && entry.receipt?.awards?.length);
  if(!alive.length)return [];
  const raid=alive.find(entry=>entry.raid)?.raid||null, first=alive[0].receipt;
  const leader=raid?raidLeader(raid):first.awards[0].hero;
  const place=chroniclePlace(first,raid), duel=place.kind==='torneo', ambush=first.kind==='ambush', result=chronicleResult(first);
  const ordered=[...alive].sort((a,b)=>(b.hero===leader)-(a.hero===leader)), away=entries.filter(entry=>findHero(entry.hero) && !alive.includes(entry));
  const groups=raid?.power?.trip?.groups;
  return ordered.map((entry,at)=>{
    const ord=raid?Math.max(0,raid.heroes.indexOf(entry.hero)):at;
    const {receipt,hero:id}=entry, {hero,info,woman}=chronicleSheet(id), force=chronicleForce(entry), lost=chronicleLost(receipt);
    const captain=!!receipt.captain, mine=receipt.awards.find(a=>a.hero===id)||receipt.awards[0], house=heroHouseOf(id);
    const robbed=receipt.ambush, outcome=mine.outcome||receipt.outcome;
    const beasts=chronicleTally(receipt.beasts), gear=[...(receipt.gear||[]).reduce((map,name)=>map.set(name,(map.get(name)||0)+1),new Map())].map(([name,n])=>n>1?number.format(n)+' '+name.toLowerCase().replace(/^(arma|armadura) /,'$1s '):name.toLowerCase());
    const relic=receipt.relics?.includes(id), prize=receipt.prize?chronicleJoin(String(receipt.prize).split(', ').map(text=>missions.find(m=>m.prize?.name===text.split(' · ')[0])?.prize.tale).filter(Boolean)):'';
    const loot=[relic?'el corazón del Wyrm':'',prize,receipt.gold>0?number.format(receipt.gold)+' de oro':'',...gear,...beasts,receipt.material && receipt.amount?number.format(receipt.amount)+' de '+String(receipt.material).toLowerCase():''].filter(Boolean);
    const shared=['Lugar: '+(place.kind==='jefe'?'la guarida de '+place.name:place.name)+'.','Encargo: '+chronicleClip(place.story,520),raid?.difficulty && !duel && !ambush?'Se enfrentaban a '+(chronicleThreat[raid.difficulty]||chronicleThreat.normal)+'.':'','Resultado: '+result];
    if(ambush){
      shared.push('Los hombres de '+hero.name+' salieron sin estandarte a robar a un grupo de la Casa '+receipt.prey.house+' que dirigía '+(findHero(receipt.prey.leader)?.name||'un héroe de esa casa')+' y volvía de '+receipt.prey.from+'.',
        'Nadie debe saber quién los atacó.',raid?.near?'Los alcanzaron cerca de '+raid.near+'.':'');
      if(receipt.won && !loot.length)shared.push('El grupo volvía con las manos vacías: no había nada que robar.');
    }
    if(duel)shared.push('Fue una justa y un duelo, uno contra uno. El rival no tiene nombre conocido.','No fue ningún ejército: solo '+hero.name+'.');
    const others=[...ordered,...away].filter(other=>other!==entry).map(other=>{
      const sheet=chronicleSheet(other.hero), theirs=chronicleForce({...other,receipt:other.receipt||{}}), sent=!!(other.receipt?.captain ?? raid?.kits?.[other.hero]?.captain);
      const award=receipt.awards.find(a=>a.hero===other.hero);
      return '- '+sheet.hero.name+' ('+(sheet.woman?'mujer':'hombre')+', '+classText(sheet.hero).toLowerCase()+', Casa '+heroHouseOf(other.hero)+'): '+
        (sent?'no fue; mandó a un capitán de su casa'+(theirs.beasts.length?' con '+chronicleJoin(theirs.beasts):'')+'.':(theirs.beasts.length?'iba con '+chronicleJoin(theirs.beasts)+'. ':'')+'Al final '+(chronicleFate[award?.outcome]||'volvió a casa')+'.')+(theirs.units?' Aportó '+theirs.units+'.':'');
    });
    // Compañeros que no tienen relato propio en esta tanda.
    for(const award of receipt.awards)if(!entries.some(e=>e.hero===award.hero) && findHero(award.hero))others.push('- '+findHero(award.hero).name+' (Casa '+heroHouseOf(award.hero)+').');
    const own=[
      hero.name+(hero.epithet?', «'+hero.epithet+'»':'')+'. '+(woman?'Mujer':'Hombre')+', '+(info.Edad||'edad desconocida')+', '+classText(hero).toLowerCase()+' de la Casa '+house+'. '+(titleOf(hero.id)?'Título: '+titleOf(hero.id)+'. ':'')+(info.Cargo?info.Cargo+'.':''),
      'Quién es: '+chronicleClip((hero.about||[]).join(' '),560),
      'Cómo pelea: '+chronicleClip((hero.fight||[]).join(' '),260),
      'Punto débil: '+chronicleClip(hero.weak,200),
      hero.skill?.length?'Habilidad: '+chronicleClip(hero.skill.join('. '),360):'',
      hero.gear?.length?'Armas: '+chronicleClip(hero.gear.map(item=>item.join(', ')).join(' '),420):''
    ];
    if(captain)own.unshift('ATENCIÓN: '+hero.name+' no estuvo allí. Se quedó en su tierra y mandó a un capitán de su casa, sin nombre conocido. El relato sigue a ese capitán. '+hero.name+' solo puede aparecer al principio, dando la orden.');
    const deeds=[];
    if(!duel){
      deeds.push(force.units?'Llevó '+force.units+'.':'No llevó ejército.');
      if(force.beasts.length)deeds.push('Bestias que lo acompañaron: '+chronicleJoin(force.beasts)+'.');
      if(force.recruits.length)deeds.push('En sus filas iban '+chronicleJoin(force.recruits)+'.');
      if(outcome!=='tarde')deeds.push(lost.text?'Bajas propias: '+lost.text+'.':'No perdió a nadie.');
    }
    if(!captain && outcome!=='tarde')deeds.push('Al terminar: '+(duel?receipt.won?'ganó el torneo.':'perdió, dolorido pero sin heridas graves.':(chronicleFate[outcome]||'volvió con vida')+'.'));
    if(receipt.lost?.length)deeds.push('Perdió allí su equipo: '+chronicleJoin(receipt.lost.map(name=>name.toLowerCase()))+'.');
    if(groups){
      const mates=roadMates(raid,id).filter(other=>other!==id).map(other=>findHero(other)?.name).filter(Boolean);
      shared.push('Los héroes salieron de reinos distintos y llegaron todos a la vez.');
      deeds.push('Salió de '+landName(tripFor(raid.power.trip,id).realm)+' y volvió allí '+(mates.length?'con '+chronicleJoin(mates):'por su cuenta, sin los demás héroes')+'.');
    }
    if(robbed)deeds.push((robbed.sea?'En el mar, de vuelta, los atacó una flota':'En el camino de vuelta los asaltaron')+(robbed.near?' cerca de '+robbed.near:'')+(robbed.sea?' sin estandarte':' unos hombres sin estandarte')+(robbed.realm?(robbed.sea?', salida de ':', salidos de ')+robbed.realm:'')+'. '+
      (robbed.won?robbed.empty?'Los vencieron, pero no llevaban nada que robar.':'Los vencieron y les quitaron todo el botín.':'Los rechazaron y conservaron lo que traían.')+' No se sabe quién los mandó: no nombres ni insinúes ninguna casa.');
    if(receipt.kind==='defense')deeds.push(receipt.won?'La aldea quedó a salvo.':'La aldea sigue en peligro.');
    deeds.push(loot.length?'Volvió con '+chronicleJoin(loot)+'.':receipt.won && !robbed?.won && !ambush?'No trajo botín.':'Volvió sin botín.');
    if(receipt.relics?.length && !relic)deeds.push('El corazón del Wyrm se lo llevó '+chronicleJoin(receipt.relics.map(other=>findHero(other)?.name).filter(Boolean))+'.');
    if(duel && receipt.gold<0)deeds.push('Las curas le costaron '+number.format(-receipt.gold)+' de oro.');
    const who=captain?'Un capitán de '+hero.name:hero.name, verb=receipt.won?'venció':receipt.outcome==='tarde'?'llegó tarde':'perdió';
    const where=ambush?'en el asalto al grupo de la Casa '+receipt.prey.house:duel?'en el torneo de '+place.name:place.kind==='jefe'?(receipt.won?'a ':'contra ')+place.name:receipt.kind==='defense'?'contra los saqueadores en '+place.name:'en '+place.name;
    const plain=who+' '+verb+' '+where+'.'+(lost.men?' Perdió '+number.format(lost.men)+' hombres.':'')+(robbed?.won && !robbed.empty?' Al volver, unos desconocidos les robaron todo.':loot.length?' Volvió con '+chronicleJoin(loot)+'.':'');
    const word=receipt.outcome==='tarde'?'Llegaron tarde':receipt.won?'Victoria':outcome==='retirada'?'Retirada':'Derrota';
    const line=[word,relic?'Corazón del Wyrm':'',captain?'Fue su capitán':'',receipt.gold>0?'+'+number.format(receipt.gold)+' de oro':receipt.gold<0?'−'+number.format(-receipt.gold)+' de oro en curas':'',...beasts,lost.men?number.format(lost.men)+' bajas':'',robbed?.won?'Asaltados al volver':''].filter(Boolean).join(' · ');
    return {hero:id,house,kind:place.kind,place:place.name,won:!!receipt.won,secret:ambush,ord,captain,name:hero.name,
      others:[...ordered,...away].filter(other=>other!==entry).map(other=>findHero(other.hero).name),hidden:!!robbed,line,plain,
      facts:['HECHOS',...shared.filter(Boolean),others.length?'Con él iban:\n'+others.join('\n'):duel||ambush?'':'No lo acompañó ningún otro héroe.','',
        'PROTAGONISTA',...own.filter(Boolean),'','LO QUE LE PASÓ AL PROTAGONISTA',...deeds].filter((text,i,list)=>text || list[i-1]).join('\n')};
  });
}
// Fecha aproximada de la última salida de una cuenta, para las que terminaron antes de que hubiera crónicas.
function chronicleTime(game){
  const receipt=game?.receipt, byName=list=>list.find(item=>item.name===receipt?.destination)?.id;
  const at=receipt?.time||(receipt?.kind==='tournament'?game.tournamentsAt?.[receipt.venue]:receipt?.kind==='boss'?game.bossesAt?.[byName(bosses)]:game?.missionsAt?.[byName(missions)]);
  return Number.isFinite(at)?Math.min(at,Date.now()):Date.now();
}

// La edición descargable mantiene su propio registro. La web nunca toma una reserva local.

export { setGift, missionById, PlayerError, ensurePlayer, newJourney, marketActions, partyActions, civicChanges, world, partyChanges, civicRevolts, forge, marketOrder, movePlayer, houseStock, partyView, civicView, marketFor, sessionMessage, staleMessage, usedMessage, armyUnits, recruitNames, withMarches, marchTick, committedUnits, findHero, realmData, chroniclesOf, chronicleTime, stableRecruits, recruitRoom };
