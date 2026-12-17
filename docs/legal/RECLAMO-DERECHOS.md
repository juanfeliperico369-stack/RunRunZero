# Run Scooter · Cómo reclamar tus derechos de autor

> Plantillas y rutas para actuar si alguien copia, sube o vende Run Scooter sin permiso. Preparado el 17‑dic‑2026.
>
> **No es asesoría legal.** En casos con dinero de por medio, actúa con un abogado. Llena lo que va entre [corchetes].

## 1. Antes de reclamar: reúne la prueba (30 minutos)
1. **Capturas** de la copia: página, tienda, nombre del desarrollador, fecha y URL completa. Guarda también la página en
   PDF.
2. **Descarga** la copia si es pública (APK o HTML) y compárala con la tuya:
   - mismo código;
   - mismos textos de EMSAY;
   - mismas huellas (`sha256sum`).
   - Una copia de Run Scooter suele conservar textos como «las nuevas nuevas», «Orbe», los nombres de los mentores o el
     comentario `/* ---- engine.js ---- */`.
3. **Tu prueba de autoría:**
   - el certificado de la DNDA (ver `DERECHOS-DE-AUTOR.md`);
   - la historia de git desde el 5‑nov‑2026;
   - `docs/legal/HUELLAS.txt`;
   - la web publicada en GitHub Pages.
4. **Firma de la APK.** Con `apksigner verify --print-certs copia.apk` se ve el certificado de la copia. Si no es el de
   `SECURITY.md`, la APK no es tuya.

## 2. Dónde reclamar (de lo más rápido a lo más fuerte)

| Dónde está la copia | Cómo se reclama | Enlace |
|---|---|---|
| GitHub (un repositorio o una página copiada) | Aviso DMCA en el formulario de GitHub | https://github.com/contact/dmca |
| Google Play | Formulario de infracción de derechos de autor | https://support.google.com/legal/answer/3110420 |
| App Store de Apple | Formulario de disputa de contenido | https://www.apple.com/legal/internet-services/itunes/appstorenotices/ |
| itch.io | Aviso DMCA por el canal de su página legal | https://itch.io/docs/legal/terms |
| YouTube o TikTok (videos que venden la copia) | Formulario de derechos de autor de cada red | https://support.google.com/youtube/answer/2807622 · https://www.tiktok.com/legal/report/Copyright |
| Sitio web propio del infractor | Aviso al proveedor de hosting, que se encuentra con `whois`, y a Google | https://reportcontent.google.com |
| Colombia, persona identificable | Carta de cese (sección 4), conciliación en la DNDA, acción civil o denuncia penal | https://www.derechodeautor.gov.co |

Los enlaces pueden cambiar: si uno no abre, busca «copyright infringement form» más el nombre de la plataforma.

## 3. Plantilla de aviso de retiro (DMCA / infracción de derechos de autor)
Sirve para GitHub, Google Play, itch.io, hosting y redes sociales. Muchas plataformas la piden en inglés; aquí va en los dos
idiomas.

**Español**
```
Asunto: Aviso de infracción de derechos de autor – Run Scooter

Soy [NOMBRE LEGAL COMPLETO], autor y titular de los derechos del videojuego «Run Scooter»
(código, textos, diseño y música), publicado desde el 5 de noviembre de 2026 en
https://juanfeliperico369-stack.github.io/RunRunZero/ y en el repositorio
https://github.com/juanfeliperico369-stack/RunRunZero. [Registro DNDA n.º XXXX, si ya lo tienes.]

El contenido en [URL EXACTA DE LA COPIA] reproduce mi obra sin autorización:
[describe: «es una copia del archivo index.html con el mismo código y los mismos textos»,
«la APK contiene mi juego con otro nombre», etc.].

Solicito retirar o deshabilitar el acceso a ese contenido.

Declaro de buena fe que el uso descrito no está autorizado por mí, por mi representante ni por la ley.
Declaro, bajo pena de falso testimonio, que la información de este aviso es exacta y que soy el titular
de los derechos o estoy autorizado para actuar en su nombre.

Contacto: [CORREO DE CONTACTO PARA RECLAMOS] · [DIRECCIÓN POSTAL] · [TELÉFONO]
Firma: [NOMBRE LEGAL COMPLETO]      Fecha: [AAAA-MM-DD]
```

