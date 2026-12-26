# 01 · Hallazgos

**No probé en un celular real.** Todo lo de navegador salió de Chrome sin GPU en una máquina en la nube.
«Confirmado» = lo reproduje o lo ejecuté. «Sospecha» = lo leí en el código y no lo vi pasar.

| # | Gravedad | Estado | Qué pasa |
|---|---|---|---|
| 1 | Bloquea (Play) | Confirmado | La tienda del celular ofrece compras con precio que no funcionan |
| 2 | Grave | Confirmado | La «carrera del día» no es la misma para todos |
| 3 | Grave | Confirmado | Quien juega por primera vez no recibe tutorial |
| 4 | Grave | Confirmado | Un guardado dañado se reemplaza sin copia ni aviso |
| 5 | Grave | Confirmado | Nadie lo ha probado en un celular real |
| 6 | Medio | Confirmado | Con dos pestañas, una borra el avance de la otra |
| 7 | Medio | Confirmado | Con el almacenamiento lleno, no avisa que no está guardando |
| 8 | Medio | Confirmado | Al cerrar o recargar en plena carrera se pierde todo lo de esa carrera |
| 9 | Medio | Confirmado | El plan de negocio cuenta ingresos de cosas que no están conectadas |
| 10 | Medio | Sospecha | Varias metas acumuladas obligan a repetir 10 carreras o más |
| 11 | Medio | Confirmado | Nombres cruzados: «Carrera del día» y «Reto del día»; «My marks» en inglés |
| 12 | Menor | Confirmado | La página 1 dice seis de la mañana y la historieta dice cuatro |
| 13 | Menor | Confirmado | «PAG» sin tilde |
| 14 | Menor | Confirmado | Dos de los 16 vehículos se llaman casi igual |
| 15 | Menor | Confirmado | SECURITY.md promete un filtro al importar que no existe |
| 16 | Menor | Confirmado | Textos de 8 a 11 px y barra de metas encima de las letras EMSAY |
| 17 | Menor | Confirmado | Los avisos de regalo y logro tapan el logo al abrir |
| 18 | Menor | Confirmado | El regalo al azar puede entregar premios que se ganan por nivel o logro |
| 19 | Menor | Confirmado (lectura) | Código de música muerto en `audio.js` |
| 20 | Menor | Sospecha | Premio y carrera diarios dependen del reloj del celular |
| 21 | Medio | Confirmado | Con «reducir movimiento», avisos que deberían quedarse quietos titilan |
| 22 | Menor | Confirmado | Una valla de la ciudad dice «DOC ELEMENT EDITION» |
| 23 | Menor | Confirmado (lectura) | Las vallas y pósters de la ciudad quedan en español en los otros idiomas |
| 24 | Menor | Confirmado | Varias herramientas fallan si la carpeta tiene espacios o tildes |

