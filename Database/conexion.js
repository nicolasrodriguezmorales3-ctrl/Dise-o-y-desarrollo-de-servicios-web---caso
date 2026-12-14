import { createPool } from "mysql2/promise";

const pool = createPool({
    host: "localhost",
    user: "root",
    password: "123456789",
    database: "prueba_db"
});

async function probarConexion() {
    try {
        const connection = await pool.getConnection();
        console.log("¡Base de datos conectada con éxito!");
        connection.release();
    } catch (error) {
        console.error("Hubo un error al conectar:", error.message);
    }
}

probarConexion();

export default pool; 