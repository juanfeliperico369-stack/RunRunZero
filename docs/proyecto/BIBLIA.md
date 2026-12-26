# Run Scooter · Biblia del proyecto

> Documento maestro del videojuego, versión **3.2.1** (26‑dic‑2026). Reúne la visión, el mundo, las reglas, el arte, la técnica,
> la publicación y la historia del proyecto, para el autor, para quien se sume y para la IA que tome el relevo.
> © 2026 el autor (cuenta de GitHub `juanfeliperico369-stack`). Todos los derechos reservados: ver `AVISO-LEGAL.md`.

## 1. Visión
**Run Scooter** es un corredor sin fin en 3D por la ciclovía de **Orbe**, «la ciudad donde caben todas las ciudades». Corres
para **EMSAY**, la editorial del momento, que necesita repartir revistas, periódicos, correo y pósters con «las nuevas nuevas»
de la semana.

- **La frase:** *«¡Reparte las nuevas nuevas!»*.
- **Los cuatro pilares:**
  1. **Ritmo de ciclovía.** Velocidad, carriles con tráfico real y decisiones rápidas: saltar, agacharse, cambiar de carril,
     frenar, impulsar o entregar.
  2. **Revista viva.** Todo se ve como una edición impresa de EMSAY, con portada, páginas de colores y titulares. Cada barrio
     es una «edición».
  3. **Ciudad con lógica.** Los obstáculos tienen sentido según la zona: alcantarillas, andamios, arena de playa, hielo en el
     nevado. Hay semáforos, policía y perros.
  4. **Para todos y sin internet.** Un solo archivo, liviano, que funciona en teléfonos de gama baja y sin conexión.
- **Público:** de 10 años en adelante, jugadores casuales de Android y web, con foco en Colombia y Latinoamérica.

## 2. Las dos ediciones (desde la 2.6)
Las dos son **el mismo videojuego**: comparten motor, mundo, vehículos y progreso. Tienen **firmas distintas** para instalarse
juntas.

| | Edición Original | Edición Orbe |
|---|---|---|
| Qué es | La idea del autor tal como la dirigió, versión a versión | La propuesta de cómo podría ser mejor el juego |
| Web | `/` | `/orbe/` |
| App Android | `com.juanfeliperico.runscooter` | `com.juanfeliperico.runscooter.orbe` |
| Firma | Llave «Edición Original» | Llave «Edición Orbe» |
| Guardado | `runscooter.v1` | `runscooter.orbe.v1`; la primera vez copia el de la Original |
| Color | Teal y crema de EMSAY | Índigo y magenta neón |
| Exclusivo | — | **Pedidos con destino**, **Mapa de Orbe** y **ancho por vehículo** (2.7) |
| En las dos (2.7) | **Fantasma** de la carrera del día y **postal** para compartir | Lo mismo |

- **Pedidos con destino**, solo en la Edición Orbe:
  - al empezar, EMSAY te da un paquete 📦 para un barrio;
  - en las esquinas, una de las calles suele llevar allá y el cartel la marca con 📦;
  - llegar da 500 puntos más una bonificación por rapidez (6 por cada segundo bajo 120), ◉ 30 y estilo, y llega un pedido
    nuevo.
- **Mapa de Orbe**, solo en la Edición Orbe: una cuadrícula con los 15 barrios. Muestra cuáles descubriste y cuántas veces los
  visitaste, y da ◉ 50 por cada barrio nuevo.
- **Ancho por vehículo** (2.7), solo en la Edición Orbe: cada vehículo choca según su tamaño. A pie, en monociclo y en
  monociclo eléctrico eres angosto (0,27 m de medio ancho); el triciclo de carga (0,44), el auto (0,56) y el camión (0,62)
  ocupan más. La Original conserva el ancho único de 0,32 m. La tabla es `HBW`, en `src/game.js`.
- **El bot busca el destino** (2.7): en la portada y en las pruebas, con un pedido activo, el bot dobla en la esquina que lleva
  al barrio del pedido. Entrega un 41 % más de pedidos por partida (de 1,02 a 1,44 en 80 partidas de 240 s).
- **Fantasma de la carrera del día** (2.7), en las dos ediciones: tu mejor recorrido de hoy corre a tu lado como una silueta
  celeste transparente, y te avisa cuando lo pasas. Se guarda comprimido en el perfil (`ghost`: distancia, carril y altura cada
  0,2 s, hasta 300 s) y se valida al leerlo, así que un guardado importado no puede dañar nada. Cambia cada día.
