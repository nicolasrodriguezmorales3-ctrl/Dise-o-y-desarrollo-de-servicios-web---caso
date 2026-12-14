import express from "express";
import estudiantesController from "../Controllers/estudiantesController.js";

const routes = express.Router();

routes.get("/", estudiantesController.consultar);
routes.post("/", estudiantesController.ingresar);

routes.route("/:id")
    .get(estudiantesController.consultarDetalle)
    .post(estudiantesController.ingresar)
    .put(estudiantesController.actualizar)
    .delete(estudiantesController.borrar);

export default routes; 