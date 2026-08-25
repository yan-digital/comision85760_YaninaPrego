import { expect } from "chai";
import supertest from "supertest";
import mongoose from "mongoose";
import StoreModel from "../src/models/store.model.js";
import UserModel from "../src/models/user.model.js";

import app from "../src/app.js";
import connectDB from "../src/config/db.js";

const requester = supertest(app);

const createTestUser = (overrides = {}) => ({
  firstName: "Test",
  lastName: "Store",
  email: `store-${Date.now()}-${Math.random()}@example.com`,
  password: "123456",
  role: "store",
  ...overrides,
});

const createTestStore = (owner) => ({
  name: "Tienda de prueba",
  address: "Av. Siempre Viva 123",
  owner,
  isActive: true,
});

const getFakeStoreId = () => new mongoose.Types.ObjectId();

describe("Stores API", () => {
  before(async () => {
    await connectDB();
  });
  after(async () => {
    await mongoose.connection.close();
  });
  describe("GET /api/stores", () => {
    it("deberia devolver 200 y una lista de tiendas", async () => {
      const response = await requester.get("/api/stores");

      expect(response.status).to.equal(200);
      expect(response.body.status).to.equal("success");
      expect(response.body.message).to.equal("Lista de tiendas");
      expect(response.body.payload).to.be.an("array");
    });
  });

  describe("GET /api/stores/:sid", () => {
    it("deberia devolver 200 y la tienda solicitada", async () => {
      const storesResponse = await requester.get("/api/stores");
      const storeId = storesResponse.body.payload[0]._id;

      const response = await requester.get(`/api/stores/${storeId}`);

      expect(response.status).to.equal(200);
      expect(response.body.status).to.equal("success");
      expect(response.body.message).to.equal("Tienda encontrada");
      expect(response.body.payload).to.be.an("object");
      expect(response.body.payload._id).to.equal(storeId);
    });
    it("deberia devolver 404 si la tienda no existe", async () => {
      const fakeId = getFakeStoreId();

      const response = await requester.get(`/api/stores/${fakeId}`);

      expect(response.status).to.equal(404);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("STORE_NOT_FOUND");
      expect(response.body.message).to.equal("Tienda no encontrada");
    });
    it("deberia devolver 400 si el ID no es valido", async () => {
      const response = await requester.get("/api/stores/id-invalido");

      expect(response.status).to.equal(400);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("VALIDATION_ERROR");
      expect(response.body.message).to.equal("ID invalido");
    });
  });

  describe("POST /api/stores", () => {
    it("deberia crear una tienda correctamente", async () => {
      const userData = createTestUser();

      const userResponse = await requester.post("/api/users").send(userData);

      expect(userResponse.status).to.equal(201);
      const userId = userResponse.body.payload._id;
      const newStore = createTestStore(userId);
      const response = await requester.post("/api/stores").send(newStore);

      expect(response.status).to.equal(201);
      expect(response.body.status).to.equal("success");
      expect(response.body.message).to.equal("Tienda creada");
      expect(response.body.payload).to.be.an("object");
      expect(response.body.payload.name).to.equal(newStore.name);
      expect(response.body.payload.address).to.equal(newStore.address);
      expect(response.body.payload.owner).to.equal(userId);

      await StoreModel.findByIdAndDelete(response.body.payload._id);
      await UserModel.findByIdAndDelete(userId);
    });
    it("deberia devolver 400 si faltan datos obligatorios", async () => {
      const invalidStore = {
        name: "Tienda incompleta",
        address: "Av. Siempre Viva 123",
      };

      const response = await requester.post("/api/stores").send(invalidStore);

      expect(response.status).to.equal(400);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("VALIDATION_ERROR");
      expect(response.body.message).to.equal("Datos invalidos o incompletos");
    });
    it("deberia devolver 404 si el owner no existe", async () => {
      const fakeUserId = new mongoose.Types.ObjectId();

      const invalidStore = createTestStore(fakeUserId);

      const response = await requester.post("/api/stores").send(invalidStore);

      expect(response.status).to.equal(404);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("USER_NOT_FOUND");
      expect(response.body.message).to.equal("Usuario no encontrado");
    });
    it("deberia devolver 400 si el owner no tiene rol store", async () => {
      const userData = createTestUser({
        role: "customer",
      });
      const userResponse = await requester.post("/api/users").send(userData);
      expect(userResponse.status).to.equal(201);
      const userId = userResponse.body.payload._id;
      const invalidStore = createTestStore(userId);
      const response = await requester.post("/api/stores").send(invalidStore);

      expect(response.status).to.equal(400);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("INVALID_USER_ROLE");
      expect(response.body.message).to.equal("Rol de usuario invalido");

      await UserModel.findByIdAndDelete(userId);
    });
  });

  describe("PUT /api/stores/:sid", () => {
    it("deberia actualizar una tienda correctamente", async () => {
      const userData = createTestUser();
      const userResponse = await requester.post("/api/users").send(userData);

      expect(userResponse.status).to.equal(201);

      const userId = userResponse.body.payload._id;

      const storeData = createTestStore(userId);

      const createResponse = await requester
        .post("/api/stores")
        .send(storeData);

      expect(createResponse.status).to.equal(201);

      const storeId = createResponse.body.payload._id;

      const updates = {
        name: "Tienda Actualizada",
        address: "Nueva dirección 456",
      };

      const response = await requester
        .put(`/api/stores/${storeId}`)
        .send(updates);

      expect(response.status).to.equal(200);
      expect(response.body.status).to.equal("success");
      expect(response.body.message).to.equal("Tienda actualizada");
      expect(response.body.payload).to.be.an("object");
      expect(response.body.payload._id).to.equal(storeId);
      expect(response.body.payload.name).to.equal("Tienda Actualizada");
      expect(response.body.payload.address).to.equal("Nueva dirección 456");

      await StoreModel.findByIdAndDelete(storeId);
      await UserModel.findByIdAndDelete(userId);
    });
    it("deberia devolver 404 si la tienda no existe", async () => {
      const fakeId = getFakeStoreId();

      const response = await requester.put(`/api/stores/${fakeId}`).send({
        name: "No Existe",
      });

      expect(response.status).to.equal(404);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("STORE_NOT_FOUND");
      expect(response.body.message).to.equal("Tienda no encontrada");
    });

    it("deberia devolver 400 si el ID no es valido", async () => {
      const response = await requester.put("/api/stores/id-invalido").send({
        name: "Test",
      });

      expect(response.status).to.equal(400);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("VALIDATION_ERROR");
      expect(response.body.message).to.equal("ID invalido");
    });
  });
  describe("DELETE /api/stores/:sid", () => {
    it("deberia eliminar una tienda correctamente", async () => {
      const userData = createTestUser();

      const userResponse = await requester.post("/api/users").send(userData);

      expect(userResponse.status).to.equal(201);

      const userId = userResponse.body.payload._id;

      const storeData = createTestStore(userId);

      const createResponse = await requester
        .post("/api/stores")
        .send(storeData);

      expect(createResponse.status).to.equal(201);

      const storeId = createResponse.body.payload._id;

      const response = await requester.delete(`/api/stores/${storeId}`);

      expect(response.status).to.equal(200);
      expect(response.body.status).to.equal("success");
      expect(response.body.message).to.equal("Tienda eliminada");
      expect(response.body.payload).to.be.an("object");
      expect(response.body.payload._id).to.equal(storeId);

      const deletedStore = await StoreModel.findById(storeId);

      expect(deletedStore).to.equal(null);

      await UserModel.findByIdAndDelete(userId);
    });

    it("deberia devolver 404 si la tienda no existe", async () => {
      const fakeId = getFakeStoreId();

      const response = await requester.delete(`/api/stores/${fakeId}`);

      expect(response.status).to.equal(404);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("STORE_NOT_FOUND");
      expect(response.body.message).to.equal("Tienda no encontrada");
    });

    it("deberia devolver 400 si el ID no es valido", async () => {
      const response = await requester.delete("/api/stores/id-invalido");

      expect(response.status).to.equal(400);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("VALIDATION_ERROR");
      expect(response.body.message).to.equal("ID invalido");
    });
  });
});