- **Postal para compartir** (2.7), en las dos ediciones: al terminar, el botón 🖼️ **Postal** crea una imagen de 1080 × 1350
  con tus puntos, distancia, entregas, vehículo y el enlace de tu edición. No lleva datos personales. En Android se comparte
  con el menú del sistema; en la web se comparte o se descarga.
- En el código todo depende de la constante `EDICION`, en `src/ui.js`, que `tools/build.mjs` cambia a `'orbe'` al compilar
  la segunda edición.

## 3. El mundo
### 3.1 Orbe y sus barrios
El recorrido normal pasa por 11 «ediciones» (barrios). En cada esquina puedes doblar hacia otro barrio.

| N.º | Barrio |
|---|---|
| 1 | Portada |
| 2 | Sesión 1 · Escuchar & Oír |
| 3 | Malecón · Edición Playa |
| 4 | Sesión 2 · Oralidad |
| 5 | Finca Cafetera |
| 6 | Sesión 3 · Desentrañar |
| 7 | Bosque Nublado |
| 8 | Tipologías Textuales |
| 9 | Puente sobre el Río |
| 10 | Sesión Final · La Ruta |
| 11 | Edición Neón · Doc Element |

**La Carretera de la nada** (C‑R40), un modo aparte, tiene 4 barrios: Costa, Desierto, Nevado y Bosque de lagos.

- **Categorías de obstáculos:** ciudad (c), naturaleza (n), playa (b), desierto (d), hielo (i) y bosque (f). Cada zona tiene
  sus obstáculos propios. Ejemplos:
  - **ciudad:** huecos, alcantarillas, conos, canecas, bicis parqueadas, contenedores, casetas, andamios;
  - **playa:** arena;
  - **nevado:** hielo, que impide cambiar de carril un momento.

### 3.2 Personajes
- **Tú**, repartidor de EMSAY. Empiezas a pie y subes de rango: Novato, Aprendiz, Ciclista, Rodador, Acróbata, Veloz,
  Experto, Maestro, Élite y Leyenda.
- **Mentores**, cada uno con perfil, retrato, barrio, frase, historia, vehículo favorito y favor pendiente. Enseñan
  habilidades por un favor o pagando:

  | Mentor | Barrio |
  |---|---|
  | Kiko Parkour | Pequeña Lagos |
  | La Patinadora | Avenida Neón |
  | Doña Correo | Centro de Orbe |
  | Entrenador Tito | Sabana Dorada |
  | Maestra Freno | Puente del Río Mundo |
  | Ollie | Barrio Sakura |
  | Don Gustavo | Kilómetro Cero |
  | Capitana Cometa | Puerto Nórdico |

- **Rivales**, repartidores que te pasan y te roban entregas: Rueda Loca, Lu Neón, Tomás Turbo, Sofi Scooter y Nico Manubrio.
- **Policía y perros:** te persiguen si excedes la velocidad o pasas muy rápido junto a un perro.

### 3.3 La historia
- **Más de 110 «páginas perdidas» de EMSAY** (`src/story.js`) se encuentran en la vía y se leen en la sección Páginas.
  Mezclan la vida de Orbe con referencias culturales: Borges, Homero, Austen, Murasaki Shikibu, el Día del Repartidor y
  otros.
  - **Regla técnica:** los índices de páginas `0..112` no cambian, porque los guardados dependen de ellos. Solo se agregan al
    final.
- **Eventos del día** (uno por día de la semana): Edición dominical, Feria del Libro, Maratón de la Ciclovía, Carnaval de las
  Mil Ruedas, Jueves de Correo, Festival de Cometas y Mercado de las Pulgas.
- **Caza de letras:** E‑M‑S‑A‑Y, una palabra por día.

## 4. Cómo se juega
### 4.1 Controles
| Acción | Táctil | Teclado |
|---|---|---|
| Cambiar de carril | Deslizar ← → | ← → o A D |
| Saltar; en el aire, doble salto o truco | Deslizar ↑ | ↑ o W |
| Agacharse; en el aire, caída rápida | Deslizar ↓ | ↓ o S |
| Impulso (gasta aliento o batería) | Botón ⚡ | F o Shift |
| Freno (mantener) | Botón ■ | X |
| Entregar a la izquierda o a la derecha | Botones laterales con aro | Q / E |

- **Ayudas de la 2.6:**
  - margen de salto (0,11 s) al salir de un borde;
  - salto anticipado: si tocas saltar justo antes de caer, salta al tocar el piso.

### 4.2 La vía
- **4 carriles:** los dos de la izquierda vienen de frente y los dos de la derecha van en tu sentido. Gente, ciclistas, motos y
  carros circulan en los dos sentidos.
