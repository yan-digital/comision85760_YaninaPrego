import dotenv from "dotenv";

dotenv.config();

const requiredEnvVars = ["MONGODB_URI", "JWT_SECRET"];
requiredEnvVars.forEach((envVar) => {
  if (!process.env[envVar]) {
    throw new Error(`Falta configurar la variable de entorno: ${envVar}`);
  }
});

export const envConfig = {
  port: process.env.PORT || 3000,
  mongoUri:
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/shipnow-api-85760",
  nodeEnv: process.env.NODE_ENV || "development",
};
