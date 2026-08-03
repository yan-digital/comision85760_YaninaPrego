# ShipNow API

API REST para la gestión de usuarios, tiendas y órdenes de una plataforma de envíos.

El proyecto está desarrollado con Node.js y Express, utilizando MongoDB como base de datos y Mongoose como ODM. Se implementa una arquitectura por capas para separar responsabilidades y facilitar el mantenimiento y la escalabilidad.

## 🚀 Tecnologías

- Node.js
- Express 5
- MongoDB
- Mongoose
- dotenv
- CORS
- bcrypt
- Faker.js

## 🏗️ Arquitectura

El proyecto utiliza una arquitectura por capas:

- **Routes:** definición de endpoints y recepción de solicitudes HTTP.
- **Controllers:** manejo de solicitudes y respuestas HTTP.
- **Services:** lógica de negocio.
- **Repositories:** interacción con la base de datos.
- **Models:** esquemas de MongoDB mediante Mongoose.
- **Constants:** centralización de constantes reutilizables.
- **Mocks:** generación de datos ficticios para pruebas.
- **Config:** configuración de variables de entorno y conexión a MongoDB.

Flujo general:

```text
Cliente
   ↓
Routes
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
├── app.js
└── server.js
```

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

El archivo `.env` no debe subirse al repositorio.

## ▶️ Ejecución

Ejecutar el servidor con:

```bash
node src/server.js
```

Para desarrollo, si se utiliza nodemon:

```bash
npx nodemon src/server.js
```

## 👥 Usuarios

La API permite realizar operaciones CRUD sobre usuarios:

- `GET /users` — Obtener todos los usuarios.
- `GET /users/:uid` — Obtener un usuario por ID.
- `POST /users` — Crear un usuario.
- `PUT /users/:uid` — Actualizar un usuario.
- `DELETE /users/:uid` — Eliminar un usuario.

### Roles

Los roles disponibles se centralizan en `src/constants/index.js`:

- `admin`
- `customer`
- `store`

## 🏪 Tiendas

Operaciones disponibles:

- `GET /stores` — Obtener todas las tiendas.
- `GET /stores/:sid` — Obtener una tienda por ID.
- `POST /stores` — Crear una tienda.
- `PUT /stores/:sid` — Actualizar una tienda.
- `DELETE /stores/:sid` — Eliminar una tienda.

## 📦 Órdenes

Operaciones disponibles:

- `GET /orders` — Obtener todas las órdenes.
- `GET /orders/:oid` — Obtener una orden por ID.
- `POST /orders` — Crear una orden.
- `PUT /orders/:oid/status` — Actualizar el estado de una orden.
- `DELETE /orders/:oid` — Eliminar una orden.

### Estados de las órdenes

Los estados se encuentran centralizados en `src/constants/index.js`:

- `created`
- `assigned`
- `picked_up`
- `in_transit`
- `delivered`
- `canceled`

## 🧪 Mocks

El proyecto incluye endpoints para generar datos ficticios utilizando Faker.js:

- `GET /mockingusers` — Generar usuarios ficticios.
- `GET /mockingorders` — Generar órdenes ficticias.
- `POST /generate-data` — Generar datos de prueba.

## 🔐 Seguridad

- Las contraseñas se procesan utilizando `bcrypt`.
- Las variables sensibles se almacenan mediante variables de entorno.
- CORS se utiliza para gestionar el acceso entre diferentes orígenes.
- El archivo `.env` debe mantenerse fuera del repositorio.

## 📌 Estado del proyecto

Proyecto desarrollado con fines académicos y de aprendizaje, aplicando conceptos de desarrollo backend, arquitectura por capas, APIs REST, persistencia de datos y buenas prácticas de organización del código.

## 📄 Licencia

ISC
