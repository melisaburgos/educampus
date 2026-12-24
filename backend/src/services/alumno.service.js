import { pool } from "../config/db.js";

const campos = "id, nombre, apellidos, estudios, estado";

export async function obtenerAlumnos(usuarioId) {
    const resultado = await pool.query(
        `SELECT ${campos} FROM alumnos WHERE usuario_id = $1 ORDER BY id`,
        [usuarioId]
    );
    return resultado.rows;
}

export async function obtenerAlumno(usuarioId, id) {
    const resultado = await pool.query(
        `SELECT ${campos} FROM alumnos WHERE id = $1 AND usuario_id = $2`,
        [id, usuarioId]
    );
    return resultado.rows[0];
}

export async function crearAlumno(usuarioId, datos) {
    const resultado = await pool.query(
        `INSERT INTO alumnos (nombre, apellidos, estudios, estado, usuario_id)
         VALUES ($1, $2, $3, $4, $5) RETURNING ${campos}`,
        [datos.nombre, datos.apellidos, datos.estudios, datos.estado, usuarioId]
    );
    return resultado.rows[0];
}

export async function actualizarAlumno(usuarioId, id, datos) {
    const resultado = await pool.query(
        `UPDATE alumnos SET nombre = $1, apellidos = $2, estudios = $3, estado = $4
         WHERE id = $5 AND usuario_id = $6
         RETURNING ${campos}`,
        [datos.nombre, datos.apellidos, datos.estudios, datos.estado, id, usuarioId]
    );
    return resultado.rows[0];
}

export async function eliminarAlumno(usuarioId, id) {
    const resultado = await pool.query(
        "DELETE FROM alumnos WHERE id = $1 AND usuario_id = $2",
        [id, usuarioId]
    );
    return resultado.rowCount > 0;
}
