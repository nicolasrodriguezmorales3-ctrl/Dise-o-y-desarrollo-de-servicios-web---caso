// Este archivo, su único trabajo es hacer consultas a MySQL.
// Importamos el pool de conexiones desde Database/conexion.js
import pool from "../../Database/conexion.js";

class UsuariosModel {
    // Busca un usuario en la tabla "usuarios" según su correo
    async buscarPorCorreo(correo) {
        const sql = "SELECT id, nombre, correo, password FROM usuarios WHERE correo = ? LIMIT 1";
        const [filas] = await pool.execute(sql, [correo]);
        return filas[0] || null;
    }

    // Inserta un usuario nuevo en la tabla "usuarios"
    async crearUsuario({ nombre, correo, passwordEncriptada }) {
        const sql = "INSERT INTO usuarios (nombre, correo, password) VALUES (?, ?, ?)";
        const [resultado] = await pool.execute(sql, [nombre, correo, passwordEncriptada]);
        return {
            id: resultado.insertId,
            nombre,
            correo
        };
    }
}

// Esta línea es la que permite hacer: import usuariosModel from "../Models/UsuariosModels.js"
export default new UsuariosModel();