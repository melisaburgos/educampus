import { pool } from "../config/db.js";

const campos = "id, nombre, apellidos, email, especialidad, estado";

export async function obtenerProfesores(usuarioId) {
    const resultado = await pool.query(
        `SELECT ${campos} FROM profesores WHERE usuario_id = $1 ORDER BY id`,
        [usuarioId]
    );
    return resultado.rows;
}

export async function obtenerProfesor(usuarioId, id) {
    const resultado = await pool.query(
        `SELECT ${campos} FROM profesores WHERE id = $1 AND usuario_id = $2`,
        [id, usuarioId]
    );
    return resultado.rows[0];
}

export async function crearProfesor(usuarioId, datos) {
    const resultado = await pool.query(
        `INSERT INTO profesores (nombre, apellidos, email, especialidad, estado, usuario_id)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING ${campos}`,
        [datos.nombre, datos.apellidos, datos.email, datos.especialidad, datos.estado, usuarioId]
    );
    return resultado.rows[0];
}

export async function actualizarProfesor(usuarioId, id, datos) {
    const resultado = await pool.query(
        `UPDATE profesores SET nombre = $1, apellidos = $2, email = $3, especialidad = $4, estado = $5
         WHERE id = $6 AND usuario_id = $7
         RETURNING ${campos}`,
        [datos.nombre, datos.apellidos, datos.email, datos.especialidad, datos.estado, id, usuarioId]
    );
    return resultado.rows[0];
}

export async function eliminarProfesor(usuarioId, id) {
    const resultado = await pool.query(
        "DELETE FROM profesores WHERE id = $1 AND usuario_id = $2",
        [id, usuarioId]
    );
    return resultado.rowCount > 0;
}
