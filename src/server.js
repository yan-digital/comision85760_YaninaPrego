import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";
import { envConfig } from "./config/env.js";

const PORT = envConfig.PORT;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Servidor escuchando en el puerto ${PORT}`);
    });
  } catch (error) {
    console.error("Error al iniciar el servidor:", error);
    process.exit(1);
  }
};

startServer();
