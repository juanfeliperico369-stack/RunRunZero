# El negocio de Run Scooter

*26‑dic‑2026. Las cifras de ingresos son estimaciones propias, no promesas. Se repiten con `node tools/negocio-sim.mjs`.*

## 1. En corto
- **Sin plan de difusión**, lo más probable es ganar unos **270 USD en dos años**, menos que los 447 USD que cuesta estar en todas las tiendas.
- **Con una comunidad pequeña** (el caso que veo más realista empezando sin contactos), unos **600 USD**. Cubre los costos 6 de cada 10 veces.
- **Con el plan de lanzamiento y comunidad completo**, lo más probable son unos **1.900 USD**, y 1 de cada 6 simulaciones pasa de 5.000 USD.
- **Lo que mueve la aguja es cuánta gente llega**, no el precio ni la cantidad de anuncios. Por eso conviene entrar a las tiendas de a una.

Estas cifras son más bajas que las del informe de la 2.7 (`docs/proyecto/MERCADO-FUTURO-Y-LANZAMIENTO.md`). Aquel suponía 15.000 y 60.000 instalaciones; este supone 3.000 y 25.000, más prudente para un juego nuevo sin presupuesto.

## 2. Cómo se cobra
| Dónde | Qué recibe el jugador | De dónde sale el dinero |
|---|---|---|
| Play Store y App Store | Gratis, empieza de cero y gana todo jugando | Un aviso al terminar cada nivel, «Todo abierto» a 3 USD, una llave a 0,49 USD y propinas |
| Web | Gratis y todo abierto | Donación, y los avisos propios de EMSAY |
| Windows, Mac y Linux | Descarga gratis | Donación |
| Steam, Epic, Microsoft y Amazon | Todo abierto y sin avisos, 3 USD | La venta |

**La regla que no se rompe:** nada es exclusivo de compra. `tools/campana.mjs` lo comprueba: los 100 niveles entregan los 16 vehículos y los 101 estilos. Quien compra «Todo abierto» sigue su historia donde iba, puede saltar a cualquier nivel y no vuelve a ver un aviso.

## 3. Lo que vale cada jugador
| Jugador | Deja (USD) |
|---|---|
| Juega 7 niveles y se va | 0,014 en avisos |
| Termina los 100 niveles | 0,20 en avisos |
| Compra «Todo abierto» | 2,55 |
| Compra en Steam | 2,10 |

