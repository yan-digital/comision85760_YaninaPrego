import mongoose from "mongoose";
import { envConfig } from "./env.js";
import logger from "./logger.js";

const connectDB = async () => {
  const mongoUri = envConfig.mongoUri;

  if (!mongoUri) {
    throw new Error("La variable de entorno MONGODB_URI no está configurada.");
  }

  try {
    await mongoose.connect(mongoUri);
    logger.info("MongoDB conectado");
  } catch (error) {
    logger.fatal(`Error al conectar con MongoDB: ${error.message}`);
    throw error;
  }
};

export default connectDB;
