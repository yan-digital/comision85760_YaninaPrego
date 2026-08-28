import { createError, errorResponse } from "../utils/apiResponse.js";
import logger from "../config/logger.js";

export function errorHandler(err, req, res, next) {
  let handledError = err;

  if (err.name === "CastError") {
    handledError = createError("VALIDATION_ERROR", "ID invalido");
  }

  if (err.code === 11000) {
    handledError = createError("USER_ALREADY_EXISTS");
  }

  if (err.code === "LIMIT_FILE_SIZE") {
    handledError = createError("FILE_TOO_LARGE");
  }

  const statusCode = handledError.statusCode || 500;

  if (statusCode >= 500) {
    logger.error(`Error interno del servidor: ${handledError.message}`);
  } else {
    logger.warning(`Error de negocio: ${handledError.message}`);
  }
  return errorResponse(res, {
    statusCode,
    error: handledError.code || "INTERNAL_SERVER_ERROR",
    message: handledError.message,
  });
}
