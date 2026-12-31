import { pool } from "../config/db.js";

const campos = `
    m.id, m.alumno_id, m.asignatura_id,
    TO_CHAR(m.fecha, 'YYYY-MM-DD') AS fecha, m.estado,
    a.nombre || ' ' || a.apellidos AS alumno_nombre,
    s.nombre AS asignatura_nombre, s.codigo AS asignatura_codigo
`;

const relaciones = `
    JOIN alumnos a ON m.alumno_id = a.id AND m.usuario_id = a.usuario_id
    JOIN asignaturas s ON m.asignatura_id = s.id AND m.usuario_id = s.usuario_id
`;

export async function obtenerMatriculas(usuarioId) {
    const resultado = await pool.query(`
        SELECT ${campos}
        FROM matriculas m
        ${relaciones}
        WHERE m.usuario_id = $1
        ORDER BY m.id
    `, [usuarioId]);
    return resultado.rows;
}

export async function obtenerMatricula(usuarioId, id) {
    const resultado = await pool.query(`
        SELECT ${campos}
        FROM matriculas m
        ${relaciones}
        WHERE m.id = $1 AND m.usuario_id = $2
    `, [id, usuarioId]);
    return resultado.rows[0];
}

export async function crearMatricula(usuarioId, datos) {
    const { alumno_id, asignatura_id, fecha, estado } = datos;
    const resultado = await pool.query(`
        WITH nueva AS (
            INSERT INTO matriculas
                (alumno_id, asignatura_id, fecha, estado, usuario_id)
            SELECT $1::integer, $2::integer, $3::date, $4, $5
            WHERE EXISTS (
                SELECT 1 FROM alumnos WHERE id = $1 AND usuario_id = $5
            ) AND EXISTS (
                SELECT 1 FROM asignaturas WHERE id = $2 AND usuario_id = $5
            )
            RETURNING *
        )
        SELECT ${campos}
        FROM nueva m
        ${relaciones}
    `, [alumno_id, asignatura_id, fecha, estado, usuarioId]);
    return resultado.rows[0];
}

export async function actualizarMatricula(usuarioId, id, datos) {
    const { alumno_id, asignatura_id, fecha, estado } = datos;
    const resultado = await pool.query(`
        WITH modificada AS (
            UPDATE matriculas
            SET alumno_id = $1, asignatura_id = $2, fecha = $3, estado = $4
            WHERE id = $5 AND usuario_id = $6
              AND EXISTS (
                  SELECT 1 FROM alumnos WHERE id = $1 AND usuario_id = $6
              )
              AND EXISTS (
                  SELECT 1 FROM asignaturas WHERE id = $2 AND usuario_id = $6
              )
            RETURNING *
        )
        SELECT ${campos}
        FROM modificada m
        ${relaciones}
    `, [alumno_id, asignatura_id, fecha, estado, id, usuarioId]);
    return resultado.rows[0];
}

export async function eliminarMatricula(usuarioId, id) {
    const resultado = await pool.query(
        "DELETE FROM matriculas WHERE id = $1 AND usuario_id = $2",
        [id, usuarioId]
    );
    return resultado.rowCount > 0;
}

export async function consultarMatriculasPorRol(usuario, id = null) {
    const filtros = {
    "admin": "m.usuario_id = $1",
    "alumno": "a.cuenta_id = $1",
    "profesor": "EXISTS (SELECT 1 FROM profesores p WHERE p.id = s.profesor_id AND p.usuario_id = s.usuario_id AND p.cuenta_id = $1)"
};
    if (!Object.hasOwn(filtros, usuario.rol)) return [];
    const parametros = [usuario.id];
    const filtroId = id === null ? "" : " AND m.id = $2";
    if (id !== null) parametros.push(id);
    const resultado = await pool.query(`
        SELECT ${campos} FROM matriculas m
        ${relaciones}
        WHERE ${filtros[usuario.rol]}${filtroId}
        ORDER BY m.id
    `, parametros);
    return resultado.rows;
}
