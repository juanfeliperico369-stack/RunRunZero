# Plan vivo · Run Scooter

> Una línea por pedido, con su estado. Es un plan que cambia: se reordena cuando llegan ideas o fallas nuevas. Toda IA
> que retome lo lee primero y lo deja al día al cerrar. Estados: **Completado** · **En proceso** · **Pendiente** ·
> **No completado** (con el motivo) · **Del autor** (solo él puede hacerlo).

## Fase D · El juego completo (3.0.0 «La Tinta», 25‑dic‑2026)
| Pedido del autor (25‑dic) | Qué se hizo | Estado |
|---|---|---|
| Juego terminado y completo | Campaña de 100 niveles en 10 temporadas, con diez guías, viñetas y final; al terminarla sigue la carrera sin fin | Completado |
| Todo se gana jugando, nada exclusivo de compra | 16 vehículos y 101 estilos repartidos en los niveles. `tools/campana.mjs` lo comprueba | Completado |
| «Todo abierto» a 3 USD, llave, propinas y donación | Pantalla Quiosco y canales `web`, `movil` y `pago` (`src/tienda.js`, `negocio.json`) | Completado; los cobros reales, sin probar hasta tener cuentas |
| Un aviso al avanzar de nivel | Uno por nivel terminado; ninguno en la versión de pago | Completado; sin red de anuncios hasta tener cuentas |
| Web gratis y abierta, descarga para PC y tiendas a la vista | Página oficial en español e inglés, Releases para Windows, Mac y Linux | Completado |
| Estética de novela gráfica, «alócate» | 12 tintas, cinco cámaras, viñetas y diez portadas | Completado |
| Mejores gráficos en 3D, vector y pixel | Modelos esculpidos (`esculpe.js`), dibujo plano y pixel nuevos (`trazo.js`), 18 fondos de viñeta, letreros. Incluye obstáculos altos, parque, carrito y las siete mascotas | Completado |
| Mejorar la música | Doce temas propios, sintetizados (`musica.js`). Se midió la mezcla; falta que la oiga una persona | Completado |
| Muchos idiomas | Diez. Desde la 3.0.1 también la revista entera (223 textos). Falta la lectura de personas nativas | Completado, con ese pendiente |
| Documento de la historia | `docs/HISTORIA.md`, con seis preguntas al final | Espera respuesta del autor |
| Negocio, lanzamiento y comunidad | `docs/NEGOCIO-3.0.md`, `docs/LANZAMIENTO-3.0.md` y `docs/COMUNIDAD.md` | Completado |
| Cuentas, firma, DNDA y marca | Lista en `docs/LANZAMIENTO-3.0.md`, etapa 0 | Del autor |
| Prueba en celulares reales | Solo se probó en navegador de escritorio con tamaño de celular | Pendiente |

### Pedido del 25‑dic (noche) · 3.2.0 «La Prensa»
| Pedido | Qué se hizo | Estado |
|---|---|---|
| Optimizar y mejorar el rendimiento | Modelos que se arman al usarse y quedan empacados: de 53 a 6 MB. Arranque en la mitad del tiempo en la prueba con procesador 6 veces más lento. Calidad que baja y sube sola | Completado; sin medir en un celular real |
| Todo tipo de pantalla, con botones o gestos | Revisado en 18 tamaños, de 320×568 a 2560×1080, y en español, alemán, ruso y japonés. Muesca, barra y bordes respetados | Completado |
| Que no se mueva como una página | Solo se desliza el contenido largo. Sin rebote, pellizco ni doble toque. Atrás único (`src/pantalla.js`) | Completado |
| **Regla del autor: «no te salgas tanto de la estética principal basada en la revista de origen»** | Toda la interfaz vuelve a la paleta de EMSAY. Las tintas que cambian el color solo salen si el jugador las elige | Completado; **vale para todo lo que se dibuje después** |
| Listo para el lanzamiento | Android 16 (API 36), Capacitor 8, pantalla completa nativa, paquete `.aab` | Completado en el código; faltan los pasos del autor |
| Planes de lanzamiento, negocio y ganancias | `docs/LANZAMIENTO-3.0.md` y `docs/NEGOCIO-3.0.md`, con un tercer escenario de comunidad pequeña | Completado |
| Ficha de Google Play (26‑dic) | Ocho capturas, cabecera, ícono, textos en español e inglés y respuestas de los formularios: `docs/FICHA-GOOGLE-PLAY.md` y `tienda/` | Completado |
| **«Es solo una app con todo», «un solo juego» (26‑dic)** | 3.3.0: las dos ediciones se juntan en una web, una app y una llave. Pedidos, mapa de barrios y ancho por vehículo para todos; las partidas se unen | Completado |
| Frases sin traducir (26‑dic) | Unas 45 en resultados, mapa, regalos, postal y compartir, corregidas en la 3.3.0. Se encontraron pasando los textos del código por el traductor | Completado; falta la lectura de personas nativas |
| APK 3.2.0 con firma estable (26‑dic) | Firmada con las llaves nuevas y puesta como descarga principal. El `.aab` de Google Play se entregó al autor | Completado |
| Llaves de firma nuevas (26‑dic) | Dos llaves RSA 4096, probadas firmando la 3.2.0. Las claves solo las tiene el autor; aquí quedan cifradas (`firma/`) | Completado; crear el Secret `FIRMA_ORIGINAL` es del autor |
| Auditoría total por otra IA (26‑dic) | `docs/PROMPT-AUDITORIA.md`: código, juego, idiomas, arte, crítica cruda, destino y negocio | Prompt listo; falta que otra IA la haga |
| Repositorio privado y lo público, público (26‑dic) | `docs/DOS-REPOSITORIOS.md` | Pendiente: el autor decidió hacerlo después de la auditoría |
| **Plan de comunidad sin contar con nadie** | `docs/COMUNIDAD.md`: de dónde salen los 12 probadores, mensajes, 14 días y videos. El juego muestra el grupo si se llena `comunidad` en `negocio.json` | Completado; ejecutarlo es del autor |

