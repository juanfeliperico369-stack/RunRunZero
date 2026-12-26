# 02 · Código y archivos

## Pruebas propias que corrí
- `node tools/build.mjs` produce un HTML idéntico al publicado (mismo sha256). Las sumas de APK y HTML cuadran; el `.aab` no está en `SHA256SUMS.txt`.
- `comentarios-tragados`, `campana.mjs` (100 niveles, 16 vehículos, 101 estilos), `sim.mjs` (0 errores) e `idiomas.mjs` (1.337 de 1.337 en 9 idiomas) pasan.

## Lo bueno
- Sin librerías y en un solo HTML con política de seguridad por huella: poco que atacar y nada que se rompa por una dependencia.
- Guardado con mezcla de valores por defecto: aguantó 12 guardados dañados sin caerse.
- APK con un solo permiso de red, sin tráfico en claro, `targetSdk 36` y firma que coincide con la de SECURITY.md.

## Problemas de mantenimiento
- **Líneas larguísimas.** Son unas 6.600 líneas que cargan mucho más código del que parece. Revisar un cambio es difícil, sobre todo para quien no programa. Pasar un formateador (con las pruebas después) es barato.
- **Todo global y concatenado.** El orden de `tools/build.mjs` importa; `musica.js` pisa funciones de `audio.js` (hallazgo 19).
- **Números sueltos** por todo `game.js`, `render.js` y `musica.js` (distancias, tiempos, umbrales) sin nombre.
- **Errores tragados:** varios `catch` vacíos o de una línea (vibrar, compartir, guardar). El del guardado es el que importa (hallazgo 7).
- **Pruebas que no prueban todo:** `campana.mjs` revisa que las metas existan, no que se puedan cumplir. No confirmé que `idiomas.mjs` falle ante una traducción faltante (sospecha de que no).
- **Parches sobre parches.** `atavio.js`, `trazo.js` y `esculpe.js` reemplazan funciones de dibujo definidas antes, a veces dos veces. `style.css` acumula capas (2.3, 2.4, 2.5, 3.0, 3.1, 3.2) que se pisan: el botón de Impulso se define tres veces. Cambiar algo exige saber cuál capa gana.
- **Restos:** `void S;` en `tienda.js`; en `data.js` unos subtítulos de zona se sobrescriben después; `askDaily()` parece no usarse (el premio se cobra solo al abrir, `main.js:508`).

## Guardado, caso por caso
| Caso | Resultado |
|---|---|
| Migrar guardado viejo | Probado: conserva monedas y récord (versión 1 mínima y edición Orbe) |
| Dañado | No se cae; se pierde sin aviso (4) |
| Lleno o bloqueado | Sigue sin avisar (7) |
| Dos pestañas | Se pisan (6) |
| Cambio de fecha | Permite repetir el premio diario (20) |
| Cierre en carrera | Se pierde la carrera (8) |

## Lo que comprobé al leer el motor
- La malla más grande armada en una carrera tiene 15.842 vértices, lejos del límite de 65.535 en el que WebGL 1 pediría algo más.
- El motor descarta lo que queda fuera de cámara, usa versiones simples a lo lejos y arma los modelos poco a poco. Es un trabajo cuidado.
- La música se fabrica en un hilo aparte y, si el aparato no deja, sigue en el principal.

## Archivos leídos
**Todo `src/` (código):** engine, render, musica, audio, sonido-guardian, game, main, ui, data, campana, story, comic, tablero, pantalla, tienda, i18n, models, models2, esculpe, trazo, atavio, style.css, index.html.

**Todo `tools/`:** build, sim, campana, idiomas, verify, comentarios-tragados, negocio-sim, mercado-sim, pagina, bot, assets, ficha, historia, laminas, huellas, escritorio, letra/fuentes.py y letra/gubia.py.

**Además:** `negocio.json`, `MainActivity.java`, `web/sw.js`, `escritorio/principal.js` y `package.json`, los tres flujos de GitHub, SECURITY.md, la ficha de Play y el documento de derechos.

**Solo por muestra o sin abrir:** los textos de `src/idiomas/` (ver `05`), `fonts.css` (son letras empaquetadas), `package-lock.json`, PATENTES.md, RECLAMO-DERECHOS.md y parte de los planes en `docs/`. Las carpetas `motor-city/`, `tienda/` y `versiones/` no se auditaron.

Lo leí buscando fallos; leer no es probar. Los dibujos de `models.js` y `esculpe.js` no los revisé figura por figura en pantalla.
