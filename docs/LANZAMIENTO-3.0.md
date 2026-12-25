# Plan de lanzamiento de Run Scooter 3.0

*25‑dic‑2026. Cada etapa se abre cuando la anterior cumple su meta, no por calendario. Las fechas son la opción más rápida.*

| Etapa | Cuándo | Qué sale | Pasa a la siguiente si… |
|---|---|---|---|
| 0. Papeles | Antes de abrir | Firma estable, DNDA, marca, cuentas | La APK sale firmada con tu llave |
| 1. Web y PC gratis | Enero | Página oficial, Windows, Mac y Linux | 300 personas juegan y la mitad pasa del nivel 3 |
| 2. Play, prueba cerrada | Enero a febrero | Android para 20 invitados | 14 días sin fallas y 12 siguen activos |
| 3. Play, Colombia | Febrero o marzo | Gratis, solo Colombia | Nota de 4,2 o más y 20 % vuelve al día siguiente |
| 4. Play, Latinoamérica y España | Un mes después | Lo mismo | Las compras y avisos cubren los costos |
| 5. Steam | Página en marzo, venta en junio | 3 USD, sin avisos | 1.000 personas lo tienen en su lista de deseados |
| 6. iPhone | Después de Steam | Gratis | Hay con qué pagar los 99 USD al año |
| 7. Epic, Microsoft, Amazon | Al final | 3 USD | Steam vendió más de 200 copias |

## Etapa 0 · Lo que solo puedes hacer tú
1. **La firma.** Crear los Secrets `FIRMA_ORIGINAL` y `FIRMA_ORBE` (`SECURITY.md`, paso 1). Sin eso, cada APK nueva obliga a desinstalar la anterior.
2. **Derechos.** Registrar el programa y la obra en la DNDA, y averiguar la marca «Run Scooter» en la SIC (`docs/legal/`). Averigua el nombre antes de pagar tiendas: cambiarlo después cuesta más.
3. **Cuenta de Google Play** (25 USD). Las cuentas personales nuevas necesitan **12 personas probando durante 14 días seguidos** antes de publicar. Invita a 20, porque si alguien se sale el conteo se daña.
4. **Dominio propio**, unos 12 USD al año. La página, la privacidad y los anuncios lo van a pedir.

## Etapa 3 · Por qué Colombia primero
Un estreno pequeño deja arreglar lo que falla antes de que lo vea el mundo: la nota de las primeras reseñas pesa durante meses. Además la historia, el humor y la ciclovía son de aquí.

## Etapa 5 · Steam
- **Lo que se conoce:** hay que juntar listas de deseados antes de vender.
- **Lo poco conocido:** la lista de deseados se llena sobre todo con una demo en Next Fest, y a cada juego le toca **una sola vez**. Hay que llegar con la página lista y la demo pulida. Las fechas de 2027 están por confirmar.
- La página debe estar publicada al menos dos semanas antes de vender, y hay una espera después de pagar los 100 USD. Confirma los plazos al abrir la cuenta.
- **Idiomas:** inglés 36,8 %, chino simplificado 23,4 %, ruso 10,1 % y español 4,2 % de los usuarios ([Steam, abril de 2026](https://ixbt.games/en/news/2026/05/03/valve-nazvala-samye-populiarnye-videokarty-steam-v-aprele-2026-goda-i-podtverdila-vazhnost-russkoi-lokalizatsii.html)). El juego ya trae los cuatro. **Antes de vender, una persona nativa debe leer el chino y el ruso:** los traduje yo y nadie los ha revisado.

## Público y privacidad
El juego no recoge datos ni pide cuentas. Al conectar AdMob eso cambia: la red sí recoge datos. Declara el juego para **13 años o más**, no para niños, o tendrás que usar solo redes aprobadas para menores. Actualiza ese día la política de privacidad.

## La semana del estreno
- **Lunes:** revisar que compra, aviso y «restaurar compras» funcionen en un celular real.
- **Martes:** sale. Un video de 15 segundos con el cambio de tinta.
- **Miércoles a viernes:** responder cada reseña y publicar un arreglo si hace falta.
- **Sábado:** carrera del día con código de reto, para que la gente rete a sus amigos.
- **Domingo:** nada nuevo. Mirar en qué nivel se va la gente.
