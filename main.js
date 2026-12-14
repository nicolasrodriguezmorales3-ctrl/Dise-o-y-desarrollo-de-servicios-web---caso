import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import estudiantesRoutes from "./src/Routes/estudiantesRoutes.js";
import profesoresRoutes from "./src/Routes/profesoresRoutes.js";
import usuariosRoutes from "./src/Routes/usuariosRoutes.js";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rutaFrontend = path.join(__dirname, "Frontend");

app.use(cors());

// MUY IMPORTANTE: debe ir ANTES de app.use("/auth", ...) para leer el JSON de Postman
app.use(express.json());

app.use(express.static(rutaFrontend));

app.get("/", (req, res) => {
    res.sendFile(path.join(rutaFrontend, "index.html"));
});

// Rutas después de express.json()
app.use("/auth", usuariosRoutes);
app.use("/estudiantes", estudiantesRoutes);
app.use("/profesores", profesoresRoutes);

app.listen(9001, () => {
    console.log("Escuchando en la ruta http://localhost:9001");
});