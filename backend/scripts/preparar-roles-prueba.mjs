import "dotenv/config";
import argon2 from "argon2";
import { randomBytes } from "node:crypto";
import pg from "pg";

const url = new URL(process.env.DATABASE_URL);
if (url.hostname !== "ep-rough-darkness-bg7eunpn-pooler.c-9.eu-central-1.aws.neon.tech") {
    throw new Error("Operación cancelada: no es la rama Neon de pruebas autorizada");
}
const pool = new pg.Pool({ connectionString: url.toString() });
const client = await pool.connect();
const cuentas = [];
try {
    await client.query("BEGIN");
    for (const rol of ["admin", "profesor", "alumno"]) {
        const email = rol + ".roles@example.test";
        const password = randomBytes(18).toString("base64url");
        const hash = await argon2.hash(password);
        const { rows } = await client.query(
            "INSERT INTO usuarios (nombre,email,password_hash,rol) VALUES ($1,$2,$3,$4) RETURNING id",
            ["Prueba " + rol, email, hash, rol]
        );
        cuentas.push({ id: rows[0].id, rol, email, password });
    }
    const [admin, profesor, alumno] = cuentas;
    const p = await client.query(
        "INSERT INTO profesores (nombre,apellidos,email,especialidad,estado,usuario_id,cuenta_id) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id",
        ["Profesor","Prueba",profesor.email,"Programación","alta",admin.id,profesor.id]
    );
    const a = await client.query(
        "INSERT INTO alumnos (nombre,apellidos,estudios,estado,usuario_id,cuenta_id) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id",
        ["Alumno","Prueba","DAM","alta",admin.id,alumno.id]
    );
    const s = await client.query(
        "INSERT INTO asignaturas (nombre,codigo,estudios,profesor_id,usuario_id) VALUES ($1,$2,$3,$4,$5) RETURNING id",
        ["Programación de prueba","RBAC-TEST","DAM",p.rows[0].id,admin.id]
    );
    await client.query(
        "INSERT INTO matriculas (alumno_id,asignatura_id,fecha,estado,usuario_id) VALUES ($1,$2,CURRENT_DATE,$3,$4)",
        [a.rows[0].id,s.rows[0].id,"activa",admin.id]
    );
    await client.query("COMMIT");
    console.table(cuentas);
    console.log("Guarda las contraseñas de forma privada. No compartas capturas.");
} catch (error) {
    await client.query("ROLLBACK");
    console.error("No se crearon cuentas:", error.code || error.message);
    process.exitCode = 1;
} finally {
    client.release();
    await pool.end();
}
