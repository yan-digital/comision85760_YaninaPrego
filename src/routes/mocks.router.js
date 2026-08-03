import { generateUserMock } from "../mocks/users.mock.js";
import { generateOrderMocks } from "../mocks/orders.mock.js";
import { generateData } from "../controllers/mocks.controller.js";
import { Router } from "express";

const router = Router();

router.get("/mockingusers", (req, res) => {
  const users = generateUserMock();
  res.status(200).json({
    status: "success",
    payload: users,
  });
});

router.get("/mockingorders", (req, res) => {
  const orders = generateOrderMocks(5);
  res.status(200).json({
    status: "success",
    payload: orders,
  });
});

router.post("/generate-data", generateData);
export default router;
