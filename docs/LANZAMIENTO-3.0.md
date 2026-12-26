# Plan de lanzamiento de Run Scooter

*26‑dic‑2026, versión 3.2.1. Cada etapa se abre cuando la anterior cumple su meta. Las fechas son la opción más rápida si empiezas esta semana.*

| Etapa | Cuándo | Qué sale | Pasa a la siguiente si… |
|---|---|---|---|
| 0. Papeles | Hasta el 3 de enero | Firma, cuenta de Play, DNDA | La app sale firmada con tu llave |
| 1. Comunidad | 4 al 17 de enero | Redes, grupo y web gratis | 20 personas listas para probar |
| 2. Play, prueba cerrada | 18 al 31 de enero | Android para ellas | 12 o más siguen inscritas al día 14 |
| 3. Permiso de Google | 1 al 10 de febrero | Formulario | Lo aprueban |
| 4. Play, Colombia | Mediados de febrero | Gratis, solo Colombia | Nota de 4,2 o más y 20 % vuelve al día siguiente |
| 5. Latinoamérica y España | Marzo | Lo mismo | Sin fallas graves en dos semanas |
| 6. Steam | Página en marzo, venta en junio | 3 USD, sin avisos | 1.000 personas en la lista de deseados |
| 7. iPhone, Epic, Microsoft | Después | Según la tienda | Lo ganado paga la entrada |

## Etapa 0 · Lo que solo puedes hacer tú
En este orden. Lo primero desbloquea lo demás.

1. **La firma (10 minutos, gratis).** En GitHub, repositorio RunRunZero: *Settings → Secrets and variables → Actions → New repository secret*. Crea `FIRMA_ORIGINAL` y `FIRMA_ORBE` con las dos líneas del archivo privado `CLAVES-SECRETAS.txt`. Guarda copia en dos lugares.
   - **Hazlo antes de subir nada a Play.** Sin eso cada archivo sale con una firma distinta y Play rechaza la segunda versión.
   - Las llaves se renovaron el 26‑dic‑2026: usa solo el archivo de ese día.
2. **Volver a publicar.** *Actions → Publicar Run Scooter → Run workflow*. Al terminar, abre esa ejecución y baja el artefacto de la edición que vas a subir. Adentro está el archivo `.aab`, que es el que recibe Play.
3. **Probar 20 minutos en tu celular**, con la lista de abajo.
4. **Cuenta de Google Play** en [play.google.com/console](https://play.google.com/console): 25 USD una sola vez, documento y 18 años cumplidos. Elige **personal**.
5. **Registrar la obra** en la DNDA, en línea y gratis (`docs/legal/DERECHOS-DE-AUTOR.md`).
6. **Averiguar el nombre** «Run Scooter» en la SIC y en Play Store antes de gastar en marca. Cambiarlo después cuesta más.

**Pueden esperar:** AdMob, dominio, donaciones, Steam y la marca. No frenan la prueba cerrada.

### Lista para tu celular
- Abrir, jugar los niveles 1 a 3 y cerrar. ¿Guardó?
- Botón o gesto de Atrás en cada pantalla. En la portada debe pedir una segunda vez.
- Girar el celular jugando: debe quedar en pausa.
- Deslizar desde los bordes mientras juegas: no debe salirse.
- Recibir una llamada en plena carrera.
- Diez minutos seguidos: ¿se calienta?, ¿baja la fluidez?
- Modo avión: debe funcionar igual.

## Etapa 2 · Abrir la prueba en Play, paso a paso
1. **Crear aplicación:** nombre «Run Scooter», español (Latinoamérica), juego, gratis. *Gratis no se puede cambiar a pago después.*
2. **Una sola app.** Dos casi iguales pueden pasar por contenido repetido y se quitan reseñas. Recomiendo **la Original** (`com.juanfeliperico.runscooter`), porque lleva los colores de la revista. La Orbe, con mapa de pedidos, sigue en la página. Una vez publicada no se puede cambiar.
3. **Contenido de la aplicación:**
   - política de privacidad: `https://juanfeliperico369-stack.github.io/RunRunZero/privacidad/`;
   - anuncios: el juego muestra avisos propios de EMSAY al terminar un nivel. Declara que **sí** contiene anuncios: es lo prudente y ya quedas listo para AdMob;
   - público: **13 años en adelante**;
   - seguridad de los datos: hoy no recoge nada. Al conectar AdMob hay que cambiarlo;
   - clasificación: responde el cuestionario con la verdad. Hay choques de caricatura, sin sangre.
4. **Ficha:** todo está en `docs/FICHA-GOOGLE-PLAY.md` y `tienda/`: imágenes, textos y respuestas de los formularios.
5. **Pruebas → Prueba cerrada → Crear versión.** Sube el `.aab`, acepta la firma de Google y elige Colombia más los países de tus probadores.
6. **Probadores → Grupos de Google.** Pega el correo del grupo. Copia el enlace de participación y mándalo.
7. **Espera la revisión**, que puede tardar días. **Los 14 días cuentan desde que cada persona se inscribe**, no desde que subes el archivo.

El día a día de la prueba está en `docs/COMUNIDAD.md`, sección 6.

## Etapa 3 · El permiso
Google hace tres grupos de preguntas ([lista oficial](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en)): cómo fue la prueba, para quién es el juego y qué cambiaste. Suele responder en siete días o menos.
- Di números: «28 inscritos, 17 siguieron, 41 comentarios».
- Nombra tres cambios concretos, con su versión.
- Qué lo hace único: «Una novela gráfica que se juega: recorres una ciclovía recogiendo las palabras de una revista en blanco. Sin internet, en diez idiomas y sin nada exclusivo de compra».

## Etapa 4 · La semana del estreno
- **Lunes:** compra, aviso y «restaurar compras» probados en un celular real, si ya conectaste las cuentas.
- **Martes:** sale, con un despliegue del 20 %. Un video de 15 segundos.
- **Miércoles a viernes:** contestar cada reseña y corregir lo que se repita.
- **Sábado:** carrera del día con código de reto.
- **Domingo:** no publicar nada. Mirar en qué nivel se va la gente.

**Por qué Colombia primero:** la nota de las primeras reseñas pesa durante meses. Un estreno pequeño deja arreglar lo que falla antes de que lo vea el mundo.

**Arreglos después del estreno:** sí se puede, como dices, y basta con subir otra versión. Dos cosas no se arreglan así: la nota de las primeras reseñas y la firma perdida.

## Reglas de Android que cambiaron este año
- **Android 16.** Desde el 31 de agosto de 2026 las apps nuevas deben apuntar a la API 36 ([Google](https://developer.android.com/google/play/requirements/target-sdk)). La 3.2.0 ya cumple; la 3.1.1 no.
- **Descargas fuera de Play.** Google empezó a exigir desarrolladores verificados en cuatro países el 30 de septiembre y lo llevará al resto del mundo en 2027 ([Google](https://android-developers.googleblog.com/2026/06/android-developer-verification.html)). La APK de la página tendrá más trabas. Tu cuenta de Play sirve para verificarte.

## Etapa 6 · Steam
- **Lo que se conoce:** hay que juntar listas de deseados antes de vender.
- **Lo poco conocido:** esa lista se llena sobre todo con una demo en Next Fest, y a cada juego le toca **una sola vez**. Hay que llegar con la página lista y la demo pulida.
- La página debe estar publicada al menos dos semanas antes de vender. Confirma los plazos al abrir la cuenta.
- Steam pregunta si se usó inteligencia artificial para hacer el juego. Responde la verdad: se usó.
- **Idiomas:** inglés 36,8 %, chino simplificado 23,4 %, ruso 10,1 % y español 4,2 % ([Steam, abril de 2026](https://ixbt.games/en/news/2026/05/03/valve-nazvala-samye-populiarnye-videokarty-steam-v-aprele-2026-goda-i-podtverdila-vazhnost-russkoi-lokalizatsii.html)). El juego trae los cuatro, pero **ninguna persona nativa ha leído el chino ni el ruso**.
