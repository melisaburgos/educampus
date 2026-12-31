import { pool } from "../config/db.js";

const campos = `
    a.id, a.nombre, a.codigo, a.estudios, a.profesor_id,
    p.nombre || ' ' || p.apellidos AS profesor_nombre
`;

const profesor = `
    LEFT JOIN profesores p
        ON a.profesor_id = p.id AND a.usuario_id = p.usuario_id
`;

export async function obtenerAsignaturas(usuarioId) {
    const resultado = await pool.query(`
        SELECT ${campos}
        FROM asignaturas a
        ${profesor}
        WHERE a.usuario_id = $1
        ORDER BY a.id
    `, [usuarioId]);
    return resultado.rows;
}

export async function obtenerAsignatura(usuarioId, id) {
    const resultado = await pool.query(`
        SELECT ${campos}
        FROM asignaturas a
        ${profesor}
        WHERE a.id = $1 AND a.usuario_id = $2
    `, [id, usuarioId]);
    return resultado.rows[0];
}

export async function crearAsignatura(usuarioId, datos) {
    const { nombre, codigo, estudios, profesor_id } = datos;
    const resultado = await pool.query(`
        WITH nueva AS (
            INSERT INTO asignaturas
                (nombre, codigo, estudios, profesor_id, usuario_id)
            SELECT $1, $2, $3, $4::integer, $5
            WHERE $4::integer IS NULL OR EXISTS (
                SELECT 1 FROM profesores WHERE id = $4 AND usuario_id = $5
            )
            RETURNING *
        )
        SELECT ${campos}
        FROM nueva a
        ${profesor}
    `, [nombre, codigo, estudios, profesor_id, usuarioId]);
    return resultado.rows[0];
}

export async function actualizarAsignatura(usuarioId, id, datos) {
    const { nombre, codigo, estudios, profesor_id } = datos;
    const resultado = await pool.query(`
        WITH modificada AS (
            UPDATE asignaturas
            SET nombre = $1, codigo = $2, estudios = $3, profesor_id = $4
            WHERE id = $5 AND usuario_id = $6
              AND ($4::integer IS NULL OR EXISTS (
                  SELECT 1 FROM profesores WHERE id = $4 AND usuario_id = $6
              ))
            RETURNING *
        )
        SELECT ${campos}
        FROM modificada a
        ${profesor}
    `, [nombre, codigo, estudios, profesor_id, id, usuarioId]);
    return resultado.rows[0];
}

export async function eliminarAsignatura(usuarioId, id) {
    const resultado = await pool.query(
        "DELETE FROM asignaturas WHERE id = $1 AND usuario_id = $2",
        [id, usuarioId]
    );
    return resultado.rowCount > 0;
}

export async function consultarAsignaturasPorRol(usuario, id = null) {
    const filtros = {
    "admin": "a.usuario_id = $1",
    "profesor": "p.cuenta_id = $1",
    "alumno": "EXISTS (SELECT 1 FROM matriculas m JOIN alumnos al ON al.id = m.alumno_id AND al.usuario_id = m.usuario_id WHERE m.asignatura_id = a.id AND m.usuario_id = a.usuario_id AND al.cuenta_id = $1)"
};
    if (!Object.hasOwn(filtros, usuario.rol)) return [];
    const parametros = [usuario.id];
    const filtroId = id === null ? "" : " AND a.id = $2";
    if (id !== null) parametros.push(id);
    const resultado = await pool.query(`
        SELECT ${campos} FROM asignaturas a
        ${profesor}
        WHERE ${filtros[usuario.rol]}${filtroId}
        ORDER BY a.id
    `, parametros);
    return resultado.rows;
}
