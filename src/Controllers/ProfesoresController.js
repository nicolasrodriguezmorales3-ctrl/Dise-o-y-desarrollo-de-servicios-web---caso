import db from "../../Database/conexion.js";
class ProfesoresController {
    constructor() {

    }

    consultar(req, res) {
        res.json({ msg: "consulta profesores desde clase" });
    }

    consultarDetalle(req, res) {
        res.json({ msg: "consulta un profesor desde clase" });
    }
    ingresar(req, res) {
        res.json({ msg: "ingreso un profesor desde clase" });
    }
    actualizar(req, res) {
        res.json({ msg: "actualizar un profesor desde clase" });
    }
    borrar(req, res) {
        res.json({ msg: "borrar un profesor desde clase" });
    }
}

export default new ProfesoresController();