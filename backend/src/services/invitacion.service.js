import { randomBytes, createHash } from "node:crypto";
import { pool } from "../config/db.js";
import argon2 from "argon2";
export class ErrorInvitacion extends Error {
    constructor(mensaje) {
        super(mensaje);
        this.name = "ErrorInvitacion";
    }
}

export async function crearInvitacion(usuarioId, datos) {
    const { tipo, fichaId, email } = datos;

    if (!["alumno", "profesor"].includes(tipo)) {
        throw new ErrorInvitacion("Tipo de invitación inválido");
    }

    if (!Number.isInteger(fichaId) || fichaId <= 0) {
        throw new ErrorInvitacion("ID de ficha inválido");
    }

    const tabla = tipo === "alumno" ? "alumnos" : "profesores";
    const columna = tipo === "alumno" ? "alumno_id" : "profesor_id";

    const token = randomBytes(32).toString("hex");

    const tokenHash = createHash("sha256")
        .update(token)
        .digest("hex");

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const resultado = await client.query(`
            SELECT f.*
            FROM ${tabla} f
            WHERE f.id = $1
              AND f.usuario_id = $2
              AND f.cuenta_id IS NULL
              AND f.estado = 'alta'
              AND EXISTS (
                  SELECT 1 FROM usuarios
                  WHERE id = $2 AND rol = 'admin'
              )
            FOR UPDATE OF f
        `, [fichaId, usuarioId]);

        const ficha = resultado.rows[0];

        if (!ficha) {
            throw new ErrorInvitacion("Ficha no disponible para invitación");
        }

        // El correo de la ficha es la fuente de verdad. Solo las fichas antiguas
        // de alumnos sin correo admiten introducirlo durante la invitación.
        const correoFicha = ficha.email?.trim().toLowerCase();
        const correo = correoFicha || (tipo === "alumno" && typeof email === "string"
            ? email.trim().toLowerCase() : "");

        if (tipo === "alumno" && correoFicha && email !== undefined &&
            (typeof email !== "string" || email.trim().toLowerCase() !== correoFicha)) {
            throw new ErrorInvitacion("El correo debe coincidir con la ficha del alumno");
        }

        if (!correo || correo.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
            throw new ErrorInvitacion("Correo electrónico inválido");
        }

        const existente = await client.query(`
            SELECT id FROM usuarios WHERE LOWER(email) = $1
        `, [correo]);

        if (existente.rowCount > 0) {
            throw new ErrorInvitacion("El correo ya tiene una cuenta");
        }

        if (tipo === "alumno" && !correoFicha) {
            await client.query(`
                UPDATE alumnos SET email = $1
                WHERE id = $2 AND usuario_id = $3
            `, [correo, fichaId, usuarioId]);
        }

        await client.query(`
            UPDATE invitaciones_activacion
            SET revocada_en = NOW()
            WHERE ${columna} = $1
              AND usuario_id = $2
              AND utilizada_en IS NULL
              AND revocada_en IS NULL
        `, [fichaId, usuarioId]);

        const invitacion = await client.query(`
            INSERT INTO invitaciones_activacion
                (token_hash, email, usuario_id, ${columna}, expira_en)
            VALUES ($1, $2, $3, $4, NOW() + INTERVAL '24 hours')
            RETURNING id, email, expira_en
        `, [tokenHash, correo, usuarioId, fichaId]);

        await client.query("COMMIT");

        return {
    ...invitacion.rows[0],
    nombre: `${ficha.nombre} ${ficha.apellidos}`,
    token
};

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;

    } finally {
        client.release();
    }
}
export async function activarCuenta(token, password) {

    if (typeof token !== "string" || !/^[a-f0-9]{64}$/.test(token)) {
      throw new ErrorInvitacion("Invitación inválida");
    }

    if (
        typeof password !== "string" ||
        password.length < 15 ||
        password.length > 128
    ) {
        throw new ErrorInvitacion("La contraseña debe tener entre 15 y 128 caracteres");
    }

    const tokenHash = createHash("sha256")
        .update(token)
        .digest("hex");

    const resultado = await pool.query(`
        SELECT *
        FROM invitaciones_activacion
        WHERE token_hash = $1
          AND utilizada_en IS NULL
          AND revocada_en IS NULL
          AND expira_en > NOW()
    `, [tokenHash]);

    const invitacion = resultado.rows[0];

    if (!invitacion) {
        throw new ErrorInvitacion("Invitación inválida o caducada");
    }

    const rol = invitacion.alumno_id !== null
        ? "alumno"
        : "profesor";

    const tabla = rol === "alumno"
        ? "alumnos"
        : "profesores";

    const fichaId = rol === "alumno"
        ? invitacion.alumno_id
        : invitacion.profesor_id;

    const passwordHash = await argon2.hash(password);

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const resultadoFicha = await client.query(`
            SELECT f.*
            FROM ${tabla} f
            WHERE f.id = $1
              AND f.usuario_id = $2
              AND f.cuenta_id IS NULL
              AND f.estado = 'alta'
              AND EXISTS (
                  SELECT 1 FROM usuarios
                  WHERE id = $2 AND rol = 'admin'
              )
            FOR UPDATE OF f
        `, [fichaId, invitacion.usuario_id]);

        const ficha = resultadoFicha.rows[0];

        if (!ficha) {
            throw new ErrorInvitacion("Ficha no disponible");
        }

        const validacion = await client.query(`
            SELECT id
            FROM invitaciones_activacion
            WHERE id = $1
              AND token_hash = $2
              AND utilizada_en IS NULL
              AND revocada_en IS NULL
              AND expira_en > clock_timestamp()
            FOR UPDATE
        `, [invitacion.id, tokenHash]);

        if (validacion.rowCount !== 1) {
            throw new ErrorInvitacion("Invitación inválida o caducada");
        }

        if (
            (rol === "profesor" || ficha.email) &&
            ficha.email?.trim().toLowerCase() !== invitacion.email
        ) {
            throw new ErrorInvitacion("El correo de la ficha ha cambiado");
        }

        const resultadoUsuario = await client.query(`
            INSERT INTO usuarios
                (nombre, email, password_hash, rol)
            VALUES ($1, $2, $3, $4)
            RETURNING id, nombre, email, rol
        `, [
            `${ficha.nombre} ${ficha.apellidos}`,
            invitacion.email,
            passwordHash,
            rol
        ]);

        const usuario = resultadoUsuario.rows[0];

        await client.query(`
            UPDATE ${tabla}
            SET cuenta_id = $1
            ${rol === "alumno" ? ", email = COALESCE(email, $4)" : ""}
            WHERE id = $2
              AND usuario_id = $3
        `, rol === "alumno"
            ? [usuario.id, fichaId, invitacion.usuario_id, invitacion.email]
            : [usuario.id, fichaId, invitacion.usuario_id]);

        await client.query(`
            UPDATE invitaciones_activacion
            SET utilizada_en = NOW()
            WHERE id = $1
        `, [invitacion.id]);

        await client.query("COMMIT");

        return usuario;

    } catch (error) {
        await client.query("ROLLBACK");
        throw error;

    } finally {
        client.release();
    }
}