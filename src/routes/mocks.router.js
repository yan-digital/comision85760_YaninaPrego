import { generateUserMock, generateUserMocks } from "../mocks/users.mock.js";
import { generateOrderMocks } from "../mocks/orders.mock.js";
import { generateData } from "../controllers/mocks.controller.js";
import { Router } from "express";

const router = Router();

router.get("/mockingusers", async (req, res) => {
  try {
    const users = await generateUserMocks(5);

    res.status(200).json({
      status: "success",
      payload: users,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Error al generar usuario mock",
      error: error.message,
    });
  }
});

router.get("/mockingorders", (req, res) => {
  try {
    const orders = generateOrderMocks(5);
    res.status(200).json({
      status: "success",
      payload: orders,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Error al generar orden mock",
      error: error.message,
    });
  }
});

router.post("/generateData", generateData);
export default router;
