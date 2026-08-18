import { Router } from "express";
import logger from "../config/logger.js";
import { successResponse } from "../utils/apiResponse.js";

const router = Router();

router.get("/", (req, res) => {
  logger.debug("Log de prueba: debug");
  logger.http("Log de prueba: http");
  logger.info("Log de prueba: info");
  logger.warning("Log de prueba: warning");
  logger.error("Log de prueba: error");
  logger.fatal("Log de prueba: fatal");

  return successResponse(res, {
    message: "Logs de prueba generados correctamente",
  });
});

export default router;
