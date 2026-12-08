# Invitación de Luis y Laura

Sitio estático de una sola página. La boda comienza el sábado 19 de diciembre de 2026 a las 19:00 de Bolivia (America/La_Paz).

## Abrir en tu computadora

Abre `public/index.html` para recorrer la invitación. Para probar el portapapeles y las rutas con un servidor local, ejecuta `python -m http.server 8000 --directory public --bind 127.0.0.1` desde la raíz del proyecto y abre `http://localhost:8000`.

## Publicar en Render

1. Crea un repositorio en GitHub. Desde la raíz de esta carpeta ejecuta `git init`, `git add .`, `git commit -m "Invitación de Luis y Laura"` y `git branch -M main`. Agrega tu repositorio con `git remote add origin URL_DE_TU_REPOSITORIO` y sube los archivos con `git push -u origin main`. El archivo render.yaml debe quedar en la raíz.
2. En Render elige **New → Blueprint**, conecta el repositorio y aplica la configuración. Si creas el Static Site manualmente, deja vacío el directorio raíz, usa `node preparar-preview.mjs` como comando de compilación y publica `./public`.
3. Cuando el despliegue indique **Live**, abre la URL que muestra Render en la cabecera del servicio. El script de compilación usa la URL asignada por Render para escribir la dirección absoluta de la imagen de WhatsApp. Si usas dominio propio, define la variable de compilación `SITE_URL` con su origen HTTPS y vuelve a desplegar.
4. Abre el enlace desde un celular y compártelo en un chat de prueba para revisar la tarjeta con los nombres y la fecha. Los servicios de mensajería pueden guardar la vista previa en caché.
5. Para publicar cambios, haz commit y push a la rama conectada. Con el despliegue automático activo, Render compila la nueva versión.

Referencia de los campos del Blueprint: https://render.com/docs/blueprint-spec

## Contenido y configuración

- **Textos y dirección.** Edita `public/index.html`. La dirección se presenta en una tarjeta con el enlace oficial a Maps.
- **Estilo.** `public/css/styles.css` reúne la paleta, el sobre, los marcos y las animaciones. Las tipografías y sus licencias están en `public/assets/fonts/`.
- **Fotos.** `public/assets/images/luis.jpg` y `laura.jpg` contienen las imágenes originales extraídas del Word. Abre la sección «Nuestra historia» y comprueba que aparecen ambas fotos completas.
- **Música.** El archivo original Wedding 01 de Francisco Alvear está en `public/assets/audio/musica-boda.mp3`. Para verificarlo, abre la invitación desde el sobre, baja hasta las fotos y pausa y reanuda la música con el botón circular. Puedes abrir directamente la ruta `/assets/audio/musica-boda.mp3` del sitio para comprobar la carga. El elemento de audio tiene repetición activa y solicita un volumen inicial del 30 %. En algunos móviles el volumen lo controla el dispositivo.
- **Fecha.** La cuenta regresiva toma el instante con desplazamiento UTC explícito desde `public/js/config.js`. El calendario descargable, `public/boda-luis-laura.ics`, usa las 23:00 UTC del mismo día, equivalentes a las 19:00 de Bolivia. El evento solo declara el inicio. Si cambia la fecha, actualiza también el HTML, el archivo de calendario y la imagen de previsualización.
- **WhatsApp.** En `public/js/config.js`, escribe el número receptor en `RSVP_WHATSAPP_NUMBER`, en formato internacional con código de país y solo dígitos. Hasta entonces, el formulario permite copiar el mensaje. Con el número configurado, el invitado revisa su mensaje y pulsa Enviar en WhatsApp.
- **Acompañantes.** Cambia `PERMITIR_ACOMPANANTES` a `false` para ocultar el campo. Se aceptan enteros desde cero cuando el invitado asiste.
- **Futuro registro de asistencia.** En `public/js/app.js`, `prepareResponse()` devuelve nombre, asistencia, acompañantes y mensaje. Para incorporar un servicio de formularios, conecta el manejador de envío después de la validación y muestra la confirmación de registro al recibir una respuesta correcta del servidor. La versión entregada mantiene los datos en la página hasta que el invitado copia o comparte su respuesta.

