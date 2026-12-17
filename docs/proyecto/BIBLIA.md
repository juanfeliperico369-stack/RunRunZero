# Run Scooter · Biblia del proyecto

> Documento maestro del videojuego, versión **2.6.0** (17‑dic‑2026). Reúne la visión, el mundo, las reglas, el arte, la técnica,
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
| Exclusivo | — | **Pedidos con destino** y **Mapa de Orbe** |

- **Pedidos con destino**, solo en la Edición Orbe:
  - al empezar, EMSAY te da un paquete 📦 para un barrio;
  - en las esquinas, una de las calles suele llevar allá y el cartel la marca con 📦;
  - llegar da 500 puntos más una bonificación por rapidez (6 por cada segundo bajo 120), ◉ 30 y estilo, y llega un pedido
    nuevo.
- **Mapa de Orbe**, solo en la Edición Orbe: una cuadrícula con los 15 barrios. Muestra cuáles descubriste y cuántas veces los
  visitaste, y da ◉ 50 por cada barrio nuevo.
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
| 17‑dic‑2026 | **2.6.0** | **Edición Orbe** (pedidos con destino y mapa), arreglos de juego, seguridad completa, firmas por edición, versiones archivadas, biblia y documentos legales |

## 9. Lo que sigue
El plan de mercado y lanzamiento está en `MERCADO-FUTURO-Y-LANZAMIENTO.md`. El orden sugerido para el juego:
1. **Fantasma de la mejor carrera** y **postal para compartir** con tu récord.
2. **Clases de mentores en la Zona libre**, con habilidades que se aprenden jugando.
3. **Hora del día y clima por barrio**, con el amanecer en la Portada y la noche en Neón.
4. **Idiomas:** inglés y portugués.
5. **Realismo** pendiente de `TAREAS-IA.md`: asfalto con parches, andenes con baldosa, árboles con más volumen y un poco menos
   de saturación.
6. **Tutoriales opcionales** desde un botón, nunca como ventana que salta sola.
7. **Hitbox por vehículo:** el triciclo más ancho, a pie más angosto.

## 10. Glosario
- **Edición:** cada barrio de Orbe, numerado como una revista.
- **Las nuevas nuevas:** lo que reparte EMSAY.
- **Entrega PERFECTA:** la que se hace con el aro verde.
- **Rozada:** pasar muy cerca de un obstáculo; da puntos.
- **Zona libre:** parque de trucos sin caídas fatales.
- **C‑R40:** la Carretera de la nada.
- **Anclas:** textos del código que Motor City busca para importar el juego; no se renombran.
