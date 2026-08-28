import { Router } from "express";
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  uploadUserDocument,
} from "../controllers/users.controller.js";
import upload from "../middlewares/upload.middleware.js";

const router = Router();
/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Obtener todos los usuarios
 *     description: Obtiene una lista de todos los usuarios registrados en el sistema.
 *     tags:
 *       - Users
 *     responses:
 *       200:
 *         description: Lista de usuarios
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/UsersResponse"
 */
router.get("/", getUsers);
/**
 * @swagger
 * /api/users/{uid}:
 *  get:
 *     summary: Obtener un usuario por ID
 *     description: Obtiene los detalles de un usuario específico por su ID.
 *     tags:
 *       - Users
 *     parameters:
 *       - in: path
 *         name: uid
 *         required: true
 *         description: ID del usuario a obtener
 *         schema:
 *           type: string
 *           example: 6a79acfc46e1267a367d8b2c
 *     responses:
 *       200:
 *         description: Detalles del usuario
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/UserResponse"
 *       404:
 *         description: Usuario no encontrado
 *         content:
 *           application/json:
 *             schema:
 *              $ref: "#/components/schemas/ErrorResponse"
 */
router.get("/:uid", getUserById);
/**
 * @swagger
 * /api/users:
 *   post:
 *     summary: Crear un usuario
 *     description: Crea un usuario con los datos solicitados
 *     tags:
 *       - Users
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/UserInput"
 *     responses:
 *       201:
 *         description: Usuario agregado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/UserResponse"
 *       400:
 *         description: Datos invalidos o incompletos
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 */
router.post("/", createUser);
/**
 * @swagger
 * /api/users/{uid}:
 *   put:
 *     summary: Actualizar un usuario
 *     description: Actualiza un usuario por id
 *     tags:
 *       - Users
 *     parameters:
 *       - in: path
 *         name: uid
 *         required: true
 *         description: ID del usuario
 *         schema:
 *           type: string
 *           example: 6a79acfc46e1267a367d8b2c
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/UserInput"
 *     responses:
 *       200:
 *         description: Usuario actualizado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/UserResponse"
 *       404:
 *         description: Usuario no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 */
router.put("/:uid", updateUser);
/**
 * @swagger
 * /api/users/{uid}:
 *   delete:
 *     summary: Eliminar un usuario
 *     description: Elimina un usuario por ID
 *     tags:
 *       - Users
 *     parameters:
 *       - in: path
 *         name: uid
 *         required: true
 *         description: ID del usuario
 *         schema:
 *           type: string
 *           example: 6a79acfc46e1267a367d8b2c
 *     responses:
 *       200:
 *         description: Usuario eliminado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/UserResponse"
 *       404:
 *         description: Usuario no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/ErrorResponse"
 */
router.delete("/:uid", deleteUser);
/**
 * @swagger
 *  /api/users/{uid}/documents:
 *    post:
 *      summary: Subir un documento de usuario
 *      description: Permite subir un documento PDF y asociarlo a un usuario existente.
 *      tags:
 *        - Users
 *      parameters:
 *        - in: path
 *          name: uid
 *          required: true
 *          description: ID del usuario al que se asociará el documento
 *          schema:
 *            type: string
 *            example: 6a79acfc46e1267a367d8b2c
 *      requestBody:
 *        required: true
 *        content:
 *          multipart/form-data:
 *            schema:
 *              type: object
 *              required:
 *                - document
 *                - type
 *              properties:
 *                document:
 *                  type: string
 *                  format: binary
 *                  description: Archivo PDF del documento
 *                type:
 *                  type: string
 *                  description: Tipo de documento
 *                  example: user_document
 *      responses:
 *        200:
 *          description: Documento agregado correctamente
 *          content:
 *            application/json:
 *            schema:
 *              $ref: "#/components/schemas/UserResponse"
 *        400:
 *          description: Archivo faltante, tipo de documento invalido o tipo de archivo no permitido
 *          content:
 *            application/json:
 *              schema:
 *                $ref: "#/components/schemas/ErrorResponse"
 *        404:
 *          description: Usuario no encontrado
 *          content:
 *            application/json:
 *              schema:
 *                $ref: "#/components/schemas/ErrorResponse"
 */
router.post("/:uid/documents", upload.single("document"), uploadUserDocument);

export default router;
