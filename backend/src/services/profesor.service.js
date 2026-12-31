import { pool } from "../config/db.js";

const campos = `
    id,
    nombre,
    apellidos,
    email,
    especialidad,
    estado,
    (cuenta_id IS NOT NULL) AS cuenta_vinculada
`;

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

export async function consultarProfesoresPorRol(usuario, id = null) {
    const filtros = {
        admin: "p.usuario_id = $1",
        profesor: "p.cuenta_id = $1",
        alumno: `EXISTS (
            SELECT 1 FROM asignaturas s
            JOIN matriculas m ON m.asignatura_id = s.id AND m.usuario_id = s.usuario_id
            JOIN alumnos a ON a.id = m.alumno_id AND a.usuario_id = m.usuario_id
            WHERE s.profesor_id = p.id AND s.usuario_id = p.usuario_id
            AND a.cuenta_id = $1
        )`
    };
    if (!Object.hasOwn(filtros, usuario.rol)) return [];
    const parametros = [usuario.id];
    const filtroId = id === null ? "" : " AND p.id = $2";
    if (id !== null) parametros.push(id);
    const resultado = await pool.query(
        `SELECT p.id, p.nombre, p.apellidos, p.email, p.especialidad, p.estado
        ${usuario.rol === "admin"
    ? ", (p.cuenta_id IS NOT NULL) AS cuenta_vinculada"
    : ""}
          FROM profesores p WHERE ${filtros[usuario.rol]}${filtroId} ORDER BY p.id`,
        parametros
    );
    return resultado.rows;
}