**English**
```
Subject: Copyright infringement notice (DMCA) – Run Scooter

I am [FULL LEGAL NAME], the author and copyright owner of the video game "Run Scooter"
(source code, text, visual design and music), published since November 5, 2026 at
https://juanfeliperico369-stack.github.io/RunRunZero/ and
https://github.com/juanfeliperico369-stack/RunRunZero. [Colombian DNDA registration no. XXXX, if any.]

The material at [EXACT URL OF THE COPY] reproduces my work without authorization:
[describe the copying].

Please remove or disable access to this material.

I have a good faith belief that use of the material in the manner complained of is not authorized
by the copyright owner, its agent, or the law. I swear, under penalty of perjury, that the information
in this notification is accurate and that I am the copyright owner or am authorized to act on behalf
of the owner.

Contact: [CONTACT EMAIL FOR CLAIMS] · [POSTAL ADDRESS] · [PHONE]
Signature: [FULL LEGAL NAME]      Date: [YYYY-MM-DD]
```

Usa un **correo de contacto aparte para reclamos**, no tu correo personal: el aviso puede hacerse público (GitHub publica los
avisos DMCA en `github/dmca`). La plataforma puede enviar tus datos al infractor.

## 4. Carta de cese y desista (cuando sabes quién es)
```
[Ciudad], [fecha]

Señor(a) [NOMBRE DEL INFRACTOR / EMPRESA]
[Dirección o correo]

Asunto: Requerimiento para cesar el uso no autorizado de la obra «Run Scooter»

Soy el autor y titular de los derechos patrimoniales y morales del videojuego «Run Scooter»,
protegido por la Decisión Andina 351 de 1993, la Ley 23 de 1982 y el Convenio de Berna,
[y registrado en la Dirección Nacional de Derecho de Autor con el n.º XXXX].

He verificado que usted [reproduce / distribuye / vende / modificó] mi obra en [lugar y URL],
sin mi autorización previa y escrita.

Le solicito que, dentro de los cinco (5) días hábiles siguientes a esta comunicación:
1. Retire la obra y cualquier copia o adaptación de todos los sitios y tiendas.
2. Se abstenga de usarla en el futuro.
3. Me informe por escrito el número de descargas y los ingresos obtenidos.

Si no recibo respuesta, acudiré a las acciones civiles, a la conciliación y a la denuncia penal que
correspondan, sin más aviso.

Atentamente,
[NOMBRE LEGAL COMPLETO] · [documento] · [correo de reclamos]
```

## 5. Rutas legales en Colombia
- **Conciliación.** El Centro de Conciliación y Arbitraje de la DNDA ayuda a llegar a un acuerdo con el infractor. Es rápida
  y de bajo costo.
- **Proceso ante la DNDA (funciones de juez).** La Subdirección de Asuntos Jurisdiccionales resuelve demandas por infracción
  de derechos de autor (Código General del Proceso, art. 24). Puede ordenar el retiro y fijar indemnizaciones.
- **Juez civil.** Para indemnizaciones grandes.
- **Denuncia penal**, ante la Fiscalía: el Código Penal (Ley 599 de 2000, arts. 270 a 272, modificados por la Ley 1032 de
  2006) castiga la violación de los derechos morales y patrimoniales de autor, y la elusión de medidas de protección.
- **Plazos.** Actúa pronto y conserva toda la prueba con fecha.

## 6. Si te reclaman a ti (contraaviso)
Si una plataforma retira tu juego por un aviso falso, puedes enviar un **contraaviso**. En GitHub está en
https://github.com/contact/dmca-notice-counter. Explica que la obra es tuya y adjunta la prueba de la sección 1.

## 7. Prevención (ya hecha o fácil)
- [x] `AVISO-LEGAL.md`: todos los derechos reservados.
- [x] Las APK firmadas con llaves propias; las huellas, publicadas en `SECURITY.md`.
- [x] Huellas SHA‑256 de la obra con `node tools/huellas.mjs`.
- [ ] Registro en la DNDA y marca en la SIC (ver `DERECHOS-DE-AUTOR.md`).
- [ ] Una alerta de Google con «Run Scooter» y «EMSAY Orbe» para enterarte de copias.
- [ ] Revisar cada mes Google Play e itch.io buscando «Run Scooter».
