import swaggerJSDoc from "swagger-jsdoc";

export const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: "3.0.0",

    info: {
      title: "Shipnow API",
      version: "1.0.0",
      description: "Documentación de la API de Shipnow",
    },

    servers: [
      {
        url: "http://localhost:8080",
        description: "Servidor local",
      },
    ],

    components: {
      schemas: {
        User: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              description: "ID del usuario",
              example: "6a79acfc46e1267a367d8b2c",
            },
            firstName: {
              type: "string",
              description: "Nombre del usuario",
              example: "John",
            },
            lastName: {
              type: "string",
              description: "Apellido del usuario",
              example: "Doe",
            },
            email: {
              type: "string",
              description: "Correo electrónico del usuario",
              example: "john.doe@example.com",
            },
            role: {
              type: "string",
              description: "Rol del usuario",
              example: "customer",
            },
            documents: {
              type: "array",
              description: "Documentos del usuario",
              items: {
                type: "object",
              },
              example: [],
            },
          },
        },

        UserInput: {
          type: "object",
          properties: {
            firstName: {
              type: "string",
              example: "John",
            },
            lastName: {
              type: "string",
              example: "Doe",
            },
            email: {
              type: "string",
              format: "email",
              example: "john.doe@example.com",
            },
            password: {
              type: "string",
              format: "password",
              example: "password123",
            },
            role: {
              type: "string",
              example: "customer",
            },
            documents: {
              type: "array",
              items: {
                type: "object",
              },
              example: [],
            },
          },
          required: ["firstName", "lastName", "email", "password", "role"],
        },

        UsersResponse: {
          type: "object",
          properties: {
            status: {
              type: "string",
              example: "success",
            },
            message: {
              type: "string",
              example: "Lista de usuarios",
            },
            payload: {
              type: "array",
              items: {
                $ref: "#/components/schemas/User",
              },
            },
          },
        },

        UserResponse: {
          type: "object",
          properties: {
            status: {
              type: "string",
              example: "success",
            },
            message: {
              type: "string",
              example: "Obtener usuario por id",
            },
            payload: {
              $ref: "#/components/schemas/User",
            },
          },
        },

        Store: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "6a79ab5ca9932598dbd71277",
            },
            name: {
              type: "string",
              example: "Tienda de ejemplo",
            },
            address: {
              type: "string",
              example: "Calle Falsa 123",
            },
            owner: {
              type: "string",
              example: "6a79ab5ca9932598dbd71277",
            },
            isActive: {
              type: "boolean",
              example: true,
            },
          },
        },

        StoreInput: {
          type: "object",
          properties: {
            name: {
              type: "string",
              example: "Tienda de ejemplo",
            },
            address: {
              type: "string",
              example: "Calle Falsa 123",
            },
            owner: {
              type: "string",
              example: "6a79ab5ca9932598dbd71277",
            },
            isActive: {
              type: "boolean",
              example: true,
            },
          },
          required: ["name", "address", "owner"],
        },

        StoresResponse: {
          type: "object",
          properties: {
            status: {
              type: "string",
              example: "success",
            },
            message: {
              type: "string",
              example: "Lista de tiendas",
            },
            payload: {
              type: "array",
              items: {
                $ref: "#/components/schemas/Store",
              },
            },
          },
        },

        StoreResponse: {
          type: "object",
          properties: {
            status: {
              type: "string",
              example: "success",
            },
            message: {
              type: "string",
              example: "Obtener tienda por id",
            },
            payload: {
              $ref: "#/components/schemas/Store",
            },
          },
        },

        OrderItem: {
          type: "object",
          properties: {
            name: {
              type: "string",
              example: "Caja mediana",
            },
            quantity: {
              type: "number",
              example: 2,
            },
            price: {
              type: "number",
              example: 1500,
            },
          },
          required: ["name", "quantity", "price"],
        },

        Order: {
          type: "object",
          properties: {
            _id: {
              type: "string",
              example: "6a79acfc46e1267a367d8b2c",
            },
            customer: {
              type: "string",
              example: "6a79acfc46e1267a367d8b2c",
            },
            store: {
              type: "string",
              example: "6a79acfc46e1267a367d8b2c",
            },
            items: {
              type: "array",
              items: {
                $ref: "#/components/schemas/OrderItem",
              },
            },
            deliveryAddress: {
              type: "string",
              example: "Calle Falsa 123",
            },
            total: {
              type: "number",
              example: 3000,
            },
            status: {
              type: "string",
              example: "created",
            },
            priority: {
              type: "string",
              example: "normal",
            },
          },
        },

        OrderInput: {
          type: "object",
          properties: {
            customer: {
              type: "string",
              example: "6a79acfc46e1267a367d8b2c",
            },
            store: {
              type: "string",
              example: "6a79acfc46e1267a367d8b2c",
            },
            items: {
              type: "array",
              items: {
                $ref: "#/components/schemas/OrderItem",
              },
            },
            deliveryAddress: {
              type: "string",
              example: "Calle Falsa 123",
            },
            priority: {
              type: "string",
              example: "normal",
            },
          },
          required: ["customer", "store", "items", "deliveryAddress"],
        },

        OrderStatusInput: {
          type: "object",
          properties: {
            status: {
              type: "string",
              example: "assigned",
            },
          },
          required: ["status"],
        },

        OrdersResponse: {
          type: "object",
          properties: {
            status: {
              type: "string",
              example: "success",
            },
            message: {
              type: "string",
              example: "Lista de pedidos",
            },
            payload: {
              type: "array",
              items: {
                $ref: "#/components/schemas/Order",
              },
            },
          },
        },

        OrderResponse: {
          type: "object",
          properties: {
            status: {
              type: "string",
              example: "success",
            },
            message: {
              type: "string",
              example: "Obtener pedido por id",
            },
            payload: {
              $ref: "#/components/schemas/Order",
            },
          },
        },

        ErrorResponse: {
          type: "object",
          properties: {
            status: {
              type: "string",
              example: "error",
            },
            error: {
              type: "string",
              example: "USER_NOT_FOUND",
            },
            message: {
              type: "string",
              example: "Usuario no encontrado",
            },
          },
        },
      },
    },
  },

  apis: ["./src/routes/*.js"],
});
