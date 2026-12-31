import { pool } from "../config/db.js";

const campos = `
    id,
    nombre,
    apellidos,
    email,
    estudios,
    estado,
    (cuenta_id IS NOT NULL) AS cuenta_vinculada
`;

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
        `INSERT INTO alumnos (nombre, apellidos, estudios, estado, email, usuario_id)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING ${campos}`,
        [datos.nombre, datos.apellidos, datos.estudios, datos.estado, datos.email ?? null, usuarioId]
    );
    return resultado.rows[0];
}

export async function actualizarAlumno(usuarioId, id, datos) {
    const resultado = await pool.query(
        `UPDATE alumnos SET nombre = $1, apellidos = $2, estudios = $3, estado = $4,
             email = COALESCE($5, email)
         WHERE id = $6 AND usuario_id = $7
         RETURNING ${campos}`,
        [datos.nombre, datos.apellidos, datos.estudios, datos.estado, datos.email ?? null, id, usuarioId]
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

 // Lecturas académicas según la cuenta autenticada y el espacio propietario.
export async function consultarAlumnosPorRol(usuario, id = null) {
    const filtros = {
        admin: "a.usuario_id = $1",
        alumno: "a.cuenta_id = $1",
        profesor: `EXISTS (
            SELECT 1 FROM matriculas m
            JOIN asignaturas s ON s.id = m.asignatura_id AND s.usuario_id = m.usuario_id
            JOIN profesores p ON p.id = s.profesor_id AND p.usuario_id = s.usuario_id
            WHERE m.alumno_id = a.id AND m.usuario_id = a.usuario_id
            AND p.cuenta_id = $1
        )`
    };
    if (!Object.hasOwn(filtros, usuario.rol)) return [];
    const parametros = [usuario.id];
    const filtroId = id === null ? "" : " AND a.id = $2";
    if (id !== null) parametros.push(id);
 const resultado = await pool.query(
    `SELECT a.id, a.nombre, a.apellidos, a.estudios, a.estado
        ${usuario.rol !== "profesor" ? ", a.email" : ""}
        ${usuario.rol === "admin"
            ? ", (a.cuenta_id IS NOT NULL) AS cuenta_vinculada"
            : ""}
    FROM alumnos a
    WHERE ${filtros[usuario.rol]}${filtroId}
    ORDER BY a.id`,
    parametros
);

return resultado.rows;
}
