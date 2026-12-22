# Plan vivo · Run Scooter

> Una línea por pedido, con su estado. Es un plan que cambia: se reordena cuando llegan ideas o fallas nuevas. Toda IA
> que retome lo lee primero y lo deja al día al cerrar. Estados: **Completado** · **En proceso** · **Pendiente** ·
> **No completado** (con el motivo) · **Del autor** (solo él puede hacerlo).

## Fase A · Estabilizar (20‑dic‑2026, versión 2.8.0) · cerrada
| Pedido | Qué se hizo o se hará | Estado |
|---|---|---|
| Que la web publique la versión nueva | El 19‑dic, Pages no reconstruyó y la web se quedó en la 2.6. Ahora `verificar` vuelve a pedir la construcción cada 2 minutos | Completado |
| Código de reto (retar a un amigo sin servidor) | 6 letras con el día, la distancia, la edición y una comprobación. Se acepta por enlace `#reto=` o en Ajustes, y avisa al superarlo | Completado |
| Árboles con volumen (realismo) | Tronco que se adelgaza, dos ramas y una copa de 5 racimos con luz de arriba | Completado |
| Seguridad | Sin llaves en el repositorio, acciones fijadas por SHA, código de reto y enlace validados, botones de 44 px | Completado |
| Skill del proyecto para toda IA | `run-scooter-desarrollo`, en `.claude/skills` y `.agents/skills`, y compartida en motorcity | Completado |
| Documentos | Biblia, derechos, patentes, mercado, relevo y este plan | Completado |
| Publicar la 2.8.0 (web y APK) | Unida a `main` (#22 y #23) y la web en línea ya es la 2.8.0. Las APK 2.8.0 están en `/prueba/` con firma temporal; la descarga principal sigue siendo la 2.6.0 con firma estable. La compilación reintenta si Maven responde 429 | Completado |
| Firma estable de las APK | Crear los Secrets `FIRMA_ORIGINAL` y `FIRMA_ORBE` (`SECURITY.md`, paso 1). Sin ellos, la APK nueva sale en `/prueba/` | Del autor |

## Fase B · Terminar el juego (en curso: 2.9.0, 22‑dic‑2026)
| Pedido | Qué se hará | Estado |
|---|---|---|
| Inglés y portugués | Textos en una tabla y el idioma en Ajustes. Lleva las 112 páginas de la historia: va completo en una versión propia, nunca a medias | Pendiente |
| Mentores en la Zona libre | 2.9.0: cada sesión empieza con la clase de un mentor (3 retos con su estilo). La primera vez da ◉ 300 y ✦ 1; cuando ya hiciste todas, rotan por día | Completado |
| Hora y clima | 2.9.0: el cielo sigue la hora del celular (atardecer, noche con estrellas y faroles, amanecer), con un ajuste «Hora real» para apagarlo. Llueve 1 de cada 3 ediciones en abril‑mayo y octubre‑noviembre. Las zonas que ya son de noche quedan como son | Completado |
| Entregas en tramo angosto | Se decidió dejarlas: el paquete se lanza con ✉ hacia el lado desde cualquier carril. Se quitó el código muerto | Completado |
| Lo que el autor vea mal al jugar | Se corrige apenas lo diga | Pendiente |

## Fase C · Prueba completa y lanzamiento (cuando el autor diga que está casi terminado)
| Pedido | Qué se hará | Estado |
|---|---|---|
| Prueba completa | `tools/bot.mjs`, dos celulares reales, actualizar encima y recuperar el progreso | Pendiente |
| Ficha de tienda, DNDA y marca | `docs/legal/` y `docs/proyecto/MERCADO-FUTURO-Y-LANZAMIENTO.md` | Del autor |

| Integrar el trabajo de otras sesiones | PR #18, #19 y #21 (kit de skills, portafolio y entrega) unidos sin auditar | Completado |

## Inspiración investigada (se toman ideas, nunca material)
- **Retos por código sin servidor:** los «seeds» compartibles de los corredores sin fin y de los juegos de carreras diarias,
  como los rompecabezas diarios que se comparten con un texto. Aquí el código lleva una meta en metros, no la partida
  completa.
- **Fantasma y postal:** los juegos de contrarreloj con fantasma propio.
- **Árboles low‑poly por racimos:** la técnica común de las copas por esferas irregulares, con nuestra paleta EMSAY.
- **Hora real y lluvia por temporada:** los juegos de mundo abierto con ciclo de día y noche; aquí es la hora del propio celular, sin reloj inventado.
- **Clases de mentores:** los tutoriales con personajes de los juegos de patinaje, convertidos en retos cortos con la voz de cada mentor.
