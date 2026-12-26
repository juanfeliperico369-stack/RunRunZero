/* ===== (3.0) CAMPAÑA · EL TABLERO DE ORBE · 10 temporadas × 10 niveles =====
   Empiezas en el puesto 101 (todavía no existes) y cada nivel sube un puesto hasta el Número Uno.
   Regla del autor: nada de lo que se vende es exclusivo de compra. Al terminar el nivel 100 el jugador tiene TODO.
   tools/campana.mjs comprueba esa regla en cada compilación. */
const CANAL = 'web';   /* build.mjs lo cambia: 'web' (gratis y abierto) · 'movil' (Play Store e iOS) · 'pago' (tiendas de PC, sin anuncios) */

/* ---- objetos nuevos: también se ganan jugando ---- */
COS.casco.push(
  { id: 'h6', name: 'Barco de papel', c: '#e8e4c4', hs: 'barco', p: 900 }, { id: 'h7', name: 'Cresta punk', c: '#111418', hs: 'cresta', p: 1300 },
  { id: 'h8', name: 'Buzón andante', c: '#c0191c', hs: 'buzon', p: 1700 }, { id: 'h9', name: 'Orejas de gata', c: '#3a3a46', hs: 'orejas', p: 1500 },
  { id: 'h10', name: 'Piña madura', c: '#e0a82e', hs: 'pina', p: 2100 }, { id: 'h11', name: 'Hélice loca', c: '#39c8ff', hs: 'helice', p: 2400 },
  { id: 'h12', name: 'Sombrero de ala', c: '#4a2e12', hs: 'ala', p: 2600 }, { id: 'h13', name: 'Astronauta', c: '#f2f2f2', hs: 'astro', p: 3600 },
  { id: 'h14', name: 'Cuernos de tinta', c: '#2b2b33', hs: 'cuernos', p: 3200 }, { id: 'h15', name: 'Corona del Tablero', c: '#ffc23a', hs: 'corona', p: 9000, e: 1 });
COS.ropa.push(
  { id: 'r9', name: 'Rayas de imprenta', a: '#f3efe0', b: '#111418', p: 800 }, { id: 'r10', name: 'Overol de taller', a: '#1d4e79', b: '#1d4e79', p: 1000 },
  { id: 'r11', name: 'Limonada', a: '#ffe34d', b: '#2dbd5a', p: 1300 }, { id: 'r12', name: 'Turno de noche', a: '#22242a', b: '#0b1d27', p: 1500 },
  { id: 'r13', name: 'Plano azul', a: '#1746a2', b: '#dfe9ff', p: 2200 }, { id: 'r14', name: 'Magenta de prueba', a: '#ff2fb3', b: '#22242a', p: 2000 },
  { id: 'r15', name: 'Tinta derramada', a: '#2b2b33', b: '#5c6068', p: 2800 }, { id: 'r16', name: 'Traje de portada', a: '#ffc23a', b: '#c0191c', p: 5000, e: 1 });
COS.pintura.push(
  { id: 'p9', name: 'Cian de imprenta', c: '#00a7d8', p: 1500 }, { id: 'p10', name: 'Magenta de imprenta', c: '#e5007e', p: 1500 }, { id: 'p11', name: 'Amarillo de imprenta', c: '#ffe600', p: 1500 },
  { id: 'p12', name: 'Gris ceniza', c: '#8a8f96', p: 1200 }, { id: 'p13', name: 'Oro del Tablero', c: '#ffc23a', p: 6000, e: 1 });
COS.estela.push(
  { id: 't5', name: 'Páginas al viento', p: 1800 }, { id: 't6', name: 'Tinta fresca', p: 2200 }, { id: 't7', name: 'Burbujas', p: 2000 }, { id: 't8', name: 'Pétalos', p: 2400 },
  { id: 't9', name: 'Fuego de cola', p: 3500 }, { id: 't10', name: 'Arcoíris', p: 4200 }, { id: 't11', name: 'Rayo amarillo', p: 5000 });
