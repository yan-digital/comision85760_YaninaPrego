import dotenv from "dotenv";

dotenv.config();

const requiredEnvVars = ["MONGODB_URI", "PORT", "NODE_ENV"];
requiredEnvVars.forEach((envVar) => {
  if (!process.env[envVar]) {
    throw new Error(`Falta configurar la variable de entorno: ${envVar}`);
  }
});

export const envConfig = {
  port: process.env.PORT,
  mongoUri: process.env.MONGODB_URI,
  nodeEnv: process.env.NODE_ENV,
  isProd: process.env.NODE_ENV === "production",
};
