# ShipNow API

API REST para la gestión de usuarios, tiendas y órdenes de una plataforma de envíos.

El proyecto está desarrollado con Node.js y Express, utilizando MongoDB como base de datos y Mongoose como ODM. Se implementa una arquitectura por capas para separar responsabilidades y facilitar el mantenimiento y la escalabilidad.

El proyecto se desarrolla con fines académicos y actualmente incorpora, además de la gestión de recursos, generación de datos ficticios, manejo centralizado de errores, un sistema de logging centralizado mediante Winston y carga de documentos mediante Multer.

## 🚀 Tecnologías

- Node.js
- Express 5
- MongoDB
- Mongoose
- dotenv
- CORS
- bcrypt
- Faker.js
- Winston
- winston-daily-rotate-file
- Multer
- nodemon (desarrollo)
- Mocha
- Chai
- Supertest

## 🏗️ Arquitectura

El proyecto utiliza una arquitectura por capas para separar las responsabilidades de cada componente:

- **Config:** configuración de variables de entorno y conexión a MongoDB.
- **Routes:** definición de endpoints y recepción de solicitudes HTTP.
- **Controllers:** manejo de solicitudes y respuestas HTTP.
- **Services:** lógica de negocio.
- **Repositories:** interacción con la base de datos.
- **Models:** definición de los esquemas de MongoDB mediante Mongoose.
- **Middlewares:** procesamiento transversal de las solicitudes, incluyendo el manejo centralizado de errores y la carga de archivos.
- **Constants:** centralización de constantes reutilizables, como roles de usuario, estados de órdenes y tipos de documentos.
- **Mocks:** generación de datos ficticios para pruebas mediante Faker.js.
- **Logging:** registro centralizado de eventos y errores mediante Winston.

Flujo general:

```text
Cliente
   ↓
Routes
   ↓
Middlewares
   ↓
Controllers
   ↓
Services
   ↓
Repositories
   ↓
Models
   ↓
MongoDB
```

El sistema de logging acompaña el flujo de la aplicación y permite registrar información, advertencias, errores y eventos relevantes tanto en consola como en archivos.

## 📁 Estructura del proyecto

```text
src/
├── config/
│   ├── db.js
│   └── env.js
├── constants/
│   └── index.js
├── controllers/
│   ├── mocks.controller.js
│   ├── orders.controller.js
│   ├── stores.controller.js
│   └── users.controller.js
├── middlewares/
│   ├── errorHandler.js
│   └── upload.middleware.js
├── mocks/
├── models/
│   ├── order.model.js
│   ├── store.model.js
│   └── user.model.js
├── repositories/
├── routes/
│   ├── mocks.router.js
│   ├── orders.router.js
│   ├── stores.router.js
│   └── users.router.js
├── services/
│   ├── orders.service.js
│   ├── stores.service.js
│   └── users.service.js
├── utils/
│   ├── apiResponse.js
│   └── errorDictionary.js
├── app.js
└── server.js
```

El proyecto también cuenta con un directorio `logs/` para la persistencia de los registros generados por Winston. Los archivos de logs no deben formar parte del repositorio.

Los documentos subidos mediante Multer se almacenan en:

```text
uploads/
└── documents/
```

Este directorio contiene los archivos cargados por los usuarios y no debe utilizarse para almacenar información sensible en un entorno real.

## ⚙️ Instalación

Clonar el repositorio:

```bash
git clone https://github.com/yan-digital/comision85760_YaninaPrego
```

Ingresar al proyecto:

```bash
cd backend3
```

Instalar las dependencias:

```bash
npm install
```

## 🔑 Variables de entorno

Crear un archivo `.env` en la raíz del proyecto:

```env
MONGODB_URI=tu_uri_de_mongodb
PORT=8080
NODE_ENV=development
```

Las variables de entorno se centralizan mediante `src/config/env.js`.

Variables requeridas:

- `MONGODB_URI`
- `PORT`
- `NODE_ENV`

La aplicación utiliza el valor de `NODE_ENV` para determinar el entorno de ejecución. En producción se establece el nivel de logging en `info`, mientras que en desarrollo se habilita el nivel `debug`.

El archivo `.env` no debe subirse al repositorio.

## ▶️ Ejecución

Ejecutar el servidor con:

```bash
node src/server.js
```

Para desarrollo, utilizando nodemon:

```bash
npx nodemon src/server.js
```