- **Tramos especiales**, en este ciclo: cruce con semáforo, esquina, bifurcación, tramo angosto (2 o 1 carril) y parque (zona
  libre).
- **Esquinas:** carteles de madera indican a qué barrio lleva cada lado; la calle puede ser de 2 carriles o un callejón de 1.
  Doblar cambia de barrio y da 50 × multiplicador.
- **Bifurcaciones:** un separador divide la vía. La ruta de entregas va marcada con flechas doradas; la otra tiene
  impulsores, barandas y rampas.
- **Subidas y bajadas:** en las bajadas fuertes los vehículos de fuerza se desbocan y hay que frenar.

### 4.3 Sistemas
- **Capacidad física** (0–100): crece al correr o al usar vehículos de fuerza.
  - Define el aliento y el impulso máximo: impulso máximo = vehículo × mejoras × (0,6 + 0,4·físico/100).
  - Los choques fuertes causan lesiones, hasta 3, que se curan descansando en los parques.
- **Entregas:** al acercarte a un buzón, una casita, un muro o un kiosco aparece el botón de ese lado. Con el aro verde, la
  entrega es PERFECTA. Las rachas multiplican.
- **Estilo y combo:** los trucos, las barandas, las rozadas y las entregas perfectas suben el estilo, que multiplica los
  puntos.
- **Poderes:** imán, turbo, ×2, casco protector y paraguas planeador.
- **Vehículos (17):** a pie, patines quad, patines en línea, skate, longboard, monopatín, monociclo, bicicleta, triciclo de
  carga, bici eléctrica, monopatín eléctrico, monociclo eléctrico, scooter eléctrico, moto de reparto, auto de prensa, camión
  EMSAY y jetpack.
  - Cada uno tiene velocidad, salto, manejo y energía propios; los de fuerza son humanos y los demás, eléctricos o de motor.
  - Cada uno tiene trucos con nombre y mejoras (velocidad, impulso y manejo).
- **Progreso:** monedas ◉, estrellas ✦, rangos, misiones, logros, garaje con cosméticos (casco, ropa, pintura, estela, mascota,
  piel y pelo), mejoras de poderes y regalo diario.
- **Modos:**
  - **Repartir**, el modo normal;
  - **Carrera del día**, con la misma semilla para todos y rivales en pista;
  - **Zona libre**, con parques seguidos, retos encadenados y sin caídas fatales;
  - **Carretera de la nada**.

### 4.4 Fórmulas clave
- Velocidad: `v = (14 + 21·(1 − e^(−s/2600)))·vehículo·pendiente + impulso` m/s; con turbo, ×1,4.
- Salto: `vy = √(2·g·1,55·salto)` con g = 42 m/s².
- Espacio entre filas: `max(11, v·t)`, con `t` de 1,22 s a 0,74 s según la dificultad.
- Puntos: metros × multiplicador + 10 por moneda; multiplicador = (1 + 0,25·rango) × poderes × vehículo.

## 5. Arte y sonido
- **Estética EMSAY:**
  - portada teal `#0e6378` y crema `#e8e4c4`, papel `#f3efe0`;
  - páginas amarilla, gris, roja, marino con naranja y mostaza;
  - titulares gigantes en tipografía condensada («Titulos») y texto en «Cuerpo», las dos incrustadas;
  - bandas de película, avisos tipo anuncio y sombras duras negras.
- **Edición neón «Doc Element»:** noche, colores saturados y letreros brillantes.
- **Edición Orbe:** índigo `#2a1a5e`/`#3b2377` y magenta `#d4157f`.
- **3D:** todo se modela por código (`src/models.js` y `src/models2.js`). La iluminación tiene brillo especular, contorno y
  oclusión ambiental, y el viento mece los árboles. Hay sombras y lluvia.
- **Sonido:** música rock y electrónica **generada por código**, con secciones y tonalidad por barrio, y efectos sintetizados.
  `sonido-guardian.js` calla el audio al salir de la app.

## 6. Técnica
- **Un solo archivo**, sin librerías externas. `tools/build.mjs` une `src/` en `web/index.html` y en `web/orbe/index.html`.
- **Orden de los archivos:** `sonido-guardian`, `engine` (WebGL1 propio), `data`, `story`, `game` (lógica y generación),
  `models`, `models2`, `render`, `audio`, `ui` y `main`.
