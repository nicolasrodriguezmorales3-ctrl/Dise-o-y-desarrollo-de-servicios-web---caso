import bcrypt from "bcryptjs";
import usuariosModel from "../Models/UsuariosModels.js";

class UsuariosController {
    // REGISTRO: se ejecuta cuando envían el formulario de registro
    async registrar(req, res) {
        try {
            // Sacamos los datos que envió el frontend en req.body
            const { nombre, correo, password } = req.body;

            // Validamos que ningún campo esté vacío
            if (!nombre || !correo || !password) {
                return res.status(400).json({
                    tipo: "error",
                    mensaje: "Por favor completa nombre, correo y contraseña."
                });
            }

            // Quitamos espacios extras y pasamos el correo a minúsculas
            const correoLimpio = correo.trim().toLowerCase();

            // Revisamos si el correo ya existe en MySQL
            const usuarioExistente = await usuariosModel.buscarPorCorreo(correoLimpio);
            if (usuarioExistente) {
                return res.status(400).json({
                    tipo: "error",
                    mensaje: "Ese correo ya está registrado."
                });
            }

            // Encriptamos la contraseña (el 10 es el nivel de seguridad del hash)
            const passwordEncriptada = await bcrypt.hash(password, 10);

            // Guardamos en la base de datos mediante el modelo
            const nuevoUsuario = await usuariosModel.crearUsuario({
                nombre: nombre.trim(),
                correo: correoLimpio,
                passwordEncriptada
            });

            return res.status(201).json({
                tipo: "bienvenido",
                mensaje: `¡Registro exitoso! Bienvenido/a, ${nuevoUsuario.nombre}.`,
                usuario: nuevoUsuario
            });
        } catch (error) {
            console.error("Error en registrar:", error);
            return res.status(500).json({
                tipo: "error",
                mensaje: "Error interno del servidor al registrar."
            });
        }
    }

    // INGRESO (LOGIN): valida correo y contraseña según las 3 reglas pedidas
    async login(req, res) {
        try {
            const { correo, password } = req.body;

            if (!correo || !password) {
                return res.status(400).json({
                    tipo: "error",
                    mensaje: "Ingresa tu correo y tu contraseña."
                });
            }

            const correoLimpio = correo.trim().toLowerCase();

            // 1. Buscamos si el correo existe en la base de datos
            const usuario = await usuariosModel.buscarPorCorreo(correoLimpio);

            // Si NO existe -> ERROR
            if (!usuario) {
                return res.status(404).json({
                    tipo: "error",
                    mensaje: "Error: la dirección de correo no está registrada."
                });
            }

            // 2. Si el correo SÍ existe, comparamos la contraseña escrita con la guardada en MySQL
            const passwordCorrecta = await bcrypt.compare(password, usuario.password);

            // Si la contraseña NO coincide -> ADVERTENCIA
            if (!passwordCorrecta) {
                return res.status(401).json({
                    tipo: "advertencia",
                    mensaje: "Advertencia: la contraseña no es correcta."
                });
            }

            // 3. Si correo y contraseña están BIEN -> BIENVENIDO
            return res.status(200).json({
                tipo: "bienvenido",
                mensaje: `¡Bienvenido/a, ${usuario.nombre}!`,
                usuario: {
                    id: usuario.id,
                    nombre: usuario.nombre,
                    correo: usuario.correo
                }
            });
        } catch (error) {
            console.error("Error en login:", error);
            return res.status(500).json({
                tipo: "error",
                mensaje: "Error interno del servidor al iniciar sesión."
            });
        }
    }
}

export default new UsuariosController();