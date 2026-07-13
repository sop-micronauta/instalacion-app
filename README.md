# Instalacion App Usina

Este proyecto contiene una web estatica con instrucciones para instalar la App Usina en dispositivos Android y iPhone. La pagina esta pensada para publicarse tal cual en GitHub Pages y tambien funciona abriendo `index.html` directamente.

## Archivos del proyecto

- `index.html`: pagina principal con selector de plataforma e instructivos.
- `styles.css`: estilos responsive, mobile-first y modal de imagenes.
- `script.js`: navegacion entre inicio e instructivos, recomendacion segun dispositivo y visor ampliado.
- `android/`: capturas originales del instructivo Android.
- `ios/`: capturas originales del instructivo iPhone / iOS.

## Como probarlo localmente

1. Abri la carpeta del proyecto.
2. Hace doble clic en `index.html`.
3. Proba el selector de sistema operativo, el boton `Abrir App Usina` y la ampliacion de imagenes.

Tambien podes arrastrar `index.html` al navegador de tu preferencia para validar el comportamiento visual.

## Como subirlo a GitHub

1. Crea un repositorio nuevo en GitHub, por ejemplo `instalacion-app`.
2. Sube estos archivos manteniendo la estructura de carpetas:
   - `index.html`
   - `styles.css`
   - `script.js`
   - carpeta `android`
   - carpeta `ios`
   - `README.md`
3. Hace commit en la rama principal (`main`).
4. Publica los cambios en GitHub.

## Como activar GitHub Pages

1. Entra al repositorio en GitHub.
2. Ve a `Settings`.
3. Abre la seccion `Pages`.
4. En `Build and deployment`, elige `Deploy from a branch`.
5. Selecciona la rama `main`.
6. Deja la carpeta en `/ (root)`.
7. Guarda la configuracion y espera la publicacion.

La URL final quedara con un formato similar a:

`https://usuario.github.io/instalacion-app/`

## URL que debe colocarse en la aplicacion interna

Una vez publicado el sitio, el enlace externo que deberas configurar en la aplicacion interna es la URL publica de GitHub Pages del proyecto, por ejemplo:

`https://usuario.github.io/instalacion-app/`

Dentro de esta guia, el boton `Abrir App Usina` abre la aplicacion web en:

`https://micronauta.dnsalias.net/web/urbano/?conf=usina`

## Como actualizar las capturas en el futuro

1. Reemplaza las imagenes dentro de `android/` o `ios/` respetando los nombres actuales para evitar tocar el HTML.
2. Si cambian los nombres o extensiones, actualiza las rutas correspondientes en `index.html`.
3. Verifica que las imagenes mantengan una proporcion vertical similar para conservar el diseño.
4. Abri `index.html` y confirma que cada paso siga apuntando a la captura correcta.