- **Determinismo:** las partidas usan semillas (`rngOf`). La Carrera del día usa la semilla del día.
- **Anclas que no se renombran:** Motor City importa Run Scooter como «Run en la ciclovía». Hay 12 anclas de texto en
  `engine.js`, `game.js` y `render.js` que se mantienen intactas; ver `docs/coordinacion/PROTOCOLO.md` y
  `docs/CONTEXTO-MOTOR-CITY.md`. Si cambias el motor, avisa en el buzón.
- **Guardado:** `localStorage`.
  - Todo campo nuevo necesita su valor por defecto en `SV.def()`. `SV.merge` solo acepta campos conocidos y de tipos
    correctos.
  - Se puede exportar e importar en JSON. La importación está validada: 2 MB máximo y sin claves `__proto__`.
- **Pruebas:**
  - `node tools/sim.mjs 100 240`: 100 partidas simuladas, que deben dar 0 errores y 0 filas imposibles;
  - `tools/bot.mjs`: bot de navegador;
  - `tools/verify.mjs`: verifica la web publicada (service worker, sin conexión, instalable);
  - `tools/comentarios-tragados.mjs`: ningún comentario `//` se traga código al unir los archivos.
- **Seguridad:** CSP con huella sha256 del script, acciones fijadas por SHA, pruebas en PR sin secretos y llaves de firma
  cifradas. Detalle en `SECURITY.md`.

## 7. Publicación
- **Web (PWA):** GitHub Pages, desde la rama `gh-pages`, que solo escribe el flujo `publicar.yml` cuando cambia `main`.
  - `/` es la Original;
  - `/orbe/` es Orbe;
  - `/versiones/` tiene las anteriores (la 2.5.1).

  Cada edición tiene su manifest, sus íconos y su caché sin conexión.
- **Android:** Capacitor 7.6.11. Hay una APK de publicación por edición: no depurable, sin tráfico sin cifrar y firmada con su
  llave (`firma/*.jks.enc` más los Secrets `FIRMA_ORIGINAL` y `FIRMA_ORBE`).
- **iPhone:** abrir la web en Safari, Compartir y luego «Agregar a inicio».

## 8. Historia del proyecto
| Fecha | Versión | Hito |
|---|---|---|
| 5‑nov‑2026 | 1.0 | Primer juego publicado: PWA, APK, bot y verificador |
| 10‑nov | 1.1–1.6 | Patines en línea, reto del día, subidas y bajadas, impulso, fauna, lluvia, túneles, mascotas, logros, caza de letras EMSAY, paraguas |
| 11‑nov | 2.0 | «La revolución»: Orbe, 4 carriles en doble sentido, entregas, freno, energía y capacidad física, policía, semáforos, mentores, rivales, historia de EMSAY, música rock y electrónica |
| 11‑nov | 2.1–2.4 | Bifurcaciones, evento del día, parques, portada con botones, obstáculos por zona, perfiles de mentores, iluminación 3D |
| 11‑nov | 2.5.0 | Esquinas con desvíos a otros barrios (calles de 2 carriles o callejón de 1), Zona libre, botones minimalistas |
| 19‑nov – 15‑dic | 2.5.1 | Otras IA: Motor City en `motor-city/`, Carretera de la nada, vallas y montañas, sonido al salir, `AVISO-LEGAL.md` y `SECURITY.md` |
| 17‑dic‑2026 | 2.6.0 | **Edición Orbe** (pedidos con destino y mapa), arreglos de juego, seguridad completa, firmas por edición, versiones archivadas, biblia y documentos legales |
| 19‑dic‑2026 | **2.7.0** | «El fantasma»: fantasma de la carrera del día, postal para compartir, el bot busca el destino, ancho por vehículo (Orbe), asfalto con parches, juntas en el andén y un 10 % menos de saturación; acciones de GitHub al día y descarga protegida contra firmas temporales |
- **2.8.0 «El reto» (20‑dic‑2026):** el código de reto de la carrera del día (6 letras, sin servidor, por enlace o en Ajustes), árboles con volumen, la publicación que vuelve a pedir la construcción de Pages y el plan vivo (`docs/PLAN-VIVO.md`).

## 9. Lo que sigue
El plan de mercado y lanzamiento está en `MERCADO-FUTURO-Y-LANZAMIENTO.md`. Hecho en la 2.7: el fantasma, la postal, el
realismo pedido (parches, baldosa y menos saturación), el ancho por vehículo y el bot que busca el destino. Los tutoriales ya
eran opcionales desde el motor 3.0 (⚙️ Ajustes → Tutorial). El orden sugerido ahora:
1. **Clases de mentores en la Zona libre**, con habilidades que se aprenden jugando.
2. **Hora del día y clima por barrio**, con el amanecer en la Portada y la noche en Neón.
3. **Idiomas:** inglés y portugués (los textos están en `data.js`, `story.js`, `ui.js` e `index.html`).
4. **Árboles con más volumen**: lo único del realismo de `TAREAS-IA.md` que falta.
5. **Probar en dos celulares reales** la instalación, la actualización encima y el salto con el pulgar.
6. **Tabla de la carrera del día entre amigos** sin servidor: un código corto con la distancia y la fecha, que se pega en el
   juego del otro.