COS.pelo.push(
  { id: 'k8', name: 'Afro menta', hair: 'afro', c: '#2dffb3', p: 900 }, { id: 'k9', name: 'Coleta magenta', hair: 'coleta', c: '#ff2fb3', p: 900 }, { id: 'k10', name: 'Moño de tinta', hair: 'moño', c: '#22242a', p: 700 });
COS.mascota.push(
  { id: 'm4', name: 'Pato Jefe', c: '#f4f1e6', p: 3000 }, { id: 'm5', name: 'Zorro Titular', c: '#e0701e', p: 4000 }, { id: 'm6', name: 'Tortuga Veloz', c: '#3f8a4f', p: 4500 }, { id: 'm7', name: 'Dron de prensa', c: '#5c6068', p: 6500 });
COS.cara = [
  { id: 'f0', name: 'Cara lavada', p: 0 }, { id: 'f1', name: 'Gafas de sol', p: 500, fs: 'gafas', c: '#111418' }, { id: 'f2', name: 'Bufanda roja', p: 700, fs: 'bufanda', c: '#c0191c' },
  { id: 'f3', name: 'Antifaz', p: 1100, fs: 'antifaz', c: '#111418' }, { id: 'f4', name: 'Bigote de editor', p: 1300, fs: 'bigote', c: '#4a3426' }, { id: 'f5', name: 'Gafas de aviador', p: 1800, fs: 'aviador', c: '#ffc23a' },
  { id: 'f6', name: 'Pico de pato', p: 2300, fs: 'pico', c: '#ff8a1e' }, { id: 'f7', name: 'Ojos de neón', p: 4000, fs: 'neon', c: '#2dffb3', e: 1 }];
COS.espalda = [
  { id: 'b0', name: 'Morral EMSAY', p: 0 }, { id: 'b1', name: 'Caja de reparto', p: 900, bs: 'caja', c: '#ff5a2a' }, { id: 'b2', name: 'Bandera de Orbe', p: 1200, bs: 'bandera', c: '#0e6378' },
  { id: 'b3', name: 'Capa de héroe', p: 1900, bs: 'capa', c: '#c0191c' }, { id: 'b4', name: 'Parlante', p: 2500, bs: 'parlante', c: '#22242a' }, { id: 'b5', name: 'Girasol gigante', p: 2700, bs: 'girasol', c: '#ffc23a' },
  { id: 'b6', name: 'Alas de papel', p: 4600, bs: 'alas', c: '#f3efe0' }, { id: 'b7', name: 'Cohete de cartón', p: 5200, bs: 'cohete', c: '#e8e4c4' }];
/* cámaras: otra forma de mirar la misma calle */
COS.camara = [
  { id: 'c0', name: 'Clásica', p: 0 }, { id: 'c1', name: 'A ras del suelo', p: 2000, c: '#ff5a2a' }, { id: 'c2', name: 'Dron', p: 3000, c: '#39c8ff' }, { id: 'c3', name: 'Desde el casco', p: 5000, c: '#ffc23a' }, { id: 'c4', name: 'De película', p: 4000, c: '#a42cff' }];
