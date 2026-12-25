import argon2 from "argon2";
import { pool } from "../config/db.js";

export async function registrarUsuario(datos) {
    const { nombre, email, password, rol = 'alumno' } = datos;
    if (!['admin', 'profesor', 'alumno'].includes(rol)) throw new Error('Rol inválido');

    const passwordHash = await argon2.hash(password);

    const resultado = await pool.query(`
        INSERT INTO usuarios (nombre, email, password_hash, rol)
        VALUES ($1, $2, $3, $4)
        RETURNING id, nombre, email, rol
    `, [nombre.trim(), email.trim().toLowerCase(), passwordHash, rol]);

    return resultado.rows[0];
}

export async function autenticarUsuario(email, password) {
    const resultado = await pool.query(`
        SELECT id, nombre, email, rol, password_hash
        FROM usuarios
        WHERE email = $1
    `, [email.trim().toLowerCase()]);

    const usuario = resultado.rows[0];

    if (!usuario) {
        await argon2.hash(password);
        return null;
    }

    const correcta = await argon2.verify(
        usuario.password_hash,
        password
    );

    if (!correcta) {
        return null;
    }

    return {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol
    };
}

export async function obtenerUsuario(id) {
    const resultado = await pool.query(`
        SELECT id, nombre, email, rol
        FROM usuarios
        WHERE id = $1
    `, [id]);

    return resultado.rows[0];
}
