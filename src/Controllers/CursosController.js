import db from "../../Database/conexion.js";
class CursosController {
    constructor() {

    }

    consultar(req, res) {
        res.json({ msg: "consulta cursos desde clase" });
    }

    consultarDetalle(req, res) {
        res.json({ msg: "consulta un curso desde clase" });
    }
    ingresar(req, res) {
        res.json({ msg: "ingreso un curso desde clase" });
    }
    actualizar(req, res) {
        res.json({ msg: "actualizar un curso desde clase" });
    }
    borrar(req, res) {
        res.json({ msg: "borrar un curso desde clase" });
    }
}

export default new CursosController();