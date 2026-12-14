import express from "express";
import cors from "cors";
// path y fileURLToPath nos ayudan a construir rutas exactas hacia nuestras carpetas
import path from "path";
import { fileURLToPath } from "url";

import estudiantesRoutes from "./src/Routes/estudiantesRoutes.js";
import profesoresRoutes from "./src/Routes/profesoresRoutes.js";
import usuariosRoutes from "./src/Routes/usuariosRoutes.js";

const app = express();

// Obtenemos la ruta real de este archivo (main.js) y su carpeta base
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rutaFrontend = path.join(__dirname, "Frontend");

// Permite peticiones entre origen/puerto del frontend y el backend
app.use(cors());

// Permite leer datos JSON enviados desde los formularios (req.body)
app.use(express.json());

// Sirve automáticamente los archivos estáticos de Frontend (como estilos.css, imágenes, etc.)
app.use(express.static(rutaFrontend));

// Ruta principal: envía directamente el archivo Frontend/index.html al navegador
app.get("/", (req, res) => {
    res.sendFile(path.join(rutaFrontend, "index.html"));
});

// Rutas de la API
app.use("/auth", usuariosRoutes);
app.use("/estudiantes", estudiantesRoutes);
app.use("/profesores", profesoresRoutes);

app.listen(9001, () => {
    console.log("Escuchando en la ruta http://localhost:9001");
});