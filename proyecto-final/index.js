import "dotenv/config";
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import productsRouter from "./src/routes/products.routes.js";
import authRouter from "./src/routes/auth.routes.js";

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use("/api", productsRouter);
app.use("/auth", authRouter);

app.use((req, res) => {
  res.status(404).json({
    error: "Ruta no encontrada",
    mensaje: `El recurso ${req.method} ${req.url} no existe`,
  });
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "El body de la petición no es un JSON válido" });
  }
  console.error(err);
  res.status(500).json({ error: "Error interno del servidor" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
