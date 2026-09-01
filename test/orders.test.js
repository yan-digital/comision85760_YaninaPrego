import { expect } from "chai";
import supertest from "supertest";
import mongoose from "mongoose";

import app from "../src/app.js";
import connectDB from "../src/config/db.js";

import UserModel from "../src/models/user.model.js";
import StoreModel from "../src/models/store.model.js";
import OrderModel from "../src/models/order.model.js";

import fs from "fs";

const requester = supertest(app);

const getFakeOrderId = () => new mongoose.Types.ObjectId();

const createTestUser = (overrides = {}) => ({
  firstName: "Test",
  lastName: "Usuario",
  email: `order-test-${Date.now()}-${Math.random()}@example.com`,
  password: "123456",
  role: "customer",
  ...overrides,
});

const createTestStore = (owner) => ({
  name: "Tienda de prueba",
  address: "Av. Siempre Viva 123",
  owner,
  isActive: true,
});

const createTestOrder = (customer, store, overrides = {}) => ({
  customer,
  store,
  items: [
    {
      name: "Producto de prueba",
      quantity: 2,
      price: 100,
    },
  ],
  deliveryAddress: "Calle Falsa 123",
  total: 200,
  ...overrides,
});

describe("Orders API", () => {
  before(async () => {
    await connectDB();
  });

  after(async () => {
    await mongoose.connection.close();
  });

  describe("GET /api/orders", () => {
    it("deberia devolver 200 y una lista de pedidos", async () => {
      const response = await requester.get("/api/orders");

      expect(response.status).to.equal(200);
      expect(response.body.status).to.equal("success");
      expect(response.body.message).to.equal("Lista de pedidos");
      expect(response.body.payload).to.be.an("array");
    });
  });

  describe("GET /api/orders/:oid", () => {
    it("deberia devolver 200 y el pedido solicitado", async () => {
      const storeUser = await UserModel.create(
        createTestUser({ role: "store" }),
      );

      const customer = await UserModel.create(createTestUser());

      const store = await StoreModel.create(createTestStore(storeUser._id));

      const order = await OrderModel.create(
        createTestOrder(customer._id, store._id),
      );

      const response = await requester.get(`/api/orders/${order._id}`);

      expect(response.status).to.equal(200);
      expect(response.body.status).to.equal("success");
      expect(response.body.message).to.equal("Pedido encontrado");
      expect(response.body.payload).to.be.an("object");
      expect(response.body.payload._id).to.equal(order._id.toString());

      await OrderModel.findByIdAndDelete(order._id);
      await StoreModel.findByIdAndDelete(store._id);
      await UserModel.deleteMany({
        _id: { $in: [storeUser._id, customer._id] },
      });
    });

    it("deberia devolver 404 si el pedido no existe", async () => {
      const fakeOrderId = getFakeOrderId();

      const response = await requester.get(`/api/orders/${fakeOrderId}`);

      expect(response.status).to.equal(404);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("ORDER_NOT_FOUND");
      expect(response.body.message).to.equal("Pedido no encontrado");
    });

    it("deberia devolver 400 si el ID no es valido", async () => {
      const response = await requester.get("/api/orders/id-invalido");

      expect(response.status).to.equal(400);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("VALIDATION_ERROR");
      expect(response.body.message).to.equal("ID invalido");
    });
  });

  describe("POST /api/orders", () => {
    it("deberia crear un pedido correctamente", async () => {
      const storeUser = await UserModel.create(
        createTestUser({ role: "store" }),
      );

      const customer = await UserModel.create(createTestUser());

      const store = await StoreModel.create(createTestStore(storeUser._id));

      const newOrder = createTestOrder(customer._id, store._id);

      const response = await requester.post("/api/orders").send(newOrder);

      expect(response.status).to.equal(201);
      expect(response.body.status).to.equal("success");
      expect(response.body.message).to.equal("Pedido creado");
      expect(response.body.payload).to.be.an("object");

      expect(response.body.payload.customer).to.equal(customer._id.toString());
      expect(response.body.payload.store).to.equal(store._id.toString());
      expect(response.body.payload.total).to.equal(200);
      expect(response.body.payload.status).to.equal("created");
      expect(response.body.payload.priority).to.equal("normal");

      await OrderModel.findByIdAndDelete(response.body.payload._id);
      await StoreModel.findByIdAndDelete(store._id);
      await UserModel.deleteMany({
        _id: { $in: [storeUser._id, customer._id] },
      });
    });

    it("deberia devolver 400 si faltan datos obligatorios", async () => {
      const invalidOrder = {
        deliveryAddress: "Calle Falsa 123",
      };

      const response = await requester.post("/api/orders").send(invalidOrder);

      expect(response.status).to.equal(400);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("VALIDATION_ERROR");
      expect(response.body.message).to.equal("Datos invalidos o incompletos");
    });

    it("deberia devolver 400 si el pedido no tiene items", async () => {
      const storeUser = await UserModel.create(
        createTestUser({ role: "store" }),
      );

      const customer = await UserModel.create(createTestUser());

      const store = await StoreModel.create(createTestStore(storeUser._id));

      const invalidOrder = createTestOrder(customer._id, store._id, {
        items: [],
      });

      const response = await requester.post("/api/orders").send(invalidOrder);

      expect(response.status).to.equal(400);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("ORDER_ITEMS_REQUIRED");
      expect(response.body.message).to.equal(
        "El pedido debe contener al menos un item",
      );

      await StoreModel.findByIdAndDelete(store._id);
      await UserModel.deleteMany({
        _id: { $in: [storeUser._id, customer._id] },
      });
    });

    it("deberia devolver 404 si el customer no existe", async () => {
      const fakeUserId = new mongoose.Types.ObjectId();
      const fakeStoreId = new mongoose.Types.ObjectId();

      const invalidOrder = createTestOrder(fakeUserId, fakeStoreId);

      const response = await requester.post("/api/orders").send(invalidOrder);

      expect(response.status).to.equal(404);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("USER_NOT_FOUND");
      expect(response.body.message).to.equal("Usuario no encontrado");
    });

    it("deberia devolver 404 si la tienda no existe", async () => {
      const customer = await UserModel.create(createTestUser());

      const fakeStoreId = new mongoose.Types.ObjectId();

      const invalidOrder = createTestOrder(customer._id, fakeStoreId);

      const response = await requester.post("/api/orders").send(invalidOrder);

      expect(response.status).to.equal(404);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("STORE_NOT_FOUND");
      expect(response.body.message).to.equal("Tienda no encontrada");

      await UserModel.findByIdAndDelete(customer._id);
    });
  });

  describe("PUT /api/orders/:oid/status", () => {
    it("deberia actualizar el estado del pedido correctamente", async () => {
      const storeUser = await UserModel.create(
        createTestUser({ role: "store" }),
      );

      const customer = await UserModel.create(createTestUser());

      const store = await StoreModel.create(createTestStore(storeUser._id));

      const order = await OrderModel.create(
        createTestOrder(customer._id, store._id),
      );

      const response = await requester
        .put(`/api/orders/${order._id}/status`)
        .send({
          status: "in_transit",
        });

      expect(response.status).to.equal(200);
      expect(response.body.status).to.equal("success");
      expect(response.body.message).to.equal("Estado del pedido actualizado");
      expect(response.body.payload).to.be.an("object");
      expect(response.body.payload._id).to.equal(order._id.toString());
      expect(response.body.payload.status).to.equal("in_transit");

      await OrderModel.findByIdAndDelete(order._id);
      await StoreModel.findByIdAndDelete(store._id);
      await UserModel.deleteMany({
        _id: { $in: [storeUser._id, customer._id] },
      });
    });

    it("deberia devolver 400 si el estado es invalido", async () => {
      const fakeOrderId = getFakeOrderId();

      const response = await requester
        .put(`/api/orders/${fakeOrderId}/status`)
        .send({
          status: "estado-inventado",
        });

      expect(response.status).to.equal(400);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("INVALID_ORDER_STATUS");
      expect(response.body.message).to.equal("Estado de pedido invalido");
    });

    it("deberia devolver 404 si el pedido no existe", async () => {
      const fakeOrderId = getFakeOrderId();

      const response = await requester
        .put(`/api/orders/${fakeOrderId}/status`)
        .send({
          status: "delivered",
        });

      expect(response.status).to.equal(404);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("ORDER_NOT_FOUND");
      expect(response.body.message).to.equal("Pedido no encontrado");
    });

    it("deberia devolver 400 si el ID no es valido", async () => {
      const response = await requester
        .put("/api/orders/id-invalido/status")
        .send({
          status: "delivered",
        });

      expect(response.status).to.equal(400);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("VALIDATION_ERROR");
      expect(response.body.message).to.equal("ID invalido");
    });
  });

  describe("DELETE /api/orders/:oid", () => {
    it("deberia eliminar un pedido correctamente", async () => {
      const storeUser = await UserModel.create(
        createTestUser({ role: "store" }),
      );

      const customer = await UserModel.create(createTestUser());

      const store = await StoreModel.create(createTestStore(storeUser._id));

      const order = await OrderModel.create(
        createTestOrder(customer._id, store._id),
      );

      const response = await requester.delete(`/api/orders/${order._id}`);

      expect(response.status).to.equal(200);
      expect(response.body.status).to.equal("success");
      expect(response.body.message).to.equal("Pedido eliminado");
      expect(response.body.payload).to.be.an("object");
      expect(response.body.payload._id).to.equal(order._id.toString());

      const deletedOrder = await OrderModel.findById(order._id);

      expect(deletedOrder).to.equal(null);

      await StoreModel.findByIdAndDelete(store._id);
      await UserModel.deleteMany({
        _id: { $in: [storeUser._id, customer._id] },
      });
    });

    it("deberia devolver 404 si el pedido no existe", async () => {
      const fakeOrderId = getFakeOrderId();

      const response = await requester.delete(`/api/orders/${fakeOrderId}`);

      expect(response.status).to.equal(404);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("ORDER_NOT_FOUND");
      expect(response.body.message).to.equal("Pedido no encontrado");
    });

    it("deberia devolver 400 si el ID no es valido", async () => {
      const response = await requester.delete("/api/orders/id-invalido");

      expect(response.status).to.equal(400);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("VALIDATION_ERROR");
      expect(response.body.message).to.equal("ID invalido");
    });
  });
  describe("POST /api/orders/:oid/proof", () => {
    it("deberia subir un comprobante correctamente", async () => {
      const storeUser = await UserModel.create(
        createTestUser({ role: "store" }),
      );

      const customer = await UserModel.create(createTestUser());

      const store = await StoreModel.create(createTestStore(storeUser._id));

      const order = await OrderModel.create(
        createTestOrder(customer._id, store._id),
      );

      const response = await requester
        .post(`/api/orders/${order._id}/proof`)
        .attach("proof", Buffer.from("%PDF-1.4 archivo de prueba"), {
          filename: "comprobante.pdf",
          contentType: "application/pdf",
        });

      expect(response.status).to.equal(200);
      expect(response.body.status).to.equal("success");
      expect(response.body.message).to.equal(
        "Comprobante agregado correctamente",
      );
      expect(response.body.payload).to.be.an("object");

      const updatedOrder = await OrderModel.findById(order._id);

      expect(updatedOrder.proof).to.be.an("object");
      expect(updatedOrder.proof.originalName).to.equal("comprobante.pdf");
      expect(updatedOrder.proof.mimeType).to.equal("application/pdf");

      if (updatedOrder.proof.path) {
        await fs.promises.unlink(updatedOrder.proof.path);
      }

      await OrderModel.findByIdAndDelete(order._id);
      await StoreModel.findByIdAndDelete(store._id);
      await UserModel.deleteMany({
        _id: { $in: [storeUser._id, customer._id] },
      });
    });

    it("deberia devolver 404 si el pedido no existe", async () => {
      const fakeOrderId = getFakeOrderId();

      const response = await requester
        .post(`/api/orders/${fakeOrderId}/proof`)
        .attach("proof", Buffer.from("%PDF-1.4 archivo de prueba"), {
          filename: "comprobante.pdf",
          contentType: "application/pdf",
        });

      expect(response.status).to.equal(404);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("ORDER_NOT_FOUND");
      expect(response.body.message).to.equal("Pedido no encontrado");
    });
  });
});
