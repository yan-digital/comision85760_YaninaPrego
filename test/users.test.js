import { expect } from "chai";
import supertest from "supertest";
import mongoose from "mongoose";
import UserModel from "../src/models/user.model.js";

import app from "../src/app.js";
import connectDB from "../src/config/db.js";

const requester = supertest(app);
const createTestUser = (overrides = {}) => ({
  firstName: "Test",
  lastName: "Usuario",
  email: `test-${Date.now()}-${Math.random()}@example.com`,
  password: "123456",
  role: "customer",
  ...overrides,
});

const getFakeUserId = () => new mongoose.Types.ObjectId();

describe("Users API", () => {
  before(async () => {
    await connectDB();
  });
  after(async () => {
    await mongoose.connection.close();
  });

  describe("GET /api/users", () => {
    it("deberia devolver 200 y una lista de usuarios", async () => {
      const response = await requester.get("/api/users");

      expect(response.status).to.equal(200);
      expect(response.body.status).to.equal("success");
      expect(response.body.message).to.equal("Lista de usuarios");
      expect(response.body.payload).to.be.an("array");
    });
  });
  describe("GET /api/users/:uid", () => {
    it("deberia devolver 200 y el usuario solicitado", async () => {
      const usersResponse = await requester.get("/api/users");
      const userId = usersResponse.body.payload[0]._id;

      const response = await requester.get(`/api/users/${userId}`);

      expect(response.status).to.equal(200);
      expect(response.body.status).to.equal("success");
      expect(response.body.message).to.equal("Usuario encontrado");
      expect(response.body.payload).to.be.an("object");
      expect(response.body.payload._id).to.equal(userId);
    });

    it("deberia devolver 404 si el usuario no existe", async () => {
      const fakeId = getFakeUserId();

      const response = await requester.get(`/api/users/${fakeId}`);

      expect(response.status).to.equal(404);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("USER_NOT_FOUND");
      expect(response.body.message).to.equal("Usuario no encontrado");
    });

    it("deberia devolver 400 si el ID no es valido", async () => {
      const response = await requester.get("/api/users/id-invalido");

      expect(response.status).to.equal(400);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("VALIDATION_ERROR");
      expect(response.body.message).to.equal("ID invalido");
    });
  });
  describe("POST /api/users", () => {
    it("deberia crear un usuario correctamente", async () => {
      const newUser = createTestUser();

      const response = await requester.post("/api/users").send(newUser);

      expect(response.status).to.equal(201);
      expect(response.body.status).to.equal("success");
      expect(response.body.message).to.equal("Usuario creado");
      expect(response.body.payload).to.be.an("object");
      expect(response.body.payload.email).to.equal(newUser.email);

      await UserModel.findByIdAndDelete(response.body.payload._id);
    });

    it("deberia devolver 400 si faltan datos obligatorios", async () => {
      const invalidUser = createTestUser({
        password: undefined,
      });

      const response = await requester.post("/api/users").send(invalidUser);

      expect(response.status).to.equal(400);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("VALIDATION_ERROR");
      expect(response.body.message).to.equal("Datos invalidos o incompletos");
    });

    it("deberia devolver 400 si el rol es invalido", async () => {
      const invalidUser = createTestUser({
        role: "admin-inventado",
      });

      const response = await requester.post("/api/users").send(invalidUser);

      expect(response.status).to.equal(400);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("INVALID_USER_ROLE");
      expect(response.body.message).to.equal("Rol de usuario invalido");
    });

    it("deberia devolver 409 si el email ya existe", async () => {
      const existingUser = createTestUser({
        firstName: "Test",
        lastName: "Duplicado",
        email: `duplicate-${Date.now()}@example.com`,
      });

      const firstResponse = await requester
        .post("/api/users")
        .send(existingUser);

      expect(firstResponse.status).to.equal(201);

      const secondResponse = await requester
        .post("/api/users")
        .send(existingUser);

      expect(secondResponse.status).to.equal(409);
      expect(secondResponse.body.status).to.equal("error");
      expect(secondResponse.body.error).to.equal("USER_ALREADY_EXISTS");
      expect(secondResponse.body.message).to.equal(
        "Ya existe un usuario con ese correo electronico",
      );

      await UserModel.findByIdAndDelete(firstResponse.body.payload._id);
    });
  });
  describe("PUT /api/users/:uid", () => {
    it("deberia actualizar un usuario correctamente", async () => {
      const newUser = createTestUser({
        lastName: "Original",
        email: `update-${Date.now()}@example.com`,
      });

      const createResponse = await requester.post("/api/users").send(newUser);

      expect(createResponse.status).to.equal(201);

      const userId = createResponse.body.payload._id;

      const updates = {
        firstName: "Test Actualizado",
        lastName: "Usuario Actualizado",
      };

      const response = await requester
        .put(`/api/users/${userId}`)
        .send(updates);

      expect(response.status).to.equal(200);
      expect(response.body.status).to.equal("success");
      expect(response.body.message).to.equal("Usuario actualizado");
      expect(response.body.payload).to.be.an("object");
      expect(response.body.payload._id).to.equal(userId);
      expect(response.body.payload.firstName).to.equal("Test Actualizado");
      expect(response.body.payload.lastName).to.equal("Usuario Actualizado");

      await UserModel.findByIdAndDelete(userId);
    });

    it("deberia devolver 404 si el usuario no existe", async () => {
      const fakeId = getFakeUserId();

      const response = await requester.put(`/api/users/${fakeId}`).send({
        firstName: "No Existe",
      });

      expect(response.status).to.equal(404);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("USER_NOT_FOUND");
      expect(response.body.message).to.equal("Usuario no encontrado");
    });

    it("deberia devolver 400 si el ID no es valido", async () => {
      const response = await requester.put("/api/users/id-invalido").send({
        firstName: "Test",
      });

      expect(response.status).to.equal(400);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("VALIDATION_ERROR");
      expect(response.body.message).to.equal("ID invalido");
    });
  });
  describe("DELETE /api/users/:uid", () => {
    it("deberia eliminar un usuario correctamente", async () => {
      const newUser = createTestUser({
        lastName: "Eliminar",
        email: `delete-${Date.now()}@ecample.com`,
      });

      const createResponse = await requester.post("/api/users").send(newUser);

      expect(createResponse.status).to.equal(201);

      const userId = createResponse.body.payload._id;

      const response = await requester.delete(`/api/users/${userId}`);

      expect(response.status).to.equal(200);
      expect(response.body.status).to.equal("success");
      expect(response.body.message).to.equal("Usuario eliminado");
      expect(response.body.payload).to.be.an("object");
      expect(response.body.payload._id).to.equal(userId);

      const deletedUser = await UserModel.findById(userId);

      expect(deletedUser).to.equal(null);
    });

    it("deberia devolver 404 si el usuario no existe", async () => {
      const fakeId = getFakeUserId();

      const response = await requester.delete(`/api/users/${fakeId}`);

      expect(response.status).to.equal(404);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("USER_NOT_FOUND");
      expect(response.body.message).to.equal("Usuario no encontrado");
    });

    it("deberia devolver 400 si el ID no es valido", async () => {
      const response = await requester.delete("/api/users/id-invalido");

      expect(response.status).to.equal(400);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("VALIDATION_ERROR");
      expect(response.body.message).to.equal("ID invalido");
    });
  });
  describe("POST /api/users/:uid/documents", () => {
    let userId;

    beforeEach(async () => {
      const response = await requester.post("/api/users").send({
        firstName: "Test",
        lastName: "Documento",
        email: `document-${Date.now()}-${Math.random()}@example.com`,
        password: "123456",
        role: "customer",
      });

      userId = response.body.payload._id;
    });

    afterEach(async () => {
      await UserModel.findByIdAndDelete(userId);
    });

    it("deberia subir un documento correctamente", async () => {
      const response = await requester
        .post(`/api/users/${userId}/documents`)
        .field("type", "user_document")
        .attach("document", "test/fixtures/test.pdf");

      expect(response.status).to.equal(200);
      expect(response.body.status).to.equal("success");
      expect(response.body.message).to.equal(
        "Documento agregado correctamente",
      );

      expect(response.body.payload).to.be.an("object");
      expect(response.body.payload._id).to.equal(userId);
      expect(response.body.payload.documents).to.be.an("array");
      expect(response.body.payload.documents).to.have.lengthOf(1);

      const document = response.body.payload.documents[0];

      expect(document).to.have.property("originalName");
      expect(document).to.have.property("fileName");
      expect(document).to.have.property("path");
      expect(document).to.have.property("mimeType");
      expect(document).to.have.property("size");
      expect(document.type).to.equal("user_document");
    });

    it("deberia devolver 404 si el usuario no existe", async () => {
      const fakeId = new mongoose.Types.ObjectId();

      const response = await requester
        .post(`/api/users/${fakeId}/documents`)
        .field("type", "user_document")
        .attach("document", "test/fixtures/test.pdf");

      expect(response.status).to.equal(404);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("USER_NOT_FOUND");
      expect(response.body.message).to.equal("Usuario no encontrado");
    });

    it("deberia devolver 400 si no se adjunta un archivo", async () => {
      const response = await requester
        .post(`/api/users/${userId}/documents`)
        .field("type", "user_document");

      expect(response.status).to.equal(400);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("FILE_REQUIRED");
      expect(response.body.message).to.equal("Debe adjuntar un archivo");
    });

    it("deberia devolver 400 si el tipo de documento es invalido", async () => {
      const response = await requester
        .post(`/api/users/${userId}/documents`)
        .field("type", "documento_inventado")
        .attach("document", "test/fixtures/test.pdf");

      expect(response.status).to.equal(400);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("INVALID_DOCUMENT_TYPE");
      expect(response.body.message).to.equal("Tipo de documento invalido");
    });

    it("deberia devolver 400 si el archivo no es un PDF", async () => {
      const response = await requester
        .post(`/api/users/${userId}/documents`)
        .field("type", "user_document")
        .attach("document", "package.json");

      expect(response.status).to.equal(400);
      expect(response.body.status).to.equal("error");
      expect(response.body.error).to.equal("INVALID_FILE_TYPE");
      expect(response.body.message).to.equal("Tipo de archivo no permitido");
    });
  });
});
