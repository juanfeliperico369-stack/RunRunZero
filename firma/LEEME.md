# Llaves de firma (cifradas)

- `runscooter-original.jks.enc`: llave de Run Scooter (`com.juanfeliperico.runscooter`), alias `runscooter-original`.
- `runscooter-orbe.jks.enc`: llave de la antigua Edición Orbe, retirada en la 3.3.0 (`com.juanfeliperico.runscooter.orbe`), alias `runscooter-orbe`.

Las dos llaves son RSA 4096, válidas por unos 30 años. Están cifradas con AES‑256‑CBC (PBKDF2, 600 000 iteraciones), así que
sin la frase no sirven. La frase vive solo:
- en el Secret `FIRMA_ORIGINAL` de GitHub Actions;
- en la copia privada del autor.

La frase de cada llave es también la contraseña del almacén y de la llave.

Para descifrar a mano, sin escribir la frase en el historial:

```bash
read -rs CLAVE && export CLAVE
openssl enc -d -aes-256-cbc -pbkdf2 -iter 600000 -in firma/runscooter-original.jks.enc -out /ruta/privada/original.jks -pass env:CLAVE
```

No subas nunca el `.jks` descifrado (el `.gitignore` lo bloquea). Las huellas de los certificados están en `SECURITY.md`.