/* tintas: cada una es una forma de dibujar todo Orbe. k = [borde, grosor, semitono (negativo = cortes de gubia), achurado, niveles, saturación, duotono, rojo que se salva, temblor, grano, descalce, punto] · a = tinta · b = papel */
COS.tinta = [
  { id: 'x0', name: 'La de la temporada', p: 0 },
  { id: 'x1', name: 'Gubia de domingo', p: 1500, c: '#0e6378', k: [1, 1.3, -0.5, 0, 6, 1.12, 0, 0, 1.6, 0.05, 0, 5], a: '#16130f', b: '#f3efe0' },
  { id: 'x2', name: 'Riso de dos tintas', p: 2000, c: '#ff5a2a', k: [0.85, 1.5, 0.55, 0, 4, 1.25, 0.42, 0, 2.4, 0.13, 2.2, 6], a: '#1d3f8f', b: '#ffe9c2' },
  { id: 'x3', name: 'Neón mojado', p: 2500, c: '#a42cff', k: [1, 1.4, 0.2, 0, 5, 1.5, 0, 0, 1.2, 0.04, 1.6, 4], a: '#0b0418', b: '#39c8ff' },
  { id: 'x4', name: 'Grabado', p: 3000, c: '#6b4226', k: [0.9, 1.2, 0, 0.95, 5, 0.75, 0.35, 0, 1.2, 0.07, 0, 5], a: '#2a1a0c', b: '#f6e6c0' },
  { id: 'x5', name: 'Noir en rojo', p: 3500, c: '#c0191c', k: [1, 1.7, -0.6, 0.25, 3, 0, 1, 1, 2, 0.1, 0, 5], a: '#08080a', b: '#f4f1ea' },
  { id: 'x6', name: 'Acuarela', p: 4000, c: '#f4a6c0', k: [0.55, 1.1, 0, 0, 9, 1.18, 0.12, 0, 4.5, 0.1, 0.8, 5], a: '#3b2a4a', b: '#fff6ee' },
  { id: 'x7', name: 'Fanzine de fotocopia', p: 4500, c: '#8a8f96', k: [1, 1.9, 0.85, 0, 3, 0.1, 0.8, 0.5, 3.2, 0.22, 0, 4], a: '#141414', b: '#efe9d8' },
  { id: 'x8', name: 'Plano de invento', p: 5000, c: '#1746a2', k: [1, 1.2, 0, 0.35, 4, 0, 0.92, 0, 1, 0.05, 0, 5], a: '#0d2f7a', b: '#eaf2ff', inv: 1 },
  { id: 'x9', name: 'Tinta Gris', p: 5500, c: '#5c6068', k: [0.95, 1.6, -0.4, 0.5, 4, 0.18, 0.55, 0.6, 3.6, 0.16, 0, 6], a: '#1c1d22', b: '#c9ccd2' },
  { id: 'x10', name: 'Portada de oro', p: 9000, c: '#ffc23a', k: [1, 1.6, -0.5, 0.1, 6, 1.35, 0, 0, 1.8, 0.05, 1, 5], a: '#2a1505', b: '#ffe9a8' },
  /* pixel art: pix = 1 a color con tramado, 2 cuatro tonos; k conserva los valores del dibujo por si se usa en otra parte */
  { id: 'x11', name: 'Píxel de barrio', p: 4000, c: '#2dbd5a', pix: 1, k: [1, 1, 0, 0, 6, 1.28, 0, 0, 0, 0, 0, 5], a: '#15130f', b: '#fff6d8' },
  { id: 'x12', name: 'Consola de bolsillo', p: 5500, c: '#8bac0f', pix: 2, k: [1, 1, 0, 0, 4, 0, 1, 0, 0, 0, 0, 5], a: '#12331c', b: '#d3e29a' }];
for (const k in COS) for (const c of COS[k]) COSI[c.id] = Object.assign({ cat: k }, c);

/* ---- los diez guías del Tablero (los ocho mentores y dos más) ---- */
const LOCA = { id: 'loca', name: 'Rueda Loca', col: '#ff5a2a', look: { skin: '#e0b089', hair: 'coleta', hc: '#ff2fb3', acc: 'aviador', shirt: '#22242a' } };
const SOMBRA = { id: 'sombra', name: 'La Sombra Gris', col: '#5c6068', look: { skin: '#8a8f96', hair: 'corto', hc: '#3a3d44', acc: 'casco2', shirt: '#45454f', sin: 1 } };
const guiaDe = id => id === 'loca' ? LOCA : id === 'sombra' ? SOMBRA : MENT.find(m => m.id === id);

