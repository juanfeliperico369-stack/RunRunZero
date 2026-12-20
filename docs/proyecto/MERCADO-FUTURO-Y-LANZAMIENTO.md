# Run Scooter: mercado, futuro y lanzamiento

*Investigación, simulación y plan · juego en versión 2.6.0, actualizado a la 2.7.0 (§ 10) · diciembre de 2026*

> **Cómo leer este documento.** Las cifras de mercado vienen de fuentes públicas, enlazadas al final de cada sección y consultadas el 17 de diciembre de 2026. Las proyecciones de ingresos (sección 4) son **estimaciones propias**, no promesas. Lo que no se pudo confirmar dice **«por confirmar»**.

**En una frase:** Run Scooter llega a un mercado enorme y saturado; su ventaja es funcionar sin internet en teléfonos baratos, tener identidad propia (EMSAY y Orbe) y ser colombiano. Los anuncios en Latinoamérica pagan poco: el valor está en la comunidad, los patrocinios locales, las convocatorias y una versión premium.

---

## 1. Mercado actual

### 1.1 Tamaño del mercado

- **Global:** según Newzoo, los juegos facturaron 201 600 millones de USD en 2025; el móvil, 113 300 millones (+10,7 %), con 121 100 millones esperados en 2026. No incluye publicidad.
- **Menos descargas:** Sensor Tower contó más de 50 000 millones de descargas de juegos móviles en 2025 (−7 %), mientras las compras dentro de la app llegaron a 82 000 millones de USD (+1,4 %). En el primer semestre de 2026 las descargas cayeron 12 %. Cada instalación cuesta más.
- **Hypercasual y casual:** según AppMagic, entre los juegos más taquilleros (dic. 2024–nov. 2025) el 65 % es midcore, el 34 % casual y solo el 1 % hypercasual. Aun así, las compras en hypercasual casi se duplicaron en un año (de 367 a 689 millones de USD) gracias al modelo **híbrido** (anuncios más compras, casi siempre con pase de temporada).
- **Corredores sin fin:** no hay una cifra pública y confiable del subgénero. **Por confirmar** (está en informes pagos).

### 1.2 Referentes (solo como comparación de mercado)

| Juego | Dato | Qué enseña |
|---|---|---|
| Subway Surfers (SYBO, 2012) | 2.º más descargado de 2025 (Sensor Tower); 4 800–4 900 millones de descargas históricas; su repunte se atribuye a TikTok | Actualizaciones constantes y clips cortos |
| Temple Run 1 y 2 (Imangi, 2011) | Más de 1 000 millones de descargas sumadas | Un gesto = una acción |
| Jetpack Joyride (Halfbrick, 2011) | Sigue en las listas de mejores corredores | Misiones cortas dan meta a cada partida |

### 1.3 Latinoamérica y Colombia

- **Latinoamérica (Newzoo, 2025):** 372,3 millones de jugadores (+4,5 %), 8 300 millones de USD (+6,4 %) y 170,9 millones de pagadores: unos 48,5 USD por pagador al año (cálculo propio).
- **Colombia:** las cifras no coinciden. Statista (vía Valora Analitik) estima más de 500 millones de USD en 2025 y unos 28 millones de usuarios; Forbes Colombia, más de 800 millones en 2024. Según el DANE, el 31,4 % de las personas de 5 años o más juega o descarga videojuegos en línea.
- **Dispositivos:** Android tiene entre el 75 % y el 87 % del uso móvil en Colombia según el mes (StatCounter, 2026). El celular más vendido de la región en 2025 fue el Samsung Galaxy A06, de gama de entrada (Counterpoint).
- **Conectividad:** 49,1 millones de accesos a internet móvil (92 % de la población, primer trimestre de 2025), con predominio del 4G. Según la Encuesta de Calidad de Vida 2025 del DANE, citada por MinTIC, el 73,9 % de los hogares tiene internet (56,9 % en zonas rurales): **uno de cada cuatro hogares sigue sin conexión**.
- **Ventaja:** un archivo liviano que funciona sin internet encaja con planes prepago y teléfonos de gama baja.

### 1.4 Tiendas, cuotas y comisiones

| Canal | Entrada | Comisión |
|---|---|---|
| Google Play | 25 USD, una vez | 15 % sobre el primer millón de USD al año; 30 % después; suscripciones 15 % |
| App Store | 99 USD al año | 15 % con el Small Business Program (hasta 1 millón de USD); 30 % estándar |
| Steam | 100 USD por juego, recuperable al pasar 1 000 USD | 30 % (25 % y 20 % en tramos altos, según fuente secundaria) |
| itch.io | 0 | Reparto abierto: 10 % por defecto; el autor elige, incluso 0 % |
| Poki / CrazyGames | 0 | Reparto de publicidad negociado, sin porcentaje público |

