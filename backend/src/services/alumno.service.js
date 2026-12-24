import { pool } from "../config/db.js";

export async function obtenerAlumnos() {
    const resultado = await pool.query(
        "SELECT * FROM alumnos ORDER BY id"
    );
    return resultado.rows;
}

export async function obtenerAlumno(id) {
    const resultado = await pool.query(
        "SELECT * FROM alumnos WHERE id = $1",
        [id]
    );
    return resultado.rows[0];
}

export async function crearAlumno(datos) {
    const resultado = await pool.query(
        `INSERT INTO alumnos (nombre, apellidos, estudios, estado)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [datos.nombre, datos.apellidos, datos.estudios, datos.estado]
    );
    return resultado.rows[0];
}

export async function actualizarAlumno(id, datos) {
    const resultado = await pool.query(
        `UPDATE alumnos
         SET nombre = $1, apellidos = $2, estudios = $3, estado = $4
         WHERE id = $5
         RETURNING *`,
        [datos.nombre, datos.apellidos, datos.estudios, datos.estado, id]
    );
    return resultado.rows[0];
}

export async function eliminarAlumno(id) {
    const resultado = await pool.query(
        "DELETE FROM alumnos WHERE id = $1",
        [id]
    );
    return resultado.rowCount > 0;
}