## 1. Compras que no se pueden hacer
- **Dónde:** Quiosco, APK y AAB; `src/tienda.js:37`. Captura `capturas/01-tienda-celular.png`.
- **Reproducir:** versión de celular → Quiosco → tocar US$3, US$0.49, cualquier propina o «Restaurar». Siempre sale «La tienda no está disponible ahora».
- **Causa:** el APK solo trae los complementos app, filesystem y share. El de compras entra solo si la variable `COMPRAS_PLAY=si` (`publicar.yml`), y los botones se dibujan igual.
- **Riesgo:** la [política de funcionalidad de Google](https://support.google.com/googleplay/android-developer/answer/14983486?hl=en) no admite apps que se ven incompletas o no cumplen lo que anuncian. Que te rechacen por esto es estimación mía.
- **Arreglo:** esconder los botones mientras la tienda no esté lista, o conectar y probar las compras antes de enviar.

## 2. La carrera del día cambia según el vehículo
- **Dónde:** textos en `src/data.js` (consejos) y el aviso al empezar.
- **Reproducir:** generar la misma semilla con distintos vehículos, 1.500 m. Mismo vehículo: 100 % igual. Bicicleta contra a pie: 4 de 102 obstáculos fijos coinciden. Moto contra a pie: 0 de 102.
- **Causa:** el recorrido se genera con datos que dependen del vehículo (no aislé la línea exacta).
- **Arreglo:** generar la ruta solo con la fecha, o fijar un vehículo para todos ese día. Mientras tanto, quitar «misma ruta».

## 3. Primera partida sin tutorial
- **Dónde:** `src/main.js:61` (lo apaga si nadie lo pidió) y `src/ui.js` (`tut: 1` de fábrica).
- **Reproducir:** borrar datos → nivel 1. No hay guía; solo un aviso pasajero que manda a Ajustes.
- **Arreglo:** en la primera partida, mostrar los tres o cuatro gestos (saltar, agacharse, cambiar de carril, entregar) con opción de saltarlos.

## 4. Guardado dañado
- **Dónde:** `SV.load` en `src/ui.js` / `src/data.js`.
- **Reproducir:** poner en `localStorage['runscooter.v1']` un JSON cortado y recargar. Arranca de cero y lo sobrescribe. Probé 12 dañados: ninguno tumba el juego, pero el avance se pierde sin decir nada.
- **Arreglo:** antes de reemplazar, copiar el texto a `runscooter.v1.copia` y avisar.

## 5. Sin celular real
- `docs/PLAN-VIVO.md` lo marca como pendiente y yo tampoco pude. No se sabe cómo va de fluidez, calor, batería, gestos, sonido ni Atrás en Android.
- **Arreglo:** la lista de 20 minutos de `docs/LANZAMIENTO-3.0.md`, en dos celulares, uno barato.

## 6. Dos pestañas
- **Reproducir:** abrir dos; ganar monedas en A (5.100); cambiar un ajuste en B. Queda 100.
- **Arreglo:** escuchar el evento `storage` y recargar el guardado antes de escribir.

## 7. Almacenamiento lleno
- **Reproducir:** hacer que `localStorage.setItem` falle por cuota. No sale ningún aviso.
- **Arreglo:** avisar una vez y ofrecer «Exportar partida».

## 8. Cierre en plena carrera
- **Reproducir:** jugar hasta 31 monedas y 192 m, recargar. Monedas y experiencia quedan como antes.
- **Arreglo:** guardar al perder el foco (`visibilitychange`) lo ganado en la carrera.

## 9. Ingresos de cosas sin conectar
- Ver `09-NEGOCIO.md`. **Arreglo:** poner en el plan que hoy el celular no puede recibir ni un peso.

## 10. Metas acumuladas
- Corrí los 100 niveles con el robot del juego (hasta 40 intentos): pasó 82. No pasó 20, 30, 51, 53, 55, 56, 58, 59, 60, 66, 67, 69, 80, 92, 93, 95, 96 y 98. El robot juega peor que una persona en los duelos; **no puedo afirmar que sean imposibles**. En los de «deslizar barandas», una meta de 330 pide 10 carreras o más aun cogiendo todas.
- **Arreglo:** jugarlos a mano y bajar las metas que pidan más de 5 carreras.

## 11. Nombres cruzados
Ver `05-IDIOMAS.md`.

## 12 a 15
- 12: `src/story.js:3` contra la primera viñeta de `src/comic.js`/`campana.js`. Tu propio `docs/HISTORIA.md` (pregunta 2) ya lo nota. Deja las cuatro en ambas.
- 13: archivo de textos en español, líneas 1 y 9 de la sección f: «PAG {0}» → «PÁG. {0}».
- 14: «Scooter eléctrico» y «Monopatín eléctrico». En Colombia se diría «patineta eléctrica»; cambia el nombre de uno.
- 15: importar acepta campos desconocidos (metí uno de 1.000 letras y se quedó). No logré inyectar HTML. Corrige el texto o filtra los campos.

## 16 y 17
Capturas `02-hud-nivel1.png` y `05-portada-avisos.png`. Sube el texto mínimo a 12 px y retrasa los avisos hasta que se vea la portada.

## 18. Regalo al azar
`src/main.js:129` arma la bolsa con todo lo que cueste hasta 3.000 y no tenga precio en estrellas. Los que se ganan por logro (Moño morado, Canas de editor) no tienen precio, así que entran; también 5 tintas o cámaras. Agrega `!c.ach` y excluye tintas y cámaras si no es lo que quieres.

## 19 y 20
- 19: `musica.js` reemplaza `AU.sched`, así que el `sched()`, `gtr()` y `pluck()` de `audio.js` ya no suenan. Borrarlos.
- 20: cambiar la fecha permite cobrar otra vez el premio diario. En un juego sin competencia en línea pesa poco.

## 21. Parpadeo con «reducir movimiento»
- **Dónde:** `src/style.css`, la regla `@media(prefers-reduced-motion:reduce){*{animation-duration:.01s!important}}`.
- **Causa:** acorta la animación pero no le quita la repetición. Una animación sin fin de 0,01 s no se detiene: se repite cien veces por segundo.
- **Reproducir:** activar «reducir movimiento» en el sistema. En el navegador, el aviso de tropezón alternó su opacidad entre 1, 0,63 y 0,25 de un cuadro al siguiente durante 40 cuadros. Por la misma regla pasa con el semáforo en rojo, la guía que late y la cinta de titulares.
- **Riesgo:** justo quien pide menos movimiento recibe parpadeo, que puede molestar mucho a personas sensibles.
- **Arreglo:** cambiar la regla por `*{animation:none!important}` (y revisar que ningún aviso dependa de la animación para verse).

## 22. Valla «DOC ELEMENT EDITION»
- **Dónde:** `src/models.js`, lista de vallas de `makeAtlas`. La comprobé dibujando la textura que usa el juego.
- Si es un guiño a otro de tus juegos, ignóralo. Si es un resto, cámbialo: un jugador no sabe qué es.

## 23. Vallas sin traducir
- **Dónde:** `src/models.js` y `src/trazo.js`. Los letreros de locales, eventos y bifurcación sí pasan por la traducción; las diez vallas y los pósters no.
- Puede ser a propósito (es la ciudad de la revista). Decídelo y, si es así, no prometas «todo» traducido.

## 24. Herramientas y rutas con espacios
- **Dónde:** los `tools/*.mjs` que usan `new URL(...).pathname` (por ejemplo `build.mjs` y `assets.mjs`).
- **Causa:** `pathname` convierte un espacio en `%20` (lo comprobé con Node).
- **Arreglo:** usar `fileURLToPath`, como ya hacen `ficha.mjs` y `pagina.mjs`.

**Hallazgo de seguridad entregado en privado.**