El servidor utiliza el puerto definido mediante la variable `PORT` del archivo `.env`.

## 🐳 Docker

El proyecto está dockerizado para facilitar su ejecución en un entorno controlado.

### Construir la imagen

Desde la raíz del proyecto:

```bash
docker build -t shipnow-api .
```

### Ejecutar el contenedor

```bash
docker run -p 8080:8080 --env-file .env shipnow-api
```

La API quedará disponible en:

```text
http://localhost:8080
```

Las variables de entorno necesarias se encuentran definidas en el archivo `.env`.

El archivo `.dockerignore` excluye archivos y directorios que no deben formar parte de la imagen, como `node_modules`, `.env` y `uploads`.

## 👥 Usuarios

La API permite realizar operaciones CRUD sobre usuarios:

- `GET /api/users` — Obtener todos los usuarios.
- `GET /api/users/:uid` — Obtener un usuario por ID.
- `POST /api/users` — Crear un usuario.
- `PUT /api/users/:uid` — Actualizar un usuario.
- `DELETE /api/users/:uid` — Eliminar un usuario.

### Roles

Los roles disponibles se centralizan en `src/constants/index.js`:

- `admin`
- `customer`
- `store`

### 📎 Documentos de usuario

La API permite asociar documentos a los usuarios mediante una carga de archivos utilizando **Multer**.

Endpoint:

```text
POST /api/users/:uid/documents
```

La solicitud utiliza `multipart/form-data` y debe incluir:

- `document` — archivo PDF que se desea subir.
- `type` — tipo de documento.

Actualmente se encuentra definido el tipo:

```text
user_document
```

Ejemplo de solicitud mediante formulario:

```text
POST /api/users/6a79acfc46e1267a367d8b2c/documents

Content-Type: multipart/form-data

document: archivo.pdf
type: user_document
```

Los archivos se almacenan en `uploads/documents/` utilizando nombres únicos generados mediante `crypto.randomUUID()`.

### Restricciones de archivos

- Solo se permiten archivos PDF.
- El tamaño máximo permitido es de 5 MB.
- El archivo es obligatorio.
- El tipo de documento debe corresponder a uno de los valores definidos en `src/constants/index.js`.

Los documentos almacenan información como:

- Nombre original del archivo.
- Nombre generado para el almacenamiento.
- Ruta del archivo.
- Tipo MIME.
- Tamaño.
- Tipo de documento.
- Fecha de creación y actualización.

### Errores relacionados con documentos

La aplicación utiliza el manejo centralizado de errores para las situaciones relacionadas con la carga de archivos:

- `FILE_REQUIRED` — No se adjuntó ningún archivo.
- `INVALID_DOCUMENT_TYPE` — El tipo de documento no es válido.
- `INVALID_FILE_TYPE` — El archivo no es un PDF.
- `FILE_TOO_LARGE` — El archivo supera el límite de 5 MB.
- `USER_NOT_FOUND` — El usuario al que se intenta asociar el documento no existe.

## 🏪 Tiendas

Operaciones disponibles:

- `GET /api/stores` — Obtener todas las tiendas.
- `GET /api/stores/:sid` — Obtener una tienda por ID.
- `POST /api/stores` — Crear una tienda.
- `PUT /api/stores/:sid` — Actualizar una tienda.
- `DELETE /api/stores/:sid` — Eliminar una tienda.

## 📦 Órdenes

Operaciones disponibles:

- `GET /api/orders` — Obtener todas las órdenes.
- `GET /api/orders/:oid` — Obtener una orden por ID.
- `POST /api/orders` — Crear una orden.
- `PUT /api/orders/:oid/status` — Actualizar el estado de una orden.
- `DELETE /api/orders/:oid` — Eliminar una orden.

### Estados de las órdenes

Los estados se encuentran centralizados en `src/constants/index.js`:

- `created`
- `assigned`
- `picked_up`
- `in_transit`
- `delivered`
- `cancelled`

## 🧪 Mocks

El proyecto incluye endpoints para generar datos ficticios utilizando Faker.js:

- `GET /api/mocks/mockingusers` — Generar usuarios ficticios.
- `GET /api/mocks/mockingorders` — Generar órdenes ficticias.
- `POST /api/mocks/generateData` — Generar usuarios, tiendas y órdenes de prueba.

Las rutas de mocks se habilitan únicamente cuando la aplicación no se encuentra en producción.

## 📝 Logging y monitoreo

