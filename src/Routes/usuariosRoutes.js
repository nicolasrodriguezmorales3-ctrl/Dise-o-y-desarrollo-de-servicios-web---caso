import express from "express";
import usuariosController from "../Controllers/UsuariosController.js";

const router = express.Router();

// POST http://localhost:9001/auth/registro
router.post("/registro", usuariosController.registrar);

// POST http://localhost:9001/auth/login
router.post("/login", usuariosController.login);

export default router;