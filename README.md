# Tripleten web_project_api_full

Descripción general
La funcionalidad de este proyecto es poner en práctica lo aprendido como tecnicas de autorizacion y autenticacion, creacion y configuracion de un servidor remoto para poder desplegar mi proyecto full stack.

Google Cloud
Computación en la nube, es un espacio donde además de servidores, incluye los más de 90 servicios que han contribuido al éxito de Google Cloud y que pueden ayudarnos a escalar nuestro negocio.
Nginx
Es un servidor web de código abierto, conocido por su rendimiento, escalabilidad y capacidad para actuar como un proxy inverso.NGINX puede servir archivos estáticos, como HTML, CSS, JavaScript y medios, de manera eficiente. Es conocido por su capacidad para manejar grandes cantidades de conexiones simultáneas y por su bajo uso de recursos.
Validacion de datos al servidor de entrada ("Joi y Celebrate")
Joi es una biblioteca popular de Node.js para la validación de datos. Esta te permite describir datos de manera intuitiva. Empleamos la librería celebrate para habilitar la validación Joi como middleware
Registros (Winston)
Los registros contienen información sobre los eventos que ocurren en el servidor. In the simplest case, it is a record of requests to the server and its response to those requests. Si escribimos las solicitudes y las respuestas, podemos investigar qué salió mal si sucede algo inusual.
Gestor de procesos (PM2)
PM2 es un administrador de procesos para aplicaciones Node.js que se ejecutan en segundo plano. PM2 se suele utilizar para implementar, administrar y mantener aplicaciones Node.js en entornos de producción.Para comenzar a utilizar PM2, generalmente se instala a través de npm (el administrador de paquetes de Node.js) y se usa desde la línea de comandos. Su objetivo principal es hacer que la administración de aplicaciones Node.js en producción sea más sencilla y confiable.
Encriptacion de datos (Protocolo HTTPS "Certbot")
Certbot es una herramienta de software libre y de código abierto que se utiliza para automatizar el proceso de obtención, renovación y gestión de certificados SSL/TLS (Secure Sockets Layer/Transport Layer Security). Estos certificados son necesarios para habilitar HTTPS en un servidor web, lo que garantiza una conexión segura entre el navegador del usuario y el servidor.
Solicitudes de dominio cruzado (Tecnologia Cors)
CORS (Cross-Origin Resource Sharing) "intercambio de recursos de origen cruzado" es una tecnología que permite que un servidor controlador (handler server) gestione restricciones de solicitudes de dominio cruzado para recursos y métodos específicos. Al permitir CORS, un servidor puede especificar de manera explícita qué dominios tienen permitido acceder a sus recursos y qué tipos de solicitudes son permitidas (por ejemplo, GET, POST, PUT, DELETE). Esto proporciona un control más granular sobre la seguridad y la privacidad de los recursos del servidor.
