# 09 · Negocio

**No es definitivo.** Casi todos los supuestos son estimaciones mías. No soy asesor financiero ni contador.

## Lo que hay que desarmar de `negocio-sim.mjs` y `NEGOCIO-3.0.md`
| Supuesto | Problema |
|---|---|
| Avisos de red y compras generan plata | El APK publicado no trae AdMob ni compras: hoy el celular recibe 0 |
| Instalaciones 3.000 / 8.000 / 25.000 | Sin fuente. Es el número que manda todo lo demás |
| 3 a 15 niveles por instalación | Alto frente a una retención mediana de [22 % al día 1 y menos de 1 % al día 30](https://gamedevreports.substack.com/p/gameanalytics-mobile-and-pc-game) |
| Copias de PC 80 / 150 / 500 | La misma versión se descarga gratis; el descuento de 10 a 50 % puede quedarse corto |
| «La entrada cuesta 25 USD» | Cierto solo para Play; para cobrar avisos pide además dominio |
| Sin impuestos, cambio ni retención | Faltan los tres |
| Sin horas | Es el costo más grande |
| App Store a 99 USD al año | Además no hay versión de iPhone armada y se necesita un Mac |
| «Con plan cubre costos 94 %» | Sale de suponer la audiencia; no la demuestra |

## Mi simulación (`node simulacion.mjs`, semilla fija, 40.000 repeticiones)
Supuestos a 24 meses (medianas, estimo): mala 500 instalaciones y 30 copias de PC; probable 3.000 y 120; buena 20.000 y 800. A 12 meses llega el 65 %, a 36 el 120 %. Avisos a 0,8–6 USD por mil (rango del plan original).

USD acumulados después de comisiones, retención de EE. UU. y costos; **antes de impuesto de renta**. P50 = resultado del medio.


### A0 · tal como está hoy (cobros y anuncios sin conectar), solo Play y web
| Suerte | Meses | P10 | P50 | P90 | Pierde plata | Horas | USD por hora |
|---|---|---|---|---|---|---|---|
| mala | 12 | -25 | -25 | -25 | 100 % | 156 | -0.16 |
| mala | 24 | -25 | -25 | -25 | 100 % | 252 | -0.1 |
| mala | 36 | -25 | -25 | -25 | 100 % | 348 | -0.07 |
| probable | 12 | -25 | -25 | -25 | 100 % | 156 | -0.16 |
| probable | 24 | -25 | -25 | -25 | 100 % | 252 | -0.1 |
| probable | 36 | -25 | -25 | -25 | 100 % | 348 | -0.07 |
| buena | 12 | -25 | -25 | -25 | 100 % | 156 | -0.16 |
| buena | 24 | -25 | -25 | -25 | 100 % | 252 | -0.1 |
| buena | 36 | -25 | -25 | -25 | 100 % | 348 | -0.07 |

### A1 · plan actual del autor (avisos, compras, Steam, Epic, iPhone)
| Suerte | Meses | P10 | P50 | P90 | Pierde plata | Horas | USD por hora |
|---|---|---|---|---|---|---|---|
| mala | 12 | -327 | -307 | -234 | 99 % | 300 | -1.02 |
| mala | 24 | -433 | -403 | -292 | 99 % | 540 | -0.75 |
| mala | 36 | -541 | -504 | -368 | 99 % | 780 | -0.65 |
| probable | 12 | -293 | -203 | 108 | 84 % | 300 | -0.68 |
| probable | 24 | -382 | -242 | 249 | 80 % | 540 | -0.45 |
| probable | 36 | -478 | -313 | 340 | 81 % | 780 | -0.4 |
| buena | 12 | -48 | 601 | 2744 | 14 % | 300 | 2 |
| buena | 24 | -8 | 988 | 4255 | 10 % | 540 | 1.83 |
| buena | 36 | -30 | 1172 | 5079 | 11 % | 780 | 1.5 |

### B · gratis sin red de anuncios, un solo «apoyo» en Play (recomendado)
| Suerte | Meses | P10 | P50 | P90 | Pierde plata | Horas | USD por hora |
|---|---|---|---|---|---|---|---|
| mala | 12 | -25 | -24 | -21 | 100 % | 156 | -0.16 |
| mala | 24 | -25 | -24 | -19 | 100 % | 252 | -0.09 |
| mala | 36 | -25 | -24 | -18 | 99 % | 348 | -0.07 |
| probable | 12 | -24 | -20 | -3 | 92 % | 156 | -0.13 |
| probable | 24 | -24 | -18 | 7 | 85 % | 252 | -0.07 |
| probable | 36 | -23 | -17 | 15 | 81 % | 348 | -0.05 |
| buena | 12 | -19 | 5 | 118 | 44 % | 156 | 0.03 |
| buena | 24 | -15 | 22 | 193 | 30 % | 252 | 0.09 |
| buena | 36 | -13 | 31 | 234 | 26 % | 348 | 0.09 |

### C · de pago en Steam (3 USD) y Play/web gratis sin anuncios
| Suerte | Meses | P10 | P50 | P90 | Pierde plata | Horas | USD por hora |
|---|---|---|---|---|---|---|---|
| mala | 12 | -119 | -100 | -8 | 91 % | 228 | -0.44 |
| mala | 24 | -116 | -86 | 51 | 84 % | 396 | -0.22 |
| mala | 36 | -114 | -78 | 85 | 80 % | 564 | -0.14 |
| probable | 12 | -100 | -21 | 347 | 56 % | 228 | -0.09 |
| probable | 24 | -86 | 35 | 672 | 41 % | 396 | 0.09 |
| probable | 36 | -78 | 65 | 824 | 36 % | 564 | 0.12 |
| buena | 12 | 41 | 650 | 3032 | 6 % | 228 | 2.85 |
| buena | 24 | 132 | 1042 | 4780 | 2 % | 396 | 2.63 |
| buena | 36 | 180 | 1235 | 5770 | 2 % | 564 | 2.19 |

## Cómo leerlo
- En el caso probable **ningún modelo paga tus horas**.
- El plan actual (A1) pierde plata en el caso probable por las cuotas anuales y de tiendas.
- C (Steam) es el que más puede dejar con buena suerte, y también el más incierto: depende por completo de cuántas copias se vendan.

## Tu otra simulación (`tools/mercado-sim.mjs`)
Da una mediana de 3.121 USD a 24 meses con plan de lanzamiento. Sale de suponer **60.000 instalaciones** de mediana (15.000 sin plan), y tu propio documento dice que las instalaciones explican casi todo el resultado (0,97). No vi nada que sostenga esa cifra. La investigación de mercado (`11`) estima de 50 a 2.000 descargas en Play en los primeros tres meses. Los plazos no son iguales, pero la distancia es grande: no planees con esos 3.121 USD.

## Recomendado: B
Gratis, sin red de anuncios, un solo apoyo voluntario en Play, web gratis. Pierde como máximo unos 25 USD, no exige dominio ni formularios de publicidad y no daña la experiencia. Deja Steam para si no se activan las señales de parada de la sección 9 de `08`. El «apoyo» hay que programarlo y probarlo; mientras tanto, esconde la tienda.

## Impuestos en Colombia (confirmar con contador)
- Para 2026 la UVT es de [$52.374](https://www.cronista.com/colombia/finanzas-y-economia/confirmado-la-dian-explico-cuanto-debe-ganar-para-declarar-renta-en-colombia-verifica-si-supera-los-topes-oficiales-en-2026). El umbral de ingresos para declarar (1.400 UVT) queda cerca de $73 millones, y también cuentan patrimonio, consignaciones y consumos.
- Si ya declaras por otros ingresos, esto se suma y paga a tu tarifa. En `simulacion.json` están `renta19` y `renta28`, dos ejemplos, no tu tarifa.
- Preguntar: si las ventas en tiendas extranjeras son exportación de servicios o regalías, si hay IVA, qué actividad poner en el RUT, si el 30 % retenido en EE. UU. se puede descontar.
- Tasa usada: $3.400 por dólar (diciembre 2026, aproximada).

## Tres datos de la prueba cerrada que más cambiarían el resultado
1. **Cuántos vuelven al día 7** (define niveles por persona).
2. **Cuántas instalaciones por semana llegan solas** o por cada video.
3. **Cuántos tocan «apoyar» o dicen que pagarían**, con precio.

Para usarlos: en `simulacion.mjs`, llena `REAL` (`instalacionesMes`, `nivelesPorInstalacion`, `pctCompra`) y vuelve a correr. La retención entra por `nivelesPorInstalacion`.