/* ---- temporadas: comic = viñetas [fondo, quién (o 'tu' o ''), onomatopeya, cartela, globo] ---- */
const TEMP = [
  { t: 'Página en blanco', guia: 'kiko', tinta: 'x1', zs: [0, 1, 2, 4], col: ['#0e6378', '#d9a52f', '#f3efe0'], veh: 'foot',
    comic: [['imprenta', '', '¡CHAC!', 'Orbe, cuatro de la mañana. La rotativa de EMSAY imprime la edición del domingo… en blanco.', ''],
      ['oficina', 'correo', '', 'Doña Correo te mira los tenis antes que la hoja de vida.', 'Las palabras se fueron a rodar. Y tú acabas de pedir trabajo. ¿Sabes correr?'],
      ['tablero', 'tu', '', 'El Tablero de Orbe tiene cien puestos. El tuyo es el ciento uno: todavía no existe.', '']],
    reta: 'Nadie entra al Tablero caminando. Te espero donde se acaba la calle.', gana: 'Eso no fue correr. Eso fue llegar. Ya estás en el Tablero.' },
  { t: 'Correo urgente', guia: 'correo', tinta: 'x2', zs: [1, 0, 4, 9], col: ['#1b4459', '#cf5a2e', '#f3e6c4'],
    comic: [['calle', 'tu', '¡FLAP!', 'Cada entrega leída devuelve una palabra a su página. Cada entrega perdida deja una mancha gris.', ''],
      ['oficina', 'correo', '', 'Ella no levanta la voz. No le hace falta.', 'Conozco todos los buzones de Orbe y ellos me conocen a mí. ¿Y a ti quién te conoce?'],
      ['noche', '', '…', 'Esa noche, un buzón amanece gris por dentro. Nadie oyó nada.', '']],
    reta: 'Treinta años de servicio y ni una carta tarde. Alcánzame, si puedes.', gana: 'Una carta a tiempo vale por dos. Tú vales por tres.' },
  { t: 'La ciudad conversa', guia: 'pati', tinta: 'x3', zs: [10, 7, 10, 3], col: ['#0a3d4a', '#8fb3b0', '#e8e4c4'],
    comic: [['neon', '', '¡ZUUUM!', 'En la Avenida Neón las noticias se cuentan sin frenar.', ''],
      ['neon', 'pati', '', 'La Patinadora habla patinando hacia atrás.', '¿Buscas a Don Gustavo? Pasó hace diez años. Iba sonriendo. Iba en contravía.'],
      ['mapa', '', '', 'En el margen de una página hay un dibujo: una rueda con un ojo. No es un adorno. Es una dirección.', '']],
    reta: 'Háblame mientras derrapas. El que se calla, se cae.', gana: 'Por fin alguien que no interrumpe. Toma: la avenida es tuya.' },
  { t: 'Cuesta arriba', guia: 'tito', tinta: 'x4', zs: [4, 6, 4, 9], col: ['#4a3413', '#c49a2c', '#f6e6c0'],
    comic: [['montana', '', '¡UF!', 'Los cafetales no tienen atajos. Tienen cuestas.', ''],
      ['montana', 'tito', '', 'El Entrenador sube silbando. Eso es lo que más duele.', 'Respira, pedalea, repite. Lo demás es excusa con casco.'],
      ['tinta', '', '', 'Abajo, la mancha gris ya cubre tres barrios. Por donde pasa, los letreros olvidan lo que decían.', '']],
    reta: 'Yo no corro contra ti. Corro contra mi mejor marca.', gana: 'Rompiste mi marca. Llevo años esperando que alguien lo hiciera.' },
  { t: 'Todo en rojo', guia: 'freno', tinta: 'x5', zs: [5, 3, 5, 7], col: ['#08080a', '#c0191c', '#f4f1ea'],
    comic: [['semaforo', '', '¡CLIC!', 'Todos los semáforos de Orbe se ponen en rojo a la vez. En el asfalto, alguien pintó baches falsos con tiza negra.', ''],
      ['calle', 'freno', '', 'La Maestra Freno cruza los brazos.', 'Acelerar lo hace cualquiera. Muéstrame que sabes parar.'],
      ['noche', 'sombra', '', 'Al fondo de la calle hay un repartidor gris. Lleva tu casco. Lleva tu morral. No lleva cara.', '']],
    reta: 'Si llegas sin frenar, pierdes. Si frenas de más, también.', gana: 'Frenaste a tiempo. Eso también es ganar.' },
  { t: 'Baranda en blanco', guia: 'ollie', tinta: 'x6', zs: [1, 2, 1, 8], col: ['#7c2a22', '#e3b98f', '#f8ebca'],
    comic: [['sakura', '', '¡SHHHK!', 'En el Barrio Sakura las barandas se leen con las ruedas.', ''],
      ['muro', 'ollie', '', 'Ollie señala una pared sin color.', '¿Ves ese muro gris? Ayer era un mural. Píntalo otra vez, pero rodando.'],
      ['sakura', 'tu', '¡PLAF!', 'Truco a truco, el color vuelve. La mancha retrocede un metro por lector.', '']],
    reta: 'Tres trucos llevan mi nombre. Invéntate el cuarto.', gana: 'Ese truco no tenía nombre. Ahora tiene el tuyo.' },
  { t: 'Se compran páginas', guia: 'loca', tinta: 'x7', zs: [8, 3, 7, 8], col: ['#15130f', '#cf5a2e', '#efe9d8'],
    comic: [['tablero', 'tu', '', 'Puesto cuarenta. Ya no eres una cara nueva: eres un problema.', ''],
      ['puente', 'loca', '¡RRRAS!', 'Rueda Loca lleva un cajón lleno de páginas arrancadas.', 'Yo también empecé con una página en blanco. Se la vendí al que mejor pagó.'],
      ['tinta', '', '', 'Alguien compra las páginas perdidas para que nadie las lea. Firma con una mancha.', '']],
    reta: 'En el puente solo cabe una leyenda. Y no trae frenos.', gana: 'Toma las páginas. Estaban mejor contigo que en mi cajón.' },
  { t: 'La Carretera de la Nada', guia: 'cometa', tinta: 'x8', zs: [11, 12, 13, 14], col: ['#1d4e79', '#a9c2c4', '#f3efe0'],
    comic: [['plano', '', '', 'Los planos del jetpack están en azul. La ruta, en ninguna parte.', ''],
      ['cielo', 'cometa', '¡FOOSH!', 'La Capitana Cometa aterriza en tu sombra.', 'Desde arriba se entiende: la mancha es un mapa al revés. Y en el centro hay un kilómetro.'],
      ['carretera', 'tu', '', 'Costa, desierto, nieve y lagos. Cuatro mundos entre tú y el Kilómetro Cero.', '']],
    reta: '¿Atajo? Mejor por arriba. ¿Tú por dónde vas?', gana: 'Llegaste por tierra antes que yo por aire. El jetpack es tuyo: a mí ya me dio vértigo.' },
  { t: 'La Tinta Gris', guia: 'sombra', tinta: 'x9', zs: [3, 6, 5, 3], col: ['#1c1d22', '#8a8f96', '#c9ccd2'],
    comic: [['tinta', '', '…', 'La Tinta Gris no es un monstruo. Es todo lo que se escribió y nadie leyó.', ''],
      ['noche', 'sombra', '', 'La sombra habla con tu voz.', 'Corres para llegar primero. ¿Y quién le lee al que llega de último?'],
      ['calle', 'tu', '', 'Las páginas de tu morral brillan. La sombra no puede tocarlas. A ti sí.', '']],
    reta: 'Soy la entrega que no hiciste. Alcánzame.', gana: 'La sombra se detiene, abre el morral y lee. Por primera vez, alguien le entregó algo a ella.' },
  { t: 'Kilómetro Cero', guia: 'gus', tinta: 'x10', zs: [9, 0, 10, 0], col: ['#15130f', '#d9a52f', '#f3dfa5'],
    comic: [['km0', '', '¡RIN!', 'Donde la ciclovía se cruza consigo misma hay una bicicleta antigua, una taza tibia y diez puestos por subir.', ''],
      ['km0', 'gus', '', 'Don Gustavo no parece perdido. Parece ocupado.', 'No me perdí. Salí a entregar la última edición y descubrí que siempre falta una puerta.'],
      ['tablero', '', '', 'El Número Uno lleva diez años igual. No es una persona. Es una silla vacía.', '']],
    reta: 'La revista nunca fue mía. Es de quien la reparte. ¿Una última vuelta?', gana: 'Número Uno. Ahora viene lo difícil: enseñarle a alguien.' }
];
const FINAL = [['imprenta', '', '¡CHAC, CHAC!', 'La rotativa vuelve a cantar. La portada del domingo trae una foto: la tuya.', ''],
  ['oficina', 'correo', '', 'El escritorio del fondo tiene tu nombre.', 'Lo guardamos diez años. Siéntate… o mejor no. Rueda.'],
  ['calle', 'gus', '¡RIN!', 'Don Gustavo dobla la esquina de un carril lejano. No se despide: deja el timbre sonando.', ''],
  ['puerta', '', '¡TOC, TOC!', 'A las cuatro de la mañana tocan a la puerta. Alguien con tenis y ganas pide trabajo. Le miras los tenis antes que la hoja de vida y preguntas: ¿sabes correr?', '']];