- **2.9.0 «La hora de Orbe» (22‑dic‑2026):** cielo con la hora real, lluvia por temporada, clases de mentores en la Zona libre y el tramo angosto aclarado.
- **3.0.0 «La Tinta» (25‑dic‑2026):** el juego completo. Campaña de 100 niveles, tintas, gráficos esculpidos, pixel, doce temas, diez idiomas, Quiosco y programas de PC (§ 11).
- **3.0.1 (25‑dic‑2026):** la revista entera en los diez idiomas y la hemeroteca más legible.
- **3.1.0 «La Gubia» (25‑dic‑2026):** letra propia, dibujos tallados, cajas de imprenta, menos triángulos por cuadro y traducción más completa.
- **3.1.1 (25‑dic‑2026):** los modelos se dibujan con índices y ocupan menos de la mitad en la tarjeta gráfica.
- **3.2.0 «La Prensa» (26‑dic‑2026):** pantallas fijas en todo tamaño, Atrás único, calidad automática, modelos que se arman al usarse, Android 16 y toda la interfaz en la paleta de EMSAY (§ 5).
- **3.2.1 (26‑dic‑2026):** aviso del casco traducido y material de la ficha de Google Play.
- Desde la 2.8 lo que sigue vive en **`docs/PLAN-VIVO.md`**, por fases y con su estado.

## 10. Glosario
- **Edición:** cada barrio de Orbe, numerado como una revista.
- **Las nuevas nuevas:** lo que reparte EMSAY.
- **Entrega PERFECTA:** la que se hace con el aro verde.
- **Rozada:** pasar muy cerca de un obstáculo; da puntos.
- **Zona libre:** parque de trucos sin caídas fatales.
- **C‑R40:** la Carretera de la nada.
- **Fantasma:** la silueta transparente de tu mejor carrera del día.
- **Postal:** la imagen de tu partida para compartir.
- **Anclas:** textos del código que Motor City busca para importar el juego; no se renombran.

## 11. La 3.0.0: el juego completo
### 11.1 El Tablero
- Empiezas en el puesto 101. Cada nivel sube uno; el 100 te deja de Número Uno. Diez temporadas de diez niveles, cada una con tres viñetas, una tinta propia y un duelo contra su guía. La historia entera: `docs/HISTORIA.md`.
- Cada nivel pide tres metas. Unas se cumplen en una sola partida y otras se suman entre intentos, así que nadie se queda trabado.
- Hay giros: lluvia, noche, niebla, eventos y vehículos prestados que se prueban antes de ganarlos.
- Al terminar la campaña sigue la carrera sin fin, con la carrera del día y los retos.

### 11.2 Negocio
- `CANAL` se fija al compilar: `web` (gratis, todo abierto), `movil` (de cero, un aviso por nivel, «Todo abierto» a 3 USD) y `pago` (todo abierto, sin avisos).
- **Nada es exclusivo de compra.** Lo comprueba `tools/campana.mjs`. Detalle: `docs/NEGOCIO-3.0.md`.

### 11.3 Cómo se dibuja
| Dibujo | Cómo se hace |
|---|---|
| 3D | Modelos esculpidos por torneado y cajas redondeadas, con tres niveles de detalle según la distancia |
| Tinta | Un sombreador pone borde, cortes de gubia, achurado, papel y descalce. Doce tintas; la de cada temporada sale sola |
| Vector | Retratos, unos 66 íconos, 18 fondos de viñeta y los letreros de la ciudad |
| Pixel | Dos tintas (a color y de cuatro tonos) que además cambian retratos, íconos, miniaturas y viñetas |

La dirección de arte desde la 3.1 es el **cartel de imprenta popular**: tipos de madera, filetes de plomo que no cierran, segunda tinta corrida y marcas de gubia en la sombra.

### 11.4 Sonido e idiomas
- Doce temas compuestos para el juego y sintetizados en el momento; no hay archivos de audio.
- Diez idiomas: español, inglés, portugués, francés, alemán, italiano, ruso, japonés, chino y coreano. La revista también, desde la 3.0.1.
