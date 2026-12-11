# Publicación SPA

El resultado de `ng build` está en `dist/senderos/browser/`. Copia el contenido de esa carpeta al hosting. El archivo `public/_redirects` se copia a la salida para plataformas compatibles con Netlify y permite que las rutas profundas respondan con `index.html`. En otros servidores configura la regla equivalente de fallback SPA.

Prueba en producción: abre directamente `/senderos/canon-viento` y `/refugios/refugio-condor`; ambas deben cargar la aplicación y mostrar su vista correspondiente.
