# Plan vivo · Run Scooter

> Una línea por pedido, con su estado. Es un plan que cambia: se reordena cuando llegan ideas o fallas nuevas. Toda IA
> que retome lo lee primero y lo deja al día al cerrar. Estados: **Completado** · **En proceso** · **Pendiente** ·
> **No completado** (con el motivo) · **Del autor** (solo él puede hacerlo).

## Fase A · Estabilizar (20‑dic‑2026, versión 2.8.0)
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

## Fase 0 · Ecosistema (22‑dic‑2026)
| Pedido | Qué se hizo | Estado |
|---|---|---|
| Protocolo del autor para toda IA | `PROTOCOLO-AUTOR.md` en los 11 repositorios, enlazado desde `CLAUDE.md`, `AGENTS.md` y `GEMINI.md` | Completado (PR en cada repositorio) |
| Skills compartidas con instrucciones por IA | 26 skills en `.claude/skills` y `.agents/skills`, más `docs/SKILLS-ECOSISTEMA.md` y la regla de Cursor; se reparten con `motorcity/herramientas/kit-ecosistema.mjs` | Completado (PR en cada repositorio) |

## Fase B · Terminar el juego (en proceso, 2.9.0)
| Pedido | Qué se hará | Estado |
|---|---|---|
| Inglés y portugués | Textos en una tabla y el idioma en Ajustes | Pendiente |
| Mentores en la Zona libre | Clases cortas con un reto cada una | Pendiente |
| Hora y clima por barrio | La lluvia por edición ya existía. La 2.9.0 suma la hora real: amanecer, atardecer y noche con estrellas y luciérnagas, que se apaga en Ajustes | Completado |
| Entregas en tramo angosto | Se reparte también ahí; sin «pos» si la orilla de ese lado está cerrada (2.9.0). Simulación: 0 errores | Completado |
| Lo que el autor vea mal al jugar | Se corrige apenas lo diga | Pendiente |

## Fase C · Prueba completa y lanzamiento (cuando el autor diga que está casi terminado)
| Pedido | Qué se hará | Estado |
|---|---|---|
| Prueba completa | `tools/bot.mjs`, dos celulares reales, actualizar encima y recuperar el progreso | Pendiente |
| Ficha de tienda, DNDA y marca | `docs/legal/` y `docs/proyecto/MERCADO-FUTURO-Y-LANZAMIENTO.md` | Del autor |

## Inspiración investigada (se toman ideas, nunca material)
- **Retos por código sin servidor:** los «seeds» compartibles de los corredores sin fin y de los juegos de carreras diarias,
  como los rompecabezas diarios que se comparten con un texto. Aquí el código lleva una meta en metros, no la partida
  completa.
- **Fantasma y postal:** los juegos de contrarreloj con fantasma propio.
- **Árboles low‑poly por racimos:** la técnica común de las copas por esferas irregulares, con nuestra paleta EMSAY.
