import { pool } from "../config/db.js";

export async function obtenerProfesores() {
    const resultado = await pool.query(
        "SELECT * FROM profesores ORDER BY id"
    );
    return resultado.rows;    
}

export async function obtenerProfesor(id) {
    const resultado = await pool.query(
       "SELECT * FROM profesores WHERE id = $1",
        [id]
    );
    return resultado.rows[0];
}

export async function crearProfesor(datos) {
    const resultado = await pool.query(
        `iNSERT INTO profesores
        (nombre, apellidos, email, especialidad, estado)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *`,
        [
          datos.nombre,
          datos.apellidos,
          datos.email,
          datos.especialidad,
          datos.estado  
        ]
    );
    return resultado.rows[0];
}

export async function actualizarProfesor(id,datos) {
    const resultado = await pool.query(
        `UPDATE profesores
        SET nombre = $1, apellidos = $2, email = $3, especialidad = $4, estado = $5
        WHERE id = $6
        RETURNING *`,
        [
            datos.nombre,
            datos.apellidos,
            datos.email,
            datos.especialidad,
            datos.estado,
            id
        ]
    );
    return resultado.rows[0];
}

export async function eliminarProfesor(id) {
    const resultado = await pool.query(
        "DELETE FROM profesores WHERE id = $1",
        [id]
    );
    return resultado.rowCount > 0;
    
}