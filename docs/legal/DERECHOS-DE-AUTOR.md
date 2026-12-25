# Run Scooter · Derechos de autor

> Guía práctica para registrar y defender la obra. Preparada el 17‑dic‑2026 con la información del proyecto y puesta al día el
> 19‑dic‑2026 con la versión 2.7.0.
>
> **No es asesoría legal.** Antes de firmar contratos, vender licencias o demandar, confirma cada paso con un abogado de
> propiedad intelectual en Colombia. Las tarifas y los formularios cambian: verifica siempre en la página oficial.

## 1. Qué es la obra y quién es el titular
- **Título:** «Run Scooter» (videojuego), con sus ediciones «Original» y «Orbe».
- **Titular:** el autor y director creativo, dueño de la cuenta de GitHub `juanfeliperico369-stack` (en los formularios:
  **[NOMBRE LEGAL COMPLETO]** y **[N.º DE DOCUMENTO]**).
  - Esos datos van solo en el formulario, nunca en el repositorio.
- **Partes protegidas**, cada una con su derecho propio:

  | Parte | Tipo de obra | Dónde está |
  |---|---|---|
  | Código del juego y de las herramientas | Soporte lógico (software) | `src/`, `tools/`, `web/` |
  | Historia: más de 110 páginas de EMSAY, perfiles de mentores, textos | Obra literaria | `src/story.js`, `src/data.js` |
  | Diseño visual: portada de revista, íconos, HUD, paletas, personajes 3D por código | Obra artística | `src/style.css`, `src/models*.js`, `web/*.png` |
  | Música y efectos generados por código | Obra musical (la composición está en el código) | `src/audio.js` |
  | Documentos del proyecto: biblia, informes | Obra literaria | `docs/` |

- **Lo nuevo de la 2.7.0 que también es obra tuya:** el diseño de la postal (composición, colores y textos), la silueta del
  fantasma, el asfalto con parches y las juntas del andén, y la tabla de anchos por vehículo de la Edición Orbe. Si ya
  registraste la 2.6.0, registra la 2.7.0 como **obra derivada** (versión nueva) y adjunta `docs/legal/HUELLAS.txt`, que ya trae
  las huellas de la 2.7.0.
- **Primera publicación comprobable:** 5‑nov‑2026, el primer commit público y la web en GitHub Pages. Sirve para probar la
  fecha.

## 2. Lo que la ley ya te da sin registrar
- En Colombia el derecho de autor nace **con la creación**. No hace falta registrar para ser dueño. Así lo dicen la Decisión
  Andina 351 de 1993 (art. 52), la Ley 23 de 1982 y el Convenio de Berna, que vale en más de 180 países.
- **Derechos morales**, que son tuyos para siempre y no se venden:
  - que te reconozcan como autor;
  - que nadie deforme la obra;
  - decidir si se publica o se retira.
- **Derechos patrimoniales**, que puedes vender o licenciar: reproducir, distribuir, adaptar, comunicar al público y
  transformar.
  - En Colombia duran toda la vida del autor y 80 años más.
- El **registro** no crea el derecho, pero es **prueba pública de autoría y fecha**. Facilita demandas, avisos de retiro y
  contratos con tiendas, inversionistas y editoras. **Regístralo.**

## 3. Registro en Colombia (DNDA) · paso a paso
La Dirección Nacional de Derecho de Autor (DNDA) registra en línea y **sin costo**. Página oficial: https://www.derechodeautor.gov.co
(sección «Registro en línea»).

1. Crea tu usuario en el registro en línea de la DNDA con tu cédula.
2. **Registro 1 · Soporte lógico (software):** «Run Scooter 2.6.0».
   - **Autor y titular:** tú.
   - **Descripción:** «Videojuego de corredor sin fin en 3D para web y Android, en un solo archivo HTML con motor WebGL
     propio; ediciones Original y Orbe».
   - **Lenguaje:** JavaScript, HTML y CSS.
   - **Adjunta:**
     - el archivo `web/index.html` (o un ZIP de `src/`);
     - el manual de usuario (puedes adjuntar `README.md` en PDF);
     - la descripción del programa (puedes usar `docs/proyecto/BIBLIA.md` en PDF);
     - `docs/legal/HUELLAS.txt`, que se genera con `node tools/huellas.mjs`.
3. **Registro 2 · Obra literaria:** «Run Scooter · Las páginas perdidas de EMSAY», con los textos de la historia (exporta las
   páginas de `src/story.js` a PDF).
4. **Registro 3 · Obra artística**, opcional: la portada, los íconos y la identidad visual (PNG de `web/` y capturas).
5. Guarda el **certificado** que envía la DNDA, y cópialo en un lugar privado.
6. **Cada versión grande** (por ejemplo 3.0) se puede registrar como obra derivada o como versión nueva.

## 4. Fuera de Colombia
- **Estados Unidos (U.S. Copyright Office):** https://www.copyright.gov/registration/
  - Registrar antes de demandar permite pedir daños legales y honorarios.
  - La tarifa en línea ronda 45 a 65 USD; verifícala.
  - Se registra como *computer program* y aparte como *literary work*.
- **Resto del mundo:** el Convenio de Berna protege la obra sin registro en los países firmantes. El certificado colombiano
  sirve como prueba.