- **Requisito de Google Play (verificado en su página de ayuda):** las cuentas personales creadas después del 13 de noviembre de 2023 necesitan **al menos 12 testers inscritos de forma continua durante los últimos 14 días** antes de pedir producción (antes eran 20). Si alguien se sale, el conteo puede reiniciarse: conviene reclutar 20–25.
- **Verificación de desarrolladores Android:** rige desde el 30 de septiembre de 2026 en Brasil, Indonesia, Singapur y Tailandia, y llegará a todo el mundo en 2027 (mes **por confirmar**). Un APK fuera de Play, como el de itch.io, necesitará un desarrollador verificado: 25 USD para distribución completa o una cuenta gratuita limitada a 20 dispositivos.

### 1.5 PWA y portales web

- **Poki** dice tener unos 100 millones de jugadores al mes (dato propio); **CrazyGames** reporta entre 35 y 60 millones según la fuente. Ambos exigen su SDK y negocian condiciones.
- Run Scooter ya es HTML5: entrar cuesta poco en técnica. Hay que cuidar la carga, los controles táctiles y de teclado, y no mezclar anuncios propios con los del portal.
- **itch.io** sirve de vitrina: versión web gratis, APK y «paga lo que quieras».

**Fuentes:** [Newzoo vía PocketGamer.biz](https://www.pocketgamer.biz/global-games-revenue-surpasses-200bn-for-the-first-time-mobile-generates-113bn/) · [Newzoo vía GameDev.net](https://gamedev.net/news/newzoo-global-games-market-made-over-200bn-in-2025-r4026/) · [Sensor Tower 2025](https://www.pocketgamer.biz/over-95000-mobile-games-were-downloaded-every-minute-in-2025) · [Sensor Tower 1S 2026](https://www.pocketgamer.biz/mobile-gaming-iap-dipped-2-as-ad-spend-climbed-in-h1-2026/) · [AppMagic, monetización 2025](https://appmagic.rocks/files/img-blog/EN_Monetization_Report_2025.pdf) · [AppMagic, LiveOps 2025](https://investgame.net/wp-content/uploads/2026/01/2026-01-15-LiveOps_Report_2025_EN.pdf) · [Sensor Tower, State of Gaming 2026](https://gamedevreports.substack.com/p/sensor-tower-state-of-gaming-2026) · [SYBO, 15 años](https://www.pocketgamer.biz/sybo-mathias-gredal-norvig-subway-surfers-15-years/) · [Subway Surfers y TikTok](https://gamesbeat.com/subway-surfers-reaches-4b-lifetime-downloads/) · [Temple Run](https://www.pocketgamer.biz/how-did-temple-run-reach-1-billion-downloads) · [Mejores corredores](https://www.pocketgamer.com/ios/best-auto-runner-games-ios) · [Newzoo LATAM](https://gamesbeat.com/latin-america-defies-game-stagnation-with-372-3m-players-and-8-3b-in-2025-revenues/) · [Valora Analitik](https://www.valoraanalitik.com/?p=505084) · [Forbes Colombia](https://forbes.co/negocios/el-crecimiento-del-mercado-gamer-en-colombia-2025) · [ITSitio (DANE)](https://www.itsitio.com/co/gaming/colombia-supera-los-10-millones-de-gamers-la-pantalla-ahora-se-adapta-a-cada-forma-de-jugar/) · [StatCounter](https://gs.statcounter.com/os-market-share/mobile/colombia) · [Counterpoint vía GSMArena](https://www.gsmarena.com/counterpoint_samsung_galaxy_a06_was_the_bestselling_phone_in_latam_for_2025-news-71620.php) · [MinTIC, accesos](https://mintic.gov.co/portal/inicio/Sala-de-prensa/Noticias/404518:Colombia-cerro-el-primer-trimestre-de-2025-con-mas-de-49-millones-de-accesos-moviles-a-Internet) · [MinTIC, hogares](https://mintic.gov.co/portal/inicio/Sala-de-prensa/Noticias/437305:Gobierno-Petro-conecto-3-5-millones-de-hogares-en-tres-anos-y-por-primera-vez-mas-de-la-mitad-de-los-hogares-rurales-tienen-internet) · [Google Play, tarifas](https://support.google.com/paymentscenter/answer/112622) · [Google Play, cuota](https://support.google.com/googleplay/android-developer/answer/6112435) · [Google Play, pruebas](https://support.google.com/googleplay/android-developer/answer/14151465) · [Android Authority](https://www.androidauthority.com/google-play-app-testing-requirement-3510580) · [Apple Small Business Program](https://developer.apple.com/app-store/small-business-program/) · [Apple, inscripción](https://developer.apple.com/support/enrollment/) · [Steam Direct](https://partner.steamgames.com/doc/gettingstarted/appfee) · [Tramos de Steam](https://www.steampageanalyzer.com/blog/steam-direct-fee-explained) · [itch.io](https://itch.io/updates/introducing-open-revenue-sharing) · [Verificación Android](https://developer.android.com/developer-verification/guides/faq) · [Help Net Security](https://www.helpnetsecurity.com/2026/11/20/android-developer-verification-power-users/) · [Poki 2025](https://poki.com/blog/2025-at-poki-a-year-in-review) · [Poki vs. CrazyGames](https://tech-insider.org/crazygames-vs-poki-vs-coolmath-games-2026/)

---

## 2. Análisis FODA

| | |
|---|---|
| **Fortalezas** | Sin internet y liviano · motor propio sin librerías · estética EMSAY y edición neón únicas · historia de 113 páginas con referencias literarias · 17 vehículos, entregas con anillo de precisión, esquinas con decisión y «Carrera del día» · gratis y sin anuncios · origen colombiano, buena historia para prensa |
| **Debilidades** | Un solo autor · sin datos de retención · sin inglés ni portugués · sin funciones sociales en línea · sin presupuesto de marketing · muchas mecánicas para un juego casual · dos ediciones pueden confundir en la tienda |
| **Oportunidades** | Latinoamérica crece y es Android · Brasil y su BIG Festival (inscripción gratis) · portales web con millones de jugadores · TikTok, Reels y Shorts · cultura de ciclovía, bici, skate y patines → patrocinios · convocatorias públicas · modelo híbrido |
| **Amenazas** | Gigantes con presupuestos enormes · adquisición cara · anuncios que pagan poco en la región · clones (un HTML se copia fácil) · reglas cambiantes de Google · privacidad de menores · depender de una tienda |

---

## 3. Qué cambiar y mejorar (por prioridad)

**P0 · antes de abrir Google Play**

1. **Primer minuto:** tutorial jugable de 30–60 segundos y uno o dos vehículos al inicio; el resto se desbloquea. El D1 se decide aquí.
2. **Gama de entrada:** perfil gráfico «bajo» automático; meta de 60 fps (mínimo 30) en un equipo tipo Galaxy A06; medir memoria, temperatura y batería.
3. **Medición anónima:** contadores agregados, sin cuentas ni datos personales, para D1/D7/D30, duración de sesión y punto de abandono; registro de fallos.
4. **Accesibilidad:** modo sin destellos en la edición neón (fotosensibilidad), paletas para daltonismo, texto grande, controles para una mano y para zurdos, botones o gestos, alto contraste en la historia, pausa siempre y volumen separado de música y efectos.
5. **Localización:** inglés y portugués de Brasil; primero interfaz, ficha y capturas; la historia por capítulos.
6. **Una sola identidad:** decidir si Original y Orbe son dos modos de una app o dos fichas bien explicadas.

**P1 · primeros tres meses**

7. **Fantasma de la mejor carrera:** local primero; luego compartible con un código de semilla.
8. **Postal para compartir:** imagen 9:16 con estilo de portada EMSAY, puntaje, barrio, vehículo y semilla del día.
9. **Tabla del reto diario:** solo alias; validación mínima en servidor (repetir la partida con la semilla) contra trampas. Sin servidor: tablas por grupo con un código.
10. **Misiones diarias y «número del mes» de la revista.**

**P2 · de 6 a 12 meses:** temporadas por barrio de Orbe y por ciudades reales (patrocinables), versión de PC con teclado y mando, modo foto, y probar la PWA en Safari antes de pagar la cuota de Apple.

---

## 4. Simulación de escenarios a 12 y 24 meses

> **Son estimaciones, no promesas.** No incluyen impuestos (IVA, retenciones), costos, patrocinios ni convocatorias.

**Supuestos**

- **Retención:** GameAnalytics (datos de 2025) da una mediana de D1 ≈ 22 %, D7 ≈ 4 % y D30 ≈ 0,7 %; el 10 % mejor, D1 ≈ 40 %, D7 ≈ 12 % y D30 ≈ 4 %. El pesimista va cerca de la mediana; el optimista, cerca del 10 % mejor.
- **Días de juego por jugador:** curva ajustada entre D1 y D30, sumada hasta 365 días (cálculo propio).
- **Anuncios:** solo con recompensa y opcionales. El eCPM con recompensa en Android ronda **2 USD en Latinoamérica y 9–13 USD en EE. UU.**; uso 2 y 10. ARPDAU = eCPM × anuncios vistos por jugador activo al día (0,6 / 1 / 1,5) ÷ 1 000. Queda bajo el rango hypercasual de 0,03–0,08 USD, que incluye anuncios forzados.
- **Compras:** conversión de 0,3 / 0,8 / 1,5 % de las instalaciones y gasto por pagador de 2,5 / 3,5 / 5 USD (supuestos propios).
- **Comisiones:** Google 15 %, itch.io 10 %, Steam 30 %. **Instalaciones:** Android más web (supuestos propios).

**Pesimista** · sin prensa ni clips virales · 95 % Latinoamérica · D1/D7/D30 = 20 / 2,4 / 0,5 %

| Concepto | 12 meses | 24 meses |
|---|---|---|
| Jugadores nuevos acumulados | 5 000 | 12 000 |
| Días de juego por jugador | ≈ 2,1 | ≈ 2,1 |
| Jugadores activos diarios (promedio) | ≈ 30 | ≈ 35 |
| ARPDAU de anuncios | 0,0014 USD | 0,0014 USD |
| Anuncios | 15 USD | 35 USD |
| Compras (0,3 % × 2,5 USD) | 38 USD | 90 USD |
| itch.io | 45 USD | 105 USD |
| **Bruto / neto** | **≈ 100 / 90 USD** | **≈ 230 / 205 USD** |

**Base** · lanzamiento ordenado, comunidad local y algo de prensa · 90 % Latinoamérica · D1/D7/D30 = 28 / 6,2 / 2 %

| Concepto | 12 meses | 24 meses |
|---|---|---|
| Jugadores nuevos acumulados | 40 000 | 110 000 |
| Días de juego por jugador | ≈ 4,6 | ≈ 4,6 |
| Jugadores activos diarios (promedio) | ≈ 500 | ≈ 690 |
| ARPDAU de anuncios | 0,0028 USD | 0,0028 USD |
| Anuncios | 520 USD | 1 420 USD |
| Compras (0,8 % × 3,5 USD) | 1 120 USD | 3 080 USD |
| itch.io | 600 USD | 1 600 USD |
| **Bruto / neto** | **≈ 2 240 / 2 010 USD** | **≈ 6 100 / 5 470 USD** |

**Optimista** · clip viral o destacado en un portal, versión en Steam · 80 % Latinoamérica · D1/D7/D30 = 38 / 10,5 / 4 %

| Concepto | 12 meses | 24 meses |
|---|---|---|
| Jugadores nuevos acumulados | 250 000 | 800 000 |
| Días de juego por jugador | ≈ 8,4 | ≈ 8,4 |
| Jugadores activos diarios (promedio) | ≈ 5 700 | ≈ 9 150 |
| ARPDAU de anuncios | 0,0054 USD | 0,0054 USD |
| Anuncios | 11 270 USD | 36 080 USD |
| Compras (1,5 % × 5 USD) | 18 750 USD | 60 000 USD |
| itch.io y Steam | 3 200 USD | 20 000 USD |
| **Bruto / neto** | **≈ 33 200 / 30 100 USD** | **≈ 116 100 / 102 300 USD** |

**Lectura:** lo que más mueve el resultado es el **número de jugadores** y la **retención a 30 días**, no la cantidad de anuncios. Una sola convocatoria como Crea Digital (hasta 100 millones de COP en 2026) supera el escenario base a 24 meses.

**Fuentes:** [GameAnalytics 2026](https://gamedevreports.substack.com/p/gameanalytics-mobile-and-pc-game) · [Retención 2026](https://investgame.net/wp-content/uploads/2026/01/2026-01-20-Mobile_retention_benchmarks_2026.pdf) · [AppAgent](https://appagent.com/?p=61637) · [Appodeal, eCPM](https://appodeal.com/the-mobile-ecpm-report-updated-q4-2024-view) · [Playio, eCPM](https://blog.playio.co/mobile-game-ecpm-benchmarks-2026) · [Adnimation](https://www.adnimation.com/?p=14962) · [Playio, ARPDAU](https://blog.playio.co/arpdau-benchmarks-mobile-games)

---

## 5. Modelos de ingreso recomendados

| Modelo | Sin dañar la experiencia | Precio orientativo (estimación) |
|---|---|---|
| Anuncio con recompensa | Solo si el jugador lo pide: revivir una vez o duplicar monedas; tope diario; nunca forzado; no personalizado | — |
| Pase de temporada cosmético («Suscripción EMSAY») | Portadas, trajes y estelas; carril gratis y de pago; sin ventajas | 1,99–2,99 USD |
| Paquete sin anuncios | Quita anuncios y regala una portada exclusiva | 2,99 USD |
| Premium en itch.io o Steam | «Paga lo que quieras» en itch.io; precios regionales en Steam | 4–5 USD |
| Licencias y patrocinio | Barrio o «Carrera del día» patrocinada, una ciclovía o ciudad real, marcas de bicis y patines, comercios locales; siempre marcado como patrocinio | Por temporada |
| Mercancía EMSAY | Revista impresa con la historia, afiches, calcomanías y camisetas por demanda | Según margen |

Para vender patrocinios: CoCrea administra un incentivo tributario para quien invierte o dona a proyectos creativos aprobados (Actualícese habla de una deducción de hasta el 165 %; **por confirmar** con CoCrea y un contador).

---

## 6. Plan de lanzamiento de 90 días

Semana 1 = lunes 4 de enero de 2027.

| Semanas | Acciones |
|---|---|
| 1–2 | Cuenta de Google Play · política de privacidad · ficha en tres idiomas · página de itch.io con kit de prensa · **BIG Festival antes del 15 de enero** · reclutar 20–25 testers · grabar 20 clips verticales |
| 3 | Arranca la prueba cerrada (14 días) · tres clips por semana en TikTok, Reels y Shorts · sede colombiana de la Global Game Jam (25–31 ene.) para red y testers |
| 4–5 | Prueba cerrada, encuesta corta y correcciones; mantener 12 testers o más |
| 6 | Pedir producción · enviar a CrazyGames y Poki · nota de prensa |
| 7–8 | Lanzamiento suave en Colombia · colectivos de ciclovía y bici, clubes de patinaje y skate de Medellín y Bogotá · 10–20 creadores pequeños con acceso anticipado y reto con semilla propia |
| 9 | Prensa: Enter.co, Xataka Colombia e Infobae Tecno; en Brasil, Omelete, TecMundo y Olhar Digital (contactos por confirmar) |
| 10 | **Domingo 7 de marzo: evento «Carrera del día»** con semilla especial, transmisión en vivo y premio simbólico (portada EMSAY con el alias del ganador); si hay permiso, punto de juego cerca de una ciclovía |
| 11–12 | Revisar KPI · primera actualización · activar el anuncio con recompensa solo si la retención cumple |
| 13 | Informe de 90 días · decidir monetización · preparar gamescom latam y BAM · seguir Crea Digital 2027 |

**Eventos verificados**

| Evento | Fecha | Estado |
|---|---|---|
| BIG Festival en gamescom latam (São Paulo) | 22–25 abr. 2027 | Inscripción gratis hasta el 15 ene. |
| Global Game Jam | 25–31 ene. 2027 | Sedes colombianas por confirmar |
| GDC (San Francisco) | 1–4 mar. 2027 | El IGF 2027 cerró inscripciones en sep. 2026 |
| Steam Next Fest | 14–21 jun. 2027 | La edición de febrero fue cancelada |
| BAM 18 (Bogotá) | 28 jun.–2 jul. 2027 | Videojuegos por confirmar |
| SOFA (Bogotá) y Colombia 4.0 | 2027 por confirmar | SOFA 2026 mostró 32 juegos colombianos en desarrollo (Enter.co) |

**Metas (KPI) a 90 días**

| KPI | Meta |
|---|---|
| Testers en prueba cerrada | ≥ 12 durante 14 días seguidos (ideal 20) |
| Jugadores nuevos (Android + web) | 5 000 |
| Retención D1 / D7 / D30 | ≥ 28 % / 6 % / 2 % |
| Sesiones sin fallos | ≥ 99 % |
| Calificación en Google Play | ≥ 4,3 con 50 reseñas o más |
| Participación en la «Carrera del día» | ≥ 15 % de los activos diarios |
| Postales compartidas | ≥ 3 % de las partidas terminadas |
| Clips publicados | ≥ 36; uno con más de 50 000 vistas |
| Prensa y creadores | ≥ 5 notas y ≥ 10 creadores |

**Fuentes:** [gamescom latam y BIG Festival 2027](https://gamesbeat.com/gamescom-latam-opens-speaker-call-and-free-indie-game-submissions-for-2027/) · [Global Game Jam 2027](https://www.gamespress.com/Global-Game-Jam-2027-Opens-Jammer-Registration-and-Launches-First-Ever) · [GDC 2027](https://gamesbeat.com/gdc-festival-of-gaming-will-change-for-2027-with-fewer-days-and-a-business-hall-mark-deloura/) · [IGF](https://igf.com/submission-info/) · [Steam, eventos](https://partner.steamgames.com/doc/marketing/upcoming_events) · [Next Fest cancelado](https://exputer.com/news/industry/steam-next-fest-february-2027-cancelled/) · [BAM 18](https://www.ccb.org.co/de-interes/noticias/el-bam-abre-convocatorias-para-su-edicion-18) · [SOFA 2026](https://www.enter.co/?p=587155)

---

## 7. Financiación y apoyos en Colombia

| Entidad | Programa | Qué se verificó | 2027 |
|---|---|---|---|
| MinTIC, MinCulturas y CoCrea | **Crea Digital** | 2026: categoría de videojuegos con hasta 100 millones de COP; abrió el 10 de marzo y eligió 18 proyectos en junio. Antes pedía una versión alfa | Por confirmar; revisar si un juego publicado califica |
| MinTIC | Crea Industria / Pique al Mercado | 2026: empresas de videojuegos y animación con proyectos en marcha | Por confirmar |
| MinTIC, MinComercio e iNNpulsa | Emprendimiento Digital | 2026: empresas constituidas con producto digital y ventas de al menos 1 millón de COP | Exige empresa |
| iNNpulsa | Convocatorias propias | Sin línea solo para videojuegos | Por confirmar |
| MinCiencias | Convocatorias | Sin línea de videojuegos; la convocatoria hallada de 2026 (ColombIA Inteligente) es de IA y cuántica | Por confirmar |
| MinCulturas | Concertación y Estímulos | Ahora un solo programa; sin línea de videojuegos hallada | Por confirmar |
| CoCrea | Convocatoria 2026 | Incentivo tributario para inversionistas y donantes | Útil para patrocinios |
| Ruta N (Medellín) | Medellín Next 2026 | Aceleradora tecnológica general (cerró el 31 jul.) | Por confirmar |
| Alcaldía de Bogotá y Proimágenes | Gente Convergente | 2026: formación y aceleración en videojuegos (cerró el 17 feb.) | Por confirmar; puede exigir residencia en Bogotá |
| Cámara de Comercio de Bogotá y Proimágenes | BAM | Edición 18: 28 jun.–2 jul. 2027 | Sección de videojuegos por confirmar |
| MinTIC | Colombia 4.0 | Evento principal de industrias creativas digitales | Fechas por confirmar |

**Fuentes:** [Crea Digital 2026](https://mintic.gov.co/portal/inicio/Sala-de-prensa/Noticias/428447:Colombia-potencia-su-industria-creativa-con-la-convocatoria-Crea-Digital-2026-enfocada-en-asistencia-tecnica-y-fortalecimiento-de-capacidades) · [18 seleccionados](https://mintic.gov.co/portal/inicio/Sala-de-prensa/Noticias/439225:Crea-Digital-2026-selecciono-los-18-proyectos-que-impulsaran-la-industria-creativa-digital-colombiana) · [Micrositio Crea Digital](https://mintic.gov.co/creadigital/871/w3-propertyvalue-1014235.html) · [Pique al Mercado](https://mintic.gov.co/portal/inicio/Sala-de-prensa/Noticias/433614:Nueva-oportunidad-para-la-industria-digital-llega-Pique-al-Mercado-para-impulsar-proyectos-creativos) · [Emprendimiento Digital](https://mintic.gov.co/portal/inicio/Sala-de-prensa/Noticias/433759:Gobierno-Nacional-abre-convocatorias-para-fortalecer-entidades-de-apoyo-y-emprendimientos-digitales-del-pais) · [iNNpulsa](https://www.innpulsacolombia.com/wp-content/uploads/2026/04/PPT-CONVOCATORIAS-ED-2026-1.pdf) · [MinCiencias](https://minciencias.gov.co/convocatorias) · [MinCulturas](https://mincultura.gov.co/transparencia/Documents/4-planeacion-presupuesto-e-informes/informes-de-empalme/informes-de-empalme-por-dependencias/Grupo%20de%20Convocatorias%20y%20Esti%CC%81mulos_26072026.pdf) · [CoCrea](https://colombiacrea.org/wp-content/uploads/2026/05/Comunicado-Convocatoria-2026.pdf) · [Actualícese](https://actualicese.com/deduccion-en-renta-hasta-del-165-para-inversionistas-y-donadores-de-cocrea-2026/) · [Ruta N](https://rutanmedellin.org/hubfs/ADENDATERMINOSDE%20PARTICIPACIONMEDELLINNEXT.pdf?hsLang=es) · [Gente Convergente](https://bogota.gov.co/mi-ciudad/cultura-recreacion-y-deporte/convocatorias-gente-convergente-animacion-y-videojuegos-en-bogota-2026) · [Videojuegos en el BAM 2026](https://bogota.gov.co/mi-ciudad/cultura-recreacion-y-deporte/bogota-fortalece-su-liderazgo-en-industrias-creativas-digitales-2026)

---

## 8. Riesgos y cómo cubrirse

| Riesgo | Cómo cubrirse |
|---|---|
| **Copias y clones** | Registrar en la DNDA el juego como soporte lógico y, aparte, la historia, la música y el arte (no se registra como una sola obra; la entidad dice que es gratis: confirmar). Guardar el historial fechado del repositorio y un aviso de autoría. Ante un clon, usar los formularios de propiedad intelectual de cada tienda (aviso DMCA en EE. UU.) |
| **Marca** | Buscar antecedentes en la SIC y registrar «Run Scooter» y «EMSAY» en las clases 9 (software de juego) y 41 (entretenimiento); 16 y 25 si hay mercancía. Las tasas 2026 están en la Resolución 6167 de 2026 y ya se anunciaron las de 2027: verificar valor y descuento para microempresas |
| **Privacidad de menores** | Sin datos personales, solo alias, sin chat y anuncios no personalizados. La regla COPPA reformada es obligatoria desde el 22 de abril de 2026: pide consentimiento verificable de los padres para compartir datos de menores de 13 años con terceros para publicidad dirigida. En Colombia, el artículo 7 de la Ley 1581 de 2012 prohíbe tratar datos de menores salvo los de naturaleza pública |
| **Depender de una tienda** | Mantener PWA, itch.io y portales; preparar la verificación Android de 2027; respaldar las llaves de firma |
| **Trampas en la tabla diaria** | Validar con la semilla y ocultar puntajes imposibles |
| **Agotamiento del autor** | Temporadas pequeñas y calendario realista; automatizar compilación y pruebas |

**Fuentes:** [DNDA y videojuegos](https://www.asuntoslegales.com.co/actualidad/asi-funciona-el-registro-de-derechos-de-autor-para-los-juegos-de-video-ante-la-dnda-3297704) · [Decreto 1360 de 1989](https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=10575) · [Resolución 6167 de 2026](https://normograma.com/keralty/compilacion/docs/resolucion_superindustria_6167_2026.htm) · [Tasas SIC 2027](https://www.asuntoslegales.com.co/consultorio/las-nuevas-tasas-oficiales-de-la-sic-para-el-2027-4512516) · [Regla COPPA](https://www.govinfo.gov/content/pkg/FR-2025-04-22/html/2025-05904.htm) · [Davis Polk](https://www.davispolk.com/insights/client-update/ftc-prioritizes-coppa-enforcement-new-compliance-obligations-take-effect) · [Ley 1581 de 2012](https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=49981)

---

## 9. Próximos pasos

1. **Antes del 15 de enero de 2027:** inscribir Run Scooter en el BIG Festival.
2. Hacer los cambios P0: primer minuto, gama baja, medición anónima, accesibilidad, inglés y portugués.
3. Abrir la cuenta de Google Play, reclutar 20–25 testers e iniciar la prueba cerrada.
4. Publicar la página de itch.io con versión web, APK y kit de prensa.
5. Grabar 20 clips verticales y publicar tres por semana.
6. Registrar en la DNDA y buscar antecedentes de marca en la SIC.
7. Hacer el evento «Carrera del día» el domingo 7 de marzo de 2027.
8. Con los datos de 90 días, decidir monetización y armar el paquete de patrocinio.
9. Seguir Crea Digital 2027, Gente Convergente, BAM 18 y Steam Next Fest de junio.

---

## 10. Actualización 19‑dic‑2026 (versión 2.7.0): simulación Monte Carlo

Las tablas de la § 4 son tres escenarios fijos. Para ver **qué tan probable** es cada resultado, `tools/mercado-sim.mjs`
corre 20 000 futuros posibles con los mismos rangos de la § 4, muestreados al azar con una semilla fija, así que da siempre lo
mismo. Para repetirlo: `node tools/mercado-sim.mjs`.

**Qué varía en cada futuro** (supuestos propios, apoyados en las fuentes de la § 4):
- **Instalaciones en 24 meses:** lognormal con mediana de 15 000 sin plan y de 60 000 con el plan de 90 días de la § 6.
- **Retención a 30 días:** entre 0,5 % y 4 %. Los días de juego salen de la misma curva de la § 4, y el fantasma diario puede
  sumar hasta un 25 %.
- **Anuncios con recompensa:** ARPDAU entre 0,0014 y 0,0054 USD.
- **Compras:** conversión entre 0,3 % y 1,5 %, con un gasto de 2,5 a 5 USD.
- **Premium** en itch.io y Steam: entre 0,1 % y 0,6 % de los jugadores, a 3–5 USD.
- **Viralidad de la postal:** cada jugador trae entre 0 y 0,15 jugadores más.

**Resultado:** USD netos acumulados a 24 meses, sin impuestos, costos, patrocinios ni convocatorias.

| | P10 (malo) | P50 (lo típico) | P90 (bueno) | Probabilidad de pasar 5 000 USD | Instalaciones (mediana) |
|---|---|---|---|---|---|
| Sin plan de lanzamiento | 172 | 790 | 3 570 | 5,9 % | 16 509 |
| **Con el plan de 90 días** | **685** | **3 121** | **13 795** | **34,7 %** | **64 925** |
| Todos los futuros | 268 | 1 580 | 9 055 | 20,3 % | 32 940 |

**Qué pesa más** (correlación de rangos con el ingreso neto, de 0 a 1):

| Supuesto | Peso |
|---|---|
| Número de instalaciones | **0,97** |
| Conversión a compras | 0,15 |
| Retención a 30 días | 0,08 |
| ARPDAU de anuncios | 0,07 |
| Viralidad de la postal | 0,04 |

En la mediana, el dinero sale así: 451 USD de anuncios, 683 USD de compras y 310 USD de premium.

**Lectura para decidir:**
1. **El plan de lanzamiento casi cuadruplica la mediana** (de 790 a 3 121 USD) y multiplica por seis la probabilidad de pasar
   5 000 USD. Lo que más rinde es conseguir jugadores: comunidad, prensa local, colegios, ciclovías y creadores, como en la § 6.
2. **La postal y el fantasma no hacen rico a nadie por sí solos**: su peso directo es pequeño (0,04). Su valor está en que cada
   partida produce una imagen para compartir, el combustible barato del plan de 90 días, y en que el fantasma da un motivo para
   volver cada día.
3. **Ninguna cifra reemplaza una convocatoria.** Crea Digital, con hasta 100 millones de COP en 2026, supera el P90 de todos
   los futuros. Postular sigue siendo la primera tarea de negocio (§ 7).
4. **Qué medir primero**, en una prueba cerrada con 20 personas, antes de gastar en anuncios: que 15 de 20 completen una
   entrega, que 6 vuelvan en 7 días y cuántas comparten una postal. Así cambian los rangos de arriba por números propios.

**Cambios al juego que esta simulación recomienda**, en orden:
1. Un **código de la carrera del día** para retar a un amigo sin servidor (la distancia y la fecha en 6 letras).
2. **Inglés y portugués**, para que las instalaciones no dependan solo de Colombia.
3. **Una ficha de tienda** con las postales reales como capturas y un video de 20 s del fantasma.

## 11. Actualización 20‑dic‑2026 (versión 2.8.0): el reto entre amigos
- **Por qué importa:** retar a otro y compartir un resultado es lo que hace que un juego diario se riegue de boca en boca.
  Los rompecabezas diarios lo lograron con un texto corto. El código de reto hace eso mismo sin servidor ni datos
  personales: cada código compartido es un enlace que trae a otro jugador.
- **Cómo medirlo sin espiar:** el reto no envía nada. Para estimar el efecto sin rastrear a nadie, se cuentan las visitas a
  la web con `#reto=` en un contador agregado de la tienda o de Pages, si algún día se activa, siempre con el aviso al
  jugador.
- **En el lanzamiento:** hacer del «reto del día» el centro de las redes. Cada día se publica un código del autor para
  que la comunidad intente superarlo, y la postal es la pieza visual.