El proyecto incorpora un sistema de logging centralizado utilizando **Winston**, reemplazando el uso directo de `console.log()` para los registros propios de la aplicación.

Se definieron los siguientes niveles personalizados:

- `debug` — información detallada para desarrollo.
- `http` — eventos relacionados con solicitudes HTTP.
- `info` — información general de funcionamiento.
- `warning` — situaciones que requieren atención pero no interrumpen la aplicación.
- `error` — errores que afectan una operación.
- `fatal` — errores críticos.

### Niveles según el entorno

El nivel mínimo de logging se determina mediante `NODE_ENV`:

- **Development:** `debug`, permitiendo visualizar información más detallada.
- **Production:** `info`, evitando registros de nivel `debug`.

### Transportes

Winston utiliza diferentes transportes para distribuir los registros:

- **Console:** muestra los registros en la terminal.
- **DailyRotateFile:** persiste los errores en archivos dentro del directorio `logs/` y realiza rotación diaria.

Los archivos de errores se generan con un formato similar a:

```text
logs/error-2026-08-17.log
```

La rotación permite conservar los registros durante un período limitado y evitar que un único archivo crezca indefinidamente.

### Formato de los logs

Los registros incluyen timestamp, nivel y mensaje. En caso de errores que dispongan de stack trace, este puede incluirse en el registro para facilitar el diagnóstico.

Ejemplo:

```text
2026-08-18T09:40:11.748Z [error] Error interno del servidor
```

### Endpoint de prueba

Durante el desarrollo se dispone de un endpoint para verificar el funcionamiento del logger:

```text
GET /api/logger-test
```

Este endpoint genera registros de prueba utilizando los distintos niveles configurados.

El endpoint se encuentra disponible únicamente fuera del entorno de producción.

## 🔐 Manejo de errores

La aplicación cuenta con un manejo centralizado de errores para evitar repetir lógica de respuesta en los distintos controllers.

Las respuestas de la API se centralizan mediante las funciones `successResponse`, `errorResponse` y `createError`.

Los errores son registrados mediante el logger y posteriormente procesados por el middleware correspondiente, permitiendo mantener separadas la lógica de negocio y la gestión de errores HTTP.

El sistema contempla, entre otros, errores de:

- Validación.
- Recursos inexistentes.
- Roles inválidos.
- Estados de órdenes inválidos.
- Registros duplicados.
- IDs inválidos.
- Archivos faltantes.
- Tipos de archivo no permitidos.
- Archivos que superan el tamaño máximo.

## 🔐 Seguridad

- Las contraseñas se procesan utilizando `bcrypt`.
- Las variables sensibles se almacenan mediante variables de entorno.
- CORS se utiliza para gestionar el acceso entre diferentes orígenes.
- El archivo `.env` debe mantenerse fuera del repositorio.
- Las rutas de generación de mocks no se habilitan en producción.
- Los archivos subidos se validan mediante Multer antes de ser procesados.

## 🧪 Testing

El proyecto cuenta con tests automatizados utilizando:

- Mocha
- Chai
- Supertest
- c8 para cobertura de código

Los tests cubren las principales operaciones de la API, incluyendo:

- Endpoints generales.
- CRUD de usuarios.
- CRUD de tiendas.
- CRUD de órdenes.
- Generación de mocks.
- Manejo de errores.
- Carga de documentos de usuarios mediante Multer.

### Ejecutar los tests

Para ejecutar todos los tests localmente:

```bash
npm test
```

Para ejecutar los test dentro de Docker:

```bash
docker compose run --rm -e NODE_ENV=test api npm test
```

## 📌 Estado del proyecto

Proyecto desarrollado con fines académicos y de aprendizaje, aplicando conceptos de desarrollo backend, arquitectura por capas, APIs REST, persistencia de datos, generación de datos ficticios, manejo centralizado de errores, logging con Winston y carga de archivos mediante Multer.

Actualmente se encuentra implementada la funcionalidad de logging y monitoreo básico, incluyendo niveles personalizados, selección de nivel según el entorno, registro en consola, persistencia de errores mediante archivos con rotación diaria y un endpoint de prueba para validar el funcionamiento del logger.

También se encuentra implementada la carga de documentos de usuarios mediante Multer, con almacenamiento local de archivos PDF, validación de tipo y tamaño, asociación de documentos a usuarios, manejo centralizado de errores y tests automatizados para los diferentes escenarios.

## 📄 Licencia

ISC
