# module-notificaciones

Este repositorio contiene un módulo de notificaciones desarrollado en TypeScript, diseñado para ser desplegado como una función AWS Lambda. Su propósito principal es procesar mensajes asíncronos recibidos a través de Amazon SNS y, en respuesta, enviar correos electrónicos transaccionales a clientes utilizando Amazon Simple Email Service (SES). Los correos contienen detalles de notas de venta y un enlace de descarga, y son disparados por mensajes SNS publicados desde un módulo externo (`module-notas`).

## Tecnologías Utilizadas

*   **TypeScript**: v5.4.0 (Lenguaje de programación principal)
*   **Node.js**: v18-alpine (Entorno de ejecución y base para imágenes Docker)
*   **AWS Lambda**: Plataforma de computación serverless para ejecutar la función.
*   **Amazon SNS (Simple Notification Service)**: Servicio de mensajería para disparar la ejecución de la función Lambda.
*   **Amazon SES (Simple Email Service)**: Servicio de envío de correos electrónicos para las notificaciones.
*   **AWS SDK for JavaScript**: `@aws-sdk/client-ses@^3.600.0` (Cliente para interactuar con SES).
*   **Docker**: Para la contenerización de la aplicación.
*   **npm**: Gestión de paquetes y scripts de construcción.

## Prerrequisitos

Para desarrollar, construir y desplegar este proyecto, necesitarás:

*   **Node.js** (versión 18 o superior) y **npm**.
*   **TypeScript** (versión 5.4.0 o compatible).
*   Una **cuenta de AWS** con credenciales configuradas y permisos adecuados para:
    *   **AWS Lambda**: Para crear y ejecutar la función.
    *   **Amazon SNS**: Permiso para recibir eventos del tópico configurado.
    *   **Amazon SES**: Permiso para enviar correos electrónicos.
*   Un dominio o dirección de correo electrónico verificada en **AWS SES** para ser usado como remitente (`Source`).
*   Un **tópico de Amazon SNS** configurado al cual se suscribirá esta función Lambda.
*   Variables de entorno o un archivo de configuración (`src/utils/config.ts`, asumido) para `REGION` de AWS y `SES_FROM_EMAIL` (la dirección de correo del remitente de SES).

## Instalación

1.  Clona el repositorio:
    ```bash
    git clone https://github.com/SergioIsaacSantanaJimenez/module-notificaciones-747109.git
    cd module-notificaciones-747109
    ```
2.  Instala las dependencias del proyecto:
    ```bash
    npm install
    ```

## Ejecución

### Construcción del Proyecto

Para compilar el código TypeScript a JavaScript:

```bash
npm run build
```
Esto generará los archivos JavaScript en la carpeta `dist/`.

Para recompilar automáticamente los cambios durante el desarrollo:

```bash
npm run build:watch
```

### Despliegue en AWS Lambda

La función compilada en `dist/index.js` puede ser empaquetada y desplegada como una función AWS Lambda. Se debe configurar un disparador (trigger) de SNS apuntando al tópico deseado, lo que permitirá que la función sea invocada cada vez que un mensaje sea publicado en ese tópico.

### Ejecución con Docker

El proyecto incluye un `Dockerfile` para la contenerización. Esto permite construir una imagen Docker y ejecutar la aplicación en un entorno contenerizado, útil para pruebas locales o despliegues en servicios como AWS ECS/Fargate o Lambda con imágenes de contenedor.

1.  Construye la imagen Docker:
    ```bash
    docker build -t module-notificaciones .
    ```
2.  Ejecuta el contenedor:
    ```bash
    docker run -p 8080:8080 module-notificaciones
    ```
    _Nota: Aunque el Dockerfile expone el puerto 8080 y ejecuta el `index.js`, la lógica principal está diseñada para ser un handler de AWS Lambda (SNSHandler). Para que funcione como un servicio HTTP en el puerto 8080, requeriría una capa adicional para convertir los eventos HTTP en el formato esperado por el handler de SNS, o bien, está pensado para ser utilizado como una imagen de contenedor para AWS Lambda._

## Estructura del Proyecto

```
. 
├── Dockerfile                  # Definición para construir la imagen Docker
├── package.json                # Metadatos del proyecto y dependencias
├── src/                        # Código fuente de la aplicación
│   ├── index.ts                # Handler principal de AWS Lambda que procesa eventos SNS.
│   ├── models/                 # Definiciones de tipos de datos (e.g., EmailPayload, Cliente, NotaVenta).
│   ├── services/               # Contiene la lógica de negocio modular.
│   │   └── sesService.ts       # Servicio encargado de enviar correos electrónicos vía AWS SES.
│   └── utils/                  # Contiene utilidades o configuraciones compartidas.
│       └── config.ts           # Archivo para almacenar variables de configuración (e.g., regiones, emails).
├── tsconfig.json               # Configuración del compilador TypeScript.
└── README.md                   # Este archivo.
```

## Habilidades Técnicas Demostradas

Este proyecto demuestra experiencia en:

*   Desarrollo de microservicios y aplicaciones serverless con **AWS Lambda**.
*   Integración y procesamiento de eventos asíncronos con **Amazon SNS**.
*   Envío de correos electrónicos transaccionales y notificación de usuarios con **Amazon SES**.
*   Programación backend robusta utilizando **TypeScript** y **Node.js**.
*   Contenerización de aplicaciones con **Docker** para despliegue y portabilidad.
*   Gestión de dependencias y scripts de construcción (`npm`).
*   Diseño e implementación de estructuras de datos y lógica de servicio (e.g., `EmailPayload`, `sesService`).
*   Manejo de errores y estrategias de reintento para eventos asíncronos en entornos de nube.