/* ---- los cien titulares ---- */
const TIT = [
  ['Primer turno', 'El morral pesa', 'Buenos días, perros', 'Café de las cuatro', 'La calle no espera', 'Lluvia sin paraguas', 'Vecinos en la ventana', 'Atajo por el parque', 'Última hora', 'Kiko no frena'],
  ['Sello rojo', 'Cartas de amor, urgentes', 'El buzón que muerde', 'Dos direcciones iguales', 'Remitente desconocido', 'Mañana de facturas', 'Postal desde el Malecón', 'Paquete que hace tictac', 'Devuélvase al remitente', 'Treinta años sin retraso'],
  ['Letras de neón', 'Conversación a 40 por hora', 'Noche sin luna', 'El semáforo bailarín', 'Chisme verificado', 'Contravía', 'Derrape con estilo', 'La rueda con ojo', 'Se fue la luz', 'La última palabra'],
  ['Primera cuesta', 'Aguapanela y al ruedo', 'Neblina en el cafetal', 'Bajada sin perdón', 'Tres barrios menos', 'El silbato', 'Cosecha de titulares', 'Piernas de papel', 'La cima miente', 'La marca de Tito'],
  ['Rojo a la vez', 'Tiza negra', 'Bache falso, golpe cierto', 'Ámbar eterno', 'La lección del freno', 'Sirena de madrugada', 'Tu casco, en otro', 'Cero infracciones', 'El que no tiene cara', 'Alto total'],
  ['Pared sin color', 'Pétalos en la vía', 'Leer con las ruedas', 'Baranda larga', 'El truco sin nombre', 'Mural a contrarreloj', 'Té y raspones', 'Barrio de papel', 'Un metro por lector', 'Firma de Ollie'],
  ['Puesto cuarenta', 'Se busca: tú', 'Negocio sucio, tinta limpia', 'Fotocopia de la fotocopia', 'La libreta de Rueda Loca', 'Puente con peaje', 'Codos afuera', 'El mejor postor', 'Cajón con llave', 'Una sola leyenda'],
  ['Kilómetros de nada', 'Sal en los frenos', 'Espejismo con wifi', 'La gasolinera cerrada', 'Hielo en la vía', 'Nieve de noche', 'Tronco caído', 'Agua quieta', 'Cuatro mundos', 'Cielo contra tierra'],
  ['Nadie lee esto', 'Borrador', 'Fe de erratas', 'Letra pequeña', 'Edición sin lectores', 'Página arrancada', 'Tu propia voz', 'Lo que no entregaste', 'Punto y seguido', 'La sombra lee'],
  ['La taza tibia', 'Diez puestos', 'Una bicicleta antigua', 'Los guías miran', 'La silla vacía', 'Ensayo general', 'Víspera', 'La portada en blanco', 'Antes del amanecer', 'Número Uno']
];
/* giros: cambian la partida. ll lluvia · no noche · ni niebla · ev evento · pr vehículo prestado (se prueba antes de tenerlo) */
const GIRO = {
  2: { ev: 'carnaval' }, 4: { no: 1 }, 6: { ll: 1 }, 8: { ev: 'cometas' }, 9: { pr: 'scooter' },
  11: { ev: 'correo' }, 14: { ni: 1 }, 16: { pr: 'trike' }, 18: { ll: 1 }, 19: { ev: 'dominical' },
  23: { no: 1 }, 25: { pr: 'inline' }, 27: { ev: 'carnaval' }, 29: { no: 1, ni: 1 }, 32: { ev: 'maraton' }, 33: { ni: 1 }, 34: { pr: 'long' }, 36: { ev: 'maraton' }, 38: { ll: 1 },
  43: { pr: 'escooter' }, 44: { ll: 1 }, 46: { no: 1, pr: 'moto' }, 49: { no: 1, ni: 1 }, 52: { ev: 'cometas' }, 54: { pr: 'skate' }, 56: { ev: 'carnaval' }, 58: { ev: 'libro' },
  62: { no: 1 }, 64: { pr: 'uni' }, 66: { ll: 1 }, 68: { ev: 'pulgas' }, 69: { no: 1, ll: 1 }, 72: { ll: 1 }, 74: { pr: 'auto' }, 75: { ni: 1 }, 76: { no: 1 }, 79: { pr: 'ebike' },
  81: { ni: 1 }, 83: { no: 1 }, 85: { ni: 1, ll: 1 }, 86: { pr: 'foot' }, 88: { no: 1, ni: 1 }, 91: { ev: 'dominical' }, 93: { pr: 'bike' }, 94: { ev: 'maraton' }, 96: { pr: 'jetpack' }, 97: { no: 1 }, 98: { ll: 1, no: 1 }, 99: { ev: 'cometas' }
};
const GIROT = { ll: '☂ Lluvia', no: '☾ Noche', ni: '≋ Niebla', pr: '⇄ Vehículo prestado' };
/* metas: [base, crecimiento por nivel, redondeo, tope]. run = dentro de una sola partida; las demás se suman entre intentos */
const META = {
  dist: [250, 36, 50, 3800], coins: [30, 7, 5, 700], jumps: [8, 1.4, 1, 150], ducks: [2, 0.28, 1, 30], gifts: [1, 0.07, 1, 8], powers: [1, 0.14, 1, 15], tricks: [3, 0.6, 1, 60], score: [900, 260, 100, 27000],
  clean: [180, 15, 10, 1700], trucks: [1, 0.08, 1, 9], deliv: [4, 0.8, 1, 80], perf: [2, 0.42, 1, 42], near: [3, 0.42, 1, 45], civic: [1, 0.07, 1, 8], grind: [20, 3.2, 5, 330], duels: [1, 0.05, 1, 6], dstreak: [3, 0.09, 1, 12]
};
const MIC2 = { coins: 'moneda', perf: 'diana' };
const MICO = { dist: '↦', coins: '◉', jumps: '⤒', ducks: '⤓', gifts: '🎁', powers: '∩', tricks: '✪', score: '★', clean: '♥', trucks: '🚚', deliv: '✉', perf: '✓', near: '≈', civic: '🚦', grind: '═', duels: '🏁', dstreak: '🔥', guia: '👑' };
/* cada temporada tiene su carácter: qué tipo de problemas pone */
const PROB = [
  ['dist', 'coins', 'jumps', 'deliv', 'ducks'], ['deliv', 'perf', 'dstreak', 'gifts', 'dist'], ['near', 'tricks', 'coins', 'powers', 'score'], ['clean', 'dist', 'ducks', 'trucks', 'jumps'], ['civic', 'clean', 'perf', 'near', 'dist'],
  ['grind', 'tricks', 'score', 'jumps', 'gifts'], ['duels', 'near', 'deliv', 'trucks', 'score'], ['dist', 'powers', 'clean', 'coins', 'tricks'], ['clean', 'dstreak', 'perf', 'civic', 'dist'], ['score', 'deliv', 'grind', 'duels', 'clean']];
