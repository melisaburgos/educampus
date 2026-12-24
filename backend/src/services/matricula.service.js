import { pool } from "../config/db.js";

const campos = `
m.id,
m.alumno_id,
m.asignatura_id,
TO_CHAR(m.fecha, 'YYYY-MM-DD') AS fecha,
m.estado,
a.nombre || '' || a.apellidos AS alumno_nombre,
s.nombre AS asignatura_nombre,
s.codigo AS asignatura_codigo
`;

export async function obtenerMatriculas() {
    const resultado = await pool.query(`
        SELECT ${campos}
        FROM matriculas m
        JOIN alumnos a ON m.alumno_id = a.id
        JOIN asignaturas s ON m.asignatura_id = s.id
        ORDER BY m.id
        `);
        return resultado.rows;
}
export async function obtenermATRICULA(id) {
    const resultado = await pool.query(`
        SELECT &{campos}
        FROM matriculas m
        JOIN alumnos a ON m.alumno_id = a.id
        JOIN ASIGNATURAS s ON m.asignaturas_id = s.id
        WHERE m.id = $1
        `, [id]);

        return resultado.rows[0];
}
export async function crearMatricula(datos) {
    const {
        alumno_id,
        asignatura_id,
        fecha,
        estado
    } = datos;

    const resultado = await pool.query(`
        WITH nueva AS (
        INSERT INTO matriculas (
        alumno_id, asignatura_id, fecha, estado
        )
        VALUES ($1, $2, $3, $4)
        RETURNING *
        )
        SELECT ${campos}
        FROM nueva m
        JOIN alumnos a ON m.alumno_id = a.id
        JOIN asignaturas s ON m.asignatura_id = s.id
        `, [alumno_id, asignatura_id, fecha, estado]);

        return resultado.rows[0];
}

export async function actualizarMatricula(id, datos) {
    const {
        alumno_id,
        asignatura_id,
        fecha,
        estado
    } = datos;

    const resultado = await pool.query(`
       WITH modificado AS (
       UPDATE matriculas
       SET alumno_id = $1,
       asignatura_id = $2,
       fecha = $3,
       estado = $4
       WHERE id = $5
       RETURNING *
       ) 
SELECT ${campos}
FROM modificado m
JOIN alumnos a ON m.alumno_id = a.id
JOIN asignaturas s ON m.asignatura_id = s.id
`, [alumno_id, asignatura_id, fecha, estado, id]);

return resultado.rows[0];
}
export async function eliminarMatricula(id) {
    const resultado = await pool.query(
        "DELETE FROM matriculas WHERE id = $1",
        [id]
    );

    return resultado.rowCount > 0;
}