- **Prueba de fecha adicional, gratis:**
  - la historia de git del repositorio;
  - las huellas SHA‑256 de `docs/legal/HUELLAS.txt`;
  - opcionalmente, sellar ese archivo con OpenTimestamps (https://opentimestamps.org) o enviarlo a tu correo con la fecha.

## 5. Punto importante: obra hecha con ayuda de inteligencia artificial
Gran parte del código y de los textos se escribió con asistentes de IA (Claude, Codex, Gemini y otros) siguiendo **tu
dirección creativa**. Esto importa:
- En Colombia y en la Comunidad Andina **el autor solo puede ser una persona natural**. En Estados Unidos, la Copyright Office
  protege solo lo que aporta el ser humano y pide **declarar** el material generado por IA cuando no es mínimo (guía de
  marzo de 2023 e informe de 2025).
- **Lo que es claramente tuyo** y conviene describir en el registro:
  - la idea del juego y su mundo (Orbe, EMSAY, la ciclovía, los mentores);
  - la dirección de cada versión: qué agregar, qué quitar, qué cambiar;
  - la selección y el orden de los elementos;
  - el estilo visual que pediste;
  - las correcciones y el criterio final.
- **Qué hacer:**
  1. guarda tus mensajes de dirección, que son la prueba de tu aporte creativo;
  2. en el registro, describe la obra como creada bajo tu dirección, con herramientas de software, IA incluida, como
     herramienta;
  3. en Estados Unidos, marca la casilla de material generado por IA y describe tu aporte humano;
  4. revisa con un abogado antes de un contrato grande.
- Nada de esto quita valor a las **marcas** (sección 6), que protegen el nombre y el logo sin importar cómo se hizo el código.

## 6. Marca (nombre y logo), lo más útil para vender
- El derecho de autor **no protege el nombre** «Run Scooter». Para eso está la **marca**, en la Superintendencia de Industria
  y Comercio (SIC): https://www.sic.gov.co (Propiedad Industrial, solicitud en línea).
- **Clases de Niza** recomendadas:
  - **9**: software de juegos descargable y apps;
  - **41**: servicios de entretenimiento y juegos en línea;
  - opcionalmente **28** (juguetes y juegos físicos), **16** (revista impresa EMSAY) y **25** (ropa).
- **Antes de pagar:**
  - busca nombres parecidos en el sistema de la SIC y en la WIPO Global Brand Database (https://branddb.wipo.int);
  - si «Run Scooter» está cerca de una marca ajena en la clase 9, considera registrar una forma mixta: palabra más logo de
    revista.
- La tasa depende de la cantidad de clases; las MiPyMEs y las personas naturales pueden tener descuento. Consulta la tabla
  vigente.
- Marca y gestión de tiendas para otros países: Sistema de Madrid (WIPO), cuando haya ingresos.

## 7. Terceros: lo que hay que revisar
- **EMSAY y Doc Element.** Si esos nombres o estilos vienen de otra persona o institución (un colegio, una revista, un
  docente o un artista), pide **autorización por escrito** antes de vender el juego, o cambia el nombre en una edición
  comercial.
- **Personajes y obras citados en las páginas de historia** (Borges, Homero, Austen y otros) se mencionan como referencia
  cultural; no se copian textos protegidos.
- **Las fuentes tipográficas** incrustadas en `src/fonts.css` están identificadas: los títulos usan **Gubia**, letra
  propia de Run Scooter que dibuja `tools/letra/gubia.py`, y los textos **Alegreya Sans** (© The Alegreya Sans Project
  Authors, SIL Open Font License 1.1), que se puede incrustar en un juego comercial. Su licencia va en
  `docs/legal/OFL-Alegreya-Sans.txt` y en cada copia del juego (`letra-OFL.txt`). Hasta la 3.0.1 se usaron Inter y TeX
  Gyre Heros Condensed.
- **Las marcas de juegos famosos** (Subway Surfers y otros) nunca se usan en el juego ni en la publicidad.

## 8. Contratos y licencias (cuando lleguen ofertas)
- **Licencia, no cesión.** Licencia derechos concretos (por ejemplo, publicar en una tienda durante 2 años en Latinoamérica)
  en vez de ceder todo.
- **Por escrito**, con lo siguiente:
  - territorio, plazo, porcentaje de ingresos, reportes, auditoría;
  - quién paga las comisiones de tiendas;
  - qué pasa con las llaves de firma (**siempre quedan con el autor**);
  - terminación por incumplimiento.
- **Colaboradores** (personas): firma con cada uno un acuerdo de cesión de derechos patrimoniales sobre lo que aporte, o de
  obra por encargo, antes de que trabaje.

## 9. Lista corta
- [ ] Registrar el software «Run Scooter 2.6.0» en la DNDA (gratis).
- [ ] Registrar la obra literaria (páginas de EMSAY).
- [ ] Buscar y solicitar la marca «Run Scooter» en la SIC, clases 9 y 41.
- [ ] Confirmar el permiso de uso de «EMSAY» y «Doc Element».
- [ ] Guardar en dos lugares privados: certificados, llaves de firma, `CLAVES-SECRETAS.txt` y tus mensajes de dirección.
- [ ] Ejecutar `node tools/huellas.mjs` en cada versión y conservar `HUELLAS.txt`.

> **2.8.0 (20‑dic‑2026):** se suma como obra derivada de la 2.7 (el código de reto y los árboles con volumen). Las huellas están en `HUELLAS.txt` y en `versiones/2.8.0/SHA256SUMS.txt`.
