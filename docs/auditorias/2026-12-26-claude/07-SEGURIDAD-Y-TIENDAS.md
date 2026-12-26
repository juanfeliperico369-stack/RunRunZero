# 07 · Seguridad, derechos y tiendas

No soy abogado.

## Seguridad
- Búsqueda de claves y tokens en texto claro: nada encontrado (búsqueda por patrones, no exhaustiva).
- CSP con huella del único script en la web. El flujo la quita en el APK: conviene dejarla.
- Importar partidas: no logré ejecutar código. Acepta campos y cantidades cualquiera; en un juego sin línea no perjudica a otros.
- APK: permiso de internet, sin tráfico en claro. `allowBackup` activo (sirve para recuperar la partida).
- **Hallazgo de seguridad entregado en privado.**

## Derechos
- **IA y autoría:** gran parte del código y los textos se hizo con IA y tu documento de derechos lo reconoce. En Colombia y EE. UU. se protege lo que aporta la persona. Guarda pruebas de tus decisiones (pedidos, bocetos, correcciones). Ese documento habla de registrar la «2.6.0»: actualízalo.
- **Parecidos:** es un corredor de carriles, un género común. No vi nombres ni personajes ajenos. No hice búsqueda de marcas; hazla para «Run Scooter» y «EMSAY» (SIC y Play).
- Si «EMSAY», «Doc Element» o los carteles de la ciudad vienen de un curso o de otras personas, pide permiso por escrito.
- **Licencias de letras:** no las verifiqué.

## Google Play
| Requisito | Estado |
|---|---|
| Cuenta personal nueva: [prueba cerrada con 12 probadores inscritos 14 días seguidos](https://support.google.com/googleplay/android-developer/answer/14151465) | Falta. Es el mayor freno |
| [Apuntar a API 36](https://developer.android.com/google/play/requirements/target-sdk) | Cumple |
| Cobros digitales por [Google Play Billing](https://support.google.com/googleplay/android-developer/answer/9858738) | Previsto, sin conectar |
| [No verse incompleta](https://support.google.com/googleplay/android-developer/answer/14983486?hl=en) | En riesgo (hallazgo 1) |
| Cuota de 25 USD, política de privacidad, declarar anuncios | Privacidad lista; lo demás al crear la cuenta |
| Verificación de desarrollador de Android | Por confirmar en la consola (ver `11`) |

**Ficha:** dice «Tiene anuncios» (son avisos propios): coherente. Cuando conectes AdMob cambian la política de privacidad, el formulario de datos y el consentimiento.

**Descargas de PC:** la página oficial enlaza a los instaladores; la versión v3.3.0 está publicada en GitHub con los de Windows, Mac y Linux. No los ejecuté.

**Privacidad:** el único contacto es abrir un reclamo en GitHub, que pide cuenta. **Sospecha:** conviene poner también un correo de contacto, que puede ser uno nuevo solo para el juego.

## Steam
- [100 USD por juego](https://partner.steamgames.com/doc/gettingstarted/appfee), recuperables tras 1.000 USD de ingresos ajustados.
- [El cuestionario de contenido](https://partner.steamgames.com/doc/gettingstarted/contentsurvey) pide declarar la IA usada. Declárala.
- Sin tratado con EE. UU., [Valve retiene 30 %](https://partner.steamgames.com/doc/finance/taxfaq) de la parte de ventas de origen estadounidense.
- Los programas de PC van sin firma: Windows y Mac mostrarán alertas.

## Qué te rechazaría hoy
1. Enviar a producción sin la prueba de 12 personas.
2. Compras visibles que no funcionan (estimación mía).