### Pedido del 25‑dic (tarde) · 3.1.0 «La Gubia»
| Pedido | Qué se hizo | Estado |
|---|---|---|
| Que los diseños no parezcan hechos por IA, con tipografías nuevas | Letra propia Gubia para títulos y Alegreya Sans para textos. Cajas con filetes de imprenta, segunda tinta corrida y marcas de gubia, en el juego, la página oficial, los íconos y la página de versiones | Completado |
| Dibujos más originales, sin cambiarlo todo | Retratos, íconos, viñetas y sombras del 3D con el mismo gesto de talla | Completado |
| Optimización | No se dibuja lo que está fuera de cámara: 17 % menos triángulos en automática y 22 % en baja. Se comprobó que no quita nada visible | Completado; sin medir en un celular real |
| Ver si sirven diez repositorios de un video (Jolt, Terrain3D, Effekseer, godot_voxel, Recast, Material Maker, ozz‑animation, meshoptimizer, FastNoise2, The Forge) | Ninguno entra como librería: el juego no usa dependencias y casi todos son para C++ o Godot. De meshoptimizer se tomó la idea de dibujar con índices, con código propio: 1,11 millones de vértices quedaron en 382 mil (3.1.1) | Completado |
| Terminar lo que falte | Lo que se puede hacer sin el autor está hecho. Quedan las filas «Del autor» y «Pendiente» de este plan | Completado |

**Sin tocar:** el PR #25, de otra sesión, choca con lo publicado. No se debe unir a ciegas.

## Fase A · Estabilizar (20‑dic‑2026, versión 2.8.0) · cerrada
| Pedido | Qué se hizo o se hará | Estado |
|---|---|---|
| Que la web publique la versión nueva | El 19‑dic, Pages no reconstruyó y la web se quedó en la 2.6. Ahora `verificar` vuelve a pedir la construcción si no hay una en cola | Completado |
| Código de reto (retar a un amigo sin servidor) | 6 letras con el día, la distancia, la edición y una comprobación. Se acepta por enlace `#reto=` o en Ajustes, y avisa al superarlo | Completado |
| Árboles con volumen (realismo) | Tronco que se adelgaza, dos ramas y una copa de 5 racimos con luz de arriba | Completado |
| Seguridad | Sin llaves en el repositorio, acciones fijadas por SHA, código de reto y enlace validados, botones de 44 px | Completado |
| Skill del proyecto para toda IA | `run-scooter-desarrollo`, en `.claude/skills` y `.agents/skills`, y compartida en motorcity | Completado |
| Documentos | Biblia, derechos, patentes, mercado, relevo y este plan | Completado |
| Publicar la 2.8.0 (web y APK) | Unida a `main` (#22 y #23) y la web en línea ya es la 2.8.0. Las APK 2.8.0 están en `/prueba/` con firma temporal; la descarga principal sigue siendo la 2.6.0 con firma estable. La compilación reintenta si Maven responde 429 | Completado |
| Firma estable de las APK | Crear los Secrets `FIRMA_ORIGINAL` y `FIRMA_ORBE` (`SECURITY.md`, paso 1). Sin ellos, la APK nueva sale en `/prueba/` | Del autor |

## Fase B · Terminar el juego (2.9.0, 22‑dic‑2026) · cerrada
| Pedido | Qué se hará | Estado |
|---|---|---|
| Inglés y portugués | Textos en una tabla y el idioma en Ajustes. Lleva las 112 páginas de la historia: va completo en una versión propia, nunca a medias | Completado en la 3.0.0 (diez idiomas) |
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
