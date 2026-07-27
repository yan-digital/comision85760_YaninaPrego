import mongoose from "mongoose";
import { envConfig } from "./env.js";

const connectDB = async () => {
  const mongoUri = envConfig.mongoUri;

  if (!mongoUri) {
    throw new Error("La variable de entorno MONGODB_URI no está configurada.");
  }
  await mongoose.connect(mongoUri);
  console.log("MongoDB conectado");
};

export default connectDB;
