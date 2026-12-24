import { pool } from "../config/db.js";

export async function obtenerEventos() {
    const resultado = await pool.query(
        "SELECT * FROM eventos_calendario ORDER BY fecha_inicio"
    );

    return resultado.rows;
}

export async function obtenerEvento(id) {
    const resultado = await pool.query(
        "SELECT * FROM eventos_calendario WHERE id = $1",
        [id]
    );

    return resultado.rows[0];
}

export async function crearEvento(datos) {
    const {
        titulo,
        descripcion,
        fecha_inicio,
        fecha_fin
    } = datos;

    const resultado = await pool.query(
        `INSERT INTO eventos_calendario
        (titulo, descripcion, fecha_inicio, fecha_fin)
        VALUES ($1, $2, $3, $4)
        RETURNING *`,
        [titulo, descripcion, fecha_inicio, fecha_fin]
    );

    return resultado.rows[0];
}

export async function actualizarEvento(id, datos) {
    const {
        titulo,
        descripcion,
        fecha_inicio,
        fecha_fin
    } = datos;

    const resultado = await pool.query(
        `UPDATE eventos_calendario
        SET titulo = $1,
            descripcion = $2,
            fecha_inicio = $3,
            fecha_fin = $4
        WHERE id = $5
        RETURNING *`,
        [titulo, descripcion, fecha_inicio, fecha_fin, id]
    );

    return resultado.rows[0];
}

export async function eliminarEvento(id) {
    const resultado = await pool.query(
        "DELETE FROM eventos_calendario WHERE id = $1",
        [id]
    );

    return resultado.rowCount > 0;
}