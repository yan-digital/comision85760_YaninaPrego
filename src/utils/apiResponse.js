import { ERROR_DICTIONARY } from "./errorDictionary.js";

export function successResponse(
  res,
  { statusCode = 200, message = "Success", payload },
) {
  return res.status(statusCode).json({
    status: "success",
    message,
    payload,
  });
}

export function errorResponse(
  res,
  { statusCode = 500, error, message = "Internal Server Error" },
) {
  return res.status(statusCode).json({
    status: "error",
    message,
    error,
  });
}

export function createError(code, customMessage = null) {
  const errorDefinition =
    ERROR_DICTIONARY[code] || ERROR_DICTIONARY.INTERNAL_SERVER_ERROR;
  const error = new Error(customMessage || errorDefinition.message);
  error.code = ERROR_DICTIONARY[code] ? code : "INTERNAL_SERVER_ERROR";
  error.statusCode = errorDefinition.statusCode;

  return error;
}
