import db from "../../Database/conexion.js";
class EstudiantesController {
    constructor() {

    }

    consultar(req, res) {
        res.json({ msg: "consulta estudiantes desde clase" });
    }

    consultarDetalle(req, res) {
        res.json({ msg: "consulta un estudiante desde clase" });
    }
    ingresar(req, res) {
        try {
            db.query("")
        } catch (err) {
            res.status (500).send(err);
        }
    }
    actualizar(req, res) {
        res.json({ msg: "actualizar un estudiante desde clase" });
    }
    borrar(req, res) {
        res.json({ msg: "borrar un estudiante desde clase" });
    }
}

export default new EstudiantesController();