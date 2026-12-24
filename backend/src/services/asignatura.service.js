import { pool } from "../config/db.js";

const campos = `
a.id,
a.nombre,
a.codigo,
a.estudios,
a.profesor_id,
p.nombre || ' ' || p.apellidos AS profesor_nombre
`;

export async function obtenerAsignaturas() {
    const resultado = await pool.query(`
        SELECT ${campos}
        FROM asignaturas a
        LEFT JOIN profesores p ON a.profesor_id = p.id
        ORDER BY a.id
        `);

        return resultado .rows;
    }
    export async function obtenerAsignatura(id) {
        const resultado = await pool.query(`
            SELECT ${campos}
            From asignaturas a
            LEFT JOIN profesores p ON a.profesor_id = p.id
            WHERE a.id = $1
            `, [id]);
            return resultado.rows[0];
        }
      export async function crearAsignatura(datos) {
    const {
        nombre,
        codigo,
        estudios,
        profesor_id
    } = datos;

    const resultado = await pool.query(`
        WITH nueva AS (
            INSERT INTO asignaturas
                (nombre, codigo, estudios, profesor_id)
            VALUES ($1, $2, $3, $4)
            RETURNING *
        )
        SELECT ${campos}
        FROM nueva a
        LEFT JOIN profesores p ON a.profesor_id = p.id
    `, [nombre, codigo, estudios, profesor_id]);

    return resultado.rows[0];
}
export async function actualizarAsignatura(id, datos) {
    const {
        nombre,
        codigo,
        estudios,
        profesor_id
    } = datos;

    const resultado = await pool.query(`
        WITH modificada AS (
            UPDATE asignaturas
            SET nombre = $1,
                codigo = $2,
                estudios = $3,
                profesor_id = $4
            WHERE id = $5
            RETURNING *
        )
        SELECT ${campos}
        FROM modificada a
        LEFT JOIN profesores p ON a.profesor_id = p.id
    `, [nombre, codigo, estudios, profesor_id, id]);

    return resultado.rows[0];
}
export async function eliminarAsignatura(id) {
    const resultado = await pool.query(
        "DELETE FROM asignaturas WHERE id = $1",
        [id]
    );

    return resultado.rowCount > 0;
}

    
