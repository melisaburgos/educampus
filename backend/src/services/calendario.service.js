import { pool } from "../config/db.js";

const campos = "id, titulo, descripcion, fecha_inicio, fecha_fin";

export async function obtenerEventos(usuarioId) {
    const resultado = await pool.query(
        `SELECT ${campos} FROM eventos_calendario WHERE usuario_id = $1 ORDER BY fecha_inicio, id`,
        [usuarioId]
    );
    return resultado.rows;
}

export async function obtenerEvento(usuarioId, id) {
    const resultado = await pool.query(
        `SELECT ${campos} FROM eventos_calendario WHERE id = $1 AND usuario_id = $2`,
        [id, usuarioId]
    );
    return resultado.rows[0];
}

export async function crearEvento(usuarioId, datos) {
    const resultado = await pool.query(
        `INSERT INTO eventos_calendario (titulo, descripcion, fecha_inicio, fecha_fin, usuario_id)
         VALUES ($1, $2, $3, $4, $5) RETURNING ${campos}`,
        [datos.titulo, datos.descripcion, datos.fecha_inicio, datos.fecha_fin, usuarioId]
    );
    return resultado.rows[0];
}

export async function actualizarEvento(usuarioId, id, datos) {
    const resultado = await pool.query(
        `UPDATE eventos_calendario SET titulo = $1, descripcion = $2, fecha_inicio = $3, fecha_fin = $4
         WHERE id = $5 AND usuario_id = $6
         RETURNING ${campos}`,
        [datos.titulo, datos.descripcion, datos.fecha_inicio, datos.fecha_fin, id, usuarioId]
    );
    return resultado.rows[0];
}

export async function eliminarEvento(usuarioId, id) {
    const resultado = await pool.query(
        "DELETE FROM eventos_calendario WHERE id = $1 AND usuario_id = $2",
        [id, usuarioId]
    );
    return resultado.rowCount > 0;
}