const metaN = (k, n) => { const m = META[k]; return Math.min(m[3], Math.round((m[0] + m[1] * (n - 1)) / m[2]) * m[2]); };
const NIV = [];
for (let n = 1; n <= 100; n++) {
  const s = Math.floor((n - 1) / 10), i = (n - 1) % 10, P = PROB[s], boss = i === 9, giro = GIRO[n] || {};
  const ks = boss ? ['guia'].concat(P.filter(k => k !== 'duels').slice(0, 2)) : [P[i % 5], P[(i + 1 + Math.floor(i / 5)) % 5], P[(i + 3) % 5]].filter((k, j, a) => a.indexOf(k) === j);
  while (ks.length < 3) { const k = P.find(x => !ks.includes(x)); ks.push(k); }
  NIV[n] = { n, s, i, t: TIT[s][i], boss, giro, zs: TEMP[s].zs.slice(i % 4).concat(TEMP[s].zs.slice(0, i % 4)).filter((z, j, a) => a.indexOf(z) === j),
    p: ks.map(k => k === 'guia' ? { k, n: 600 + s * 130 } : { k, n: metaN(k, boss ? Math.ceil(n * 0.7) : n), run: k === 'dist' || k === 'score' || k === 'clean' || k === 'dstreak' ? 1 : 0 }) };
}
/* ---- premios: todo el catálogo queda repartido en los cien niveles ---- */
const REW = Array.from({ length: 101 }, () => []);
{
  const VN = { quad: 3, inline: 7, skate: 12, long: 17, scooter: 22, uni: 27, bike: 32, trike: 37, ebike: 43, escooter: 48, euc: 53, moped: 59, moto: 65, auto: 72, camion: 78, jetpack: 80 };
  for (const v in VN) REW[VN[v]].push({ v });
  TEMP.forEach((T, s) => REW[(s + 1) * 10].push({ c: T.tinta }));
  for (const [c, n] of [['c1', 15], ['c4', 35], ['c2', 55], ['c3', 75], ['h15', 100], ['r16', 100], ['p13', 95], ['h14', 90], ['m7', 85], ['m1', 14], ['m2', 36], ['m4', 51], ['m5', 66], ['m3', 73], ['m6', 86]]) REW[n].push({ c });
  const puestos = new Set(REW.flat().map(r => r.c)), resto = Object.values(COSI).filter(c => (c.p || c.st || c.ach) && !puestos.has(c.id)).sort((a, b) => (a.p || a.st * 400 || 1600) - (b.p || b.st * 400 || 1600));
  const libres = []; for (let n = 1; n <= 99; n++) if (!REW[n].length) libres.push(n); for (let n = 1; n <= 99; n++) if (REW[n].length && n % 10) libres.push(n);
  const sitio = libres.slice(0, resto.length).sort((a, b) => a - b); resto.forEach((c, i) => REW[sitio[i] || 1 + (i * 7) % 99].push({ c: c.id }));
}
const rewCoins = n => 80 + n * 12;
const rewTxt = r => r.v ? VEHI[r.v].name : COSI[r.c].name;
const puesto = n => 101 - n;   /* al terminar el nivel n quedas en este puesto del Tablero */