- **Lo que se conoce:** los juegos gratis viven de los anuncios.
- **Lo poco conocido:** con un solo aviso por nivel, un comprador de 3 USD vale como **trece personas que terminan los cien niveles**. Tu regla de pocos avisos cuesta poco y hace que la gente se quede, que es lo que de verdad paga.
- **Otra poco conocida:** en la mediana de los juegos móviles vuelve al mes menos del 1 % de quien instala ([GameAnalytics 2025](https://gamedevreports.substack.com/p/gameanalytics-mobile-and-pc-game)). Muy pocos verán el aviso número 100. Hay que ganarse los primeros diez niveles.

## 4. La simulación (24 meses, 40.000 repeticiones)
| USD después de comisiones, antes de impuestos | Mala suerte (P10) | Lo más probable (P50) | Buena suerte (P90) | Cubre los costos |
|---|---|---|---|---|
| Sin plan | 83 | 267 | 935 | 30 % de las veces |
| Comunidad pequeña | 187 | 599 | 2.185 | 62 % de las veces |
| Con plan completo | 586 | 1.911 | 6.828 | 94 % de las veces |

De dónde sale con plan, en la mediana de cada parte: PC 582, compras en el celular 371, avisos 331, donaciones 30.

**Supuestos:**
| Dato | Rango | Origen |
|---|---|---|
| Instalaciones en celular | mediana 3.000 sin plan, 8.000 con comunidad pequeña, 25.000 con plan completo | Supuesto propio |
| Copias de PC | mediana 80, 150 y 500, menos 10 % a 50 % por la descarga gratis | Supuesto propio |
| Niveles que termina cada persona | 3 a 15 en promedio | Supuesto propio, a partir de la retención de arriba |
| Pago por mil avisos | 0,8 a 6 USD | En EE. UU. ronda los 14 USD ([Adapty](https://adapty.io/blog/mobile-interstitial-ads/)); en Latinoamérica paga mucho menos y solo hallé un dato de 2018 |
| Quien compra «Todo abierto» | 0,2 % a 1,2 % | Supuesto propio |

## 5. Lo que se lleva cada tienda
| Tienda | Entrar | Se queda con |
|---|---|---|
| Google Play | 25 USD, una vez | 15 % del primer millón al año; donde ya rige el esquema de 2026, 10 % más el cobro de facturación ([Google](https://support.google.com/googleplay/android-developer/answer/16954621)) |
| App Store | 99 USD al año | 15 % con el programa de pequeñas empresas |
| Steam | 100 USD, que vuelven al vender 1.000 | 30 % ([resumen](https://fungies.io/steam-revenue-share-explained/)) |
| Epic | 100 USD | 0 % del primer millón al año, luego 12 % ([resumen](https://tech-insider.org/steam-vs-epic-games-store-2026/)) |
| Microsoft Store | por confirmar | por confirmar |
| Amazon | por confirmar | Su tienda para celulares Android **cerró el 20‑ago‑2025** ([Amazon](https://developer.amazon.com/apps-and-games/blogs/2025/02/upcoming-changes-to-amazon-appstore-for-android-devices-and-coins-program)). Queda para Fire TV y tabletas Fire |

## 6. Cuatro cosas que debes saber
1. **La descarga gratis de PC compite con la de 3 USD.** Es la misma. Quien pague en Steam lo hará por apoyo, logros o comodidad. Si quieres vender más allá, la salida limpia es que la descarga gratis traiga las primeras tres temporadas. Lo dejé como pediste: completa.
2. **La web no puede llevar anuncios de una red hoy.** La página está cerrada a todo lo externo por seguridad, y las redes piden dominio propio. Por ahora muestra avisos propios de EMSAY, que no pagan.
3. **En las tiendas conviene una sola app, la Original.** Lleva los colores de la revista. Dos casi iguales se quitan reseñas entre ellas, y Google puede verlas como contenido repetido. La Orbe se queda en la página.
4. **Cobros y anuncios están conectados, pero nadie los ha probado.** Hacen falta tus cuentas. Hasta entonces el celular muestra avisos propios y los botones de compra dicen «Pronto».

## 7. Qué llenar cuando tengas las cuentas
Todo va en `negocio.json`: enlaces de tiendas y donación, e identificadores de AdMob. Son datos públicos; **las contraseñas nunca van ahí**. En GitHub: los Secrets de firma, y las variables `COMPRAS_PLAY=si` y `ADMOB_APP_ANDROID`.

## 8. En qué orden gastar
| Cuándo | Qué | USD | Solo si… |
|---|---|---|---|
| Ahora | Google Play | 25 | Siempre |
| Tras el estreno en Colombia | Dominio | 12 al año | Vas a conectar AdMob |
| Marzo | Steam | 100 | La gente vuelve al día siguiente (20 % o más) |
| Después | App Store | 99 al año | Lo ganado lo paga |
| Al final | Epic | 100 | Steam vendió más de 200 copias |

**La entrada real cuesta 25 USD, no 447.** Con ese orden, el peor caso es perder 25 dólares y no 447.

## 9. Lo que de verdad puede dejar
La plata de los dos primeros años es poca en casi todos los casos. Lo que queda es otra cosa: un juego publicado en diez idiomas, un personaje y un mundo propios, y gente que ya te conoce para el siguiente juego. Con eso se puede aspirar a convocatorias de cultura digital, a trabajos por encargo y a que EMSAY salga en papel. Nada de eso está en la simulación porque no tengo cómo medirlo.
