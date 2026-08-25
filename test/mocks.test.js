import { expect } from "chai";
import supertest from "supertest";
import mongoose from "mongoose";
import app from "../src/app.js";
import connectDB from "../src/config/db.js";
import UserModel from "../src/models/user.model.js";
import StoreModel from "../src/models/store.model.js";
import OrderModel from "../src/models/order.model.js";

const requester = supertest(app);
before(async () => {
  await connectDB();
});

after(async () => {
  await mongoose.connection.close();
});

describe("GET /", () => {
  it("debería devolver 200 y el mensaje de bienvenida", async () => {
    const response = await requester.get("/");

    expect(response.status).to.equal(200);
    expect(response.body.status).to.equal("success");
    expect(response.body.message).to.equal("ShipNow API");
  });
});

describe("GET /health", () => {
  it("debería devolver 200 y confirmar que la API funciona", async () => {
    const response = await requester.get("/health");

    expect(response.status).to.equal(200);
    expect(response.body.status).to.equal("success");
    expect(response.body.message).to.equal("API funcionando");
  });
});

describe("GET /api/mocks/mockingusers", () => {
  it("debería devolver 200 y una lista de usuarios mock", async () => {
    const response = await requester.get("/api/mocks/mockingusers");

    expect(response.status).to.equal(200);
    expect(response.body.status).to.equal("success");
    expect(response.body.payload).to.be.an("array");
    expect(response.body.payload).to.have.lengthOf(5);

    const user = response.body.payload[0];

    expect(user).to.have.property("firstName");
    expect(user).to.have.property("lastName");
    expect(user).to.have.property("email");
    expect(user).to.have.property("password");
    expect(user).to.have.property("role");
  });
});

describe("Mocks API", () => {
  describe("GET /api/mocks/mockingorders", () => {
    it("debería devolver 200 y una lista de pedidos mock", async () => {
      const response = await requester.get("/api/mocks/mockingorders");

      expect(response.status).to.equal(200);
      expect(response.body.status).to.equal("success");
      expect(response.body.payload).to.be.an("array");
      expect(response.body.payload).to.have.lengthOf(5);

      const order = response.body.payload[0];

      expect(order).to.have.property("customer");
      expect(order).to.have.property("store");
      expect(order).to.have.property("items");
      expect(order).to.have.property("deliveryAddress");
      expect(order).to.have.property("total");
      expect(order).to.have.property("status");
      expect(order).to.have.property("priority");

      expect(order.items).to.be.an("array");
    });
  });

  describe("POST /api/mocks/generateData", () => {
    it("debería generar usuarios, tiendas y pedidos", async () => {
      const response = await requester.post("/api/mocks/generateData").send({
        users: 2,
        stores: 2,
        orders: 3,
      });

      expect(response.status).to.equal(200);
      expect(response.body.status).to.equal("success");
      expect(response.body.payload).to.be.an("object");

      expect(response.body.payload.users).to.equal(4);
      expect(response.body.payload.stores).to.equal(2);
      expect(response.body.payload.orders).to.equal(3);
    });

    it("debería devolver 400 si las cantidades son inválidas", async () => {
      const response = await requester.post("/api/mocks/generateData").send({
        users: 0,
        stores: 1,
        orders: 1,
      });

      expect(response.status).to.equal(400);
      expect(response.body.status).to.equal("error");
      expect(response.body.message).to.equal(
        "Las cantidades de usuarios, tiendas y pedidos deben ser números enteros positivos",
      );
    });
  });
});

describe("404 - Ruta inexistente", () => {
  it("debería devolver 404 si la ruta no existe", async () => {
    const response = await requester.get("/api/ruta-que-no-existe");

    expect(response.status).to.equal(404);
    expect(response.body.status).to.equal("error");
    expect(response.body.error).to.equal("ROUTE_NOT_FOUND");
    expect(response.body.message).to.equal("Ruta no encontrada");
  });
});
