import express from "express";
import profesoresController from "../Controllers/ProfesoresController.js";

const routes = express.Router();

routes.get("/", profesoresController.consultar);
routes.post("/", profesoresController.ingresar);

routes.route("/:id")
    .get(profesoresController.consultarDetalle)
    .post(profesoresController.ingresar)
    .put(profesoresController.actualizar)
    .delete(profesoresController.borrar);

export default routes; 