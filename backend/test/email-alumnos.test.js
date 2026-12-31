import test from "node:test";
import assert from "node:assert/strict";

process.env.DATABASE_URL ||= "postgresql://test:test@localhost:5432/test";
const { pool } = await import("../src/config/db.js");
const controller = await import("../src/controllers/alumno.controller.js");
const alumnos = await import("../src/services/alumno.service.js");
const invitaciones = await import("../src/services/invitacion.service.js");

const datos = { nombre: "Eva", apellidos: "Demo", estudios: "DAM", estado: "alta" };
function respuesta() {
    return {
        codigo: 200,
        status(codigo) { this.codigo = codigo; return this; },
        json(contenido) { this.contenido = contenido; return this; }
    };
}

test("Guarda el email normalizado y rechaza formatos inválidos", async t => {
    const consultas = [];
    t.mock.method(pool, "query", async (sql, params) => {
        consultas.push({ sql, params });
        return { rows: [{ id: 8 }], rowCount: 1 };
    });
    const req = { usuario: { id: 47, rol: "admin" }, body: { ...datos, email: "  EVA@EXAMPLE.TEST " } };
    const res = respuesta();
    await controller.crear(req, res, e => { throw e; });
    assert.equal(res.codigo, 201);
    assert.match(consultas[0].sql, /INSERT INTO alumnos[\s\S]*email/);
    assert.equal(consultas[0].params[4], "eva@example.test");
    assert.equal(consultas[0].params.at(-1), 47);
    for (const email of ["", "incorrecto", null, 123]) {
        const invalida = respuesta();
        await controller.crear({ ...req, body: { ...datos, email } }, invalida, e => { throw e; });
        assert.equal(invalida.codigo, 400);
    }
    assert.equal(consultas.length, 1);
});

test("Editar conserva el propietario y omitir email conserva el valor anterior", async t => {
    const consultas = [];
    t.mock.method(pool, "query", async (sql, params) => {
        consultas.push({ sql, params });
        return { rows: [{ id: 8 }], rowCount: 1 };
    });
    await alumnos.actualizarAlumno(47, 8, { ...datos, email: "otro@example.test" });
    await alumnos.actualizarAlumno(47, 8, datos);
    assert.match(consultas[0].sql, /email = COALESCE\(\$5, email\)/);
    assert.match(consultas[0].sql, /WHERE id = \$6 AND usuario_id = \$7/);
    assert.deepEqual(consultas[0].params.slice(-3), ["otro@example.test", 8, 47]);
    assert.deepEqual(consultas[1].params.slice(-3), [null, 8, 47]);
});

test("El correo se consulta para admin y alumno propio, no profesor", async t => {
    const consultas = [];
    t.mock.method(pool, "query", async (sql, params) => {
        consultas.push({ sql, params });
        return { rows: [], rowCount: 0 };
    });
    for (const rol of ["admin", "alumno", "profesor"]) {
        await alumnos.consultarAlumnosPorRol({ rol, id: 47 });
    }
    assert.match(consultas[0].sql, /a\.email/);
    assert.match(consultas[0].sql, /a\.usuario_id = \$1/);
    assert.match(consultas[1].sql, /a\.email/);
    assert.match(consultas[1].sql, /a\.cuenta_id = \$1/);
    assert.doesNotMatch(consultas[2].sql, /a\.email/);
    assert.match(consultas[2].sql, /p\.cuenta_id = \$1/);
});

function mockInvitacion(t, email) {
    const consultas = [];
    t.mock.method(pool, "connect", async () => ({
        async query(sql, params) {
            consultas.push({ sql, params });
            if (sql.includes("SELECT f.*")) return { rows: [{ id: 8, nombre: "Eva", apellidos: "Demo", email }], rowCount: 1 };
            if (sql.includes("SELECT id FROM usuarios")) return { rows: [], rowCount: 0 };
            if (sql.includes("INSERT INTO invitaciones_activacion")) return { rows: [{ id: 1, email: params[1] }], rowCount: 1 };
            return { rows: [], rowCount: 1 };
        },
        release() {}
    }));
    return consultas;
}

test("La invitación utiliza el correo guardado y no admite otro correo", async t => {
    const consultas = mockInvitacion(t, "eva@example.test");
    const inv = await invitaciones.crearInvitacion(47, { tipo: "alumno", fichaId: 8 });
    assert.equal(inv.email, "eva@example.test");
    await assert.rejects(invitaciones.crearInvitacion(47, { tipo: "alumno", fichaId: 8, email: "otro@example.test" }), /coincidir/);
    assert.equal(consultas.filter(q => q.sql.includes("INSERT INTO invitaciones_activacion")).length, 1);
});

test("Las fichas antiguas sin email guardan el correo al invitar", async t => {
    const consultas = mockInvitacion(t, null);
    const inv = await invitaciones.crearInvitacion(47, { tipo: "alumno", fichaId: 8, email: " EVA@EXAMPLE.TEST " });
    assert.equal(inv.email, "eva@example.test");
    const actualizacion = consultas.find(q => q.sql.includes("UPDATE alumnos SET email"));
    assert.deepEqual(actualizacion.params, ["eva@example.test", 8, 47]);
});

test("Una invitación no se activa si el email de la ficha ya no coincide", async t => {
    t.mock.method(pool, "query", async () => ({
        rows: [{ id: 1, alumno_id: 8, usuario_id: 47, email: "antes@example.test" }], rowCount: 1
    }));
    const consultas = [];
    t.mock.method(pool, "connect", async () => ({
        async query(sql) {
            consultas.push(sql);
            if (sql.includes("SELECT f.*")) return { rows: [{ email: "ahora@example.test" }], rowCount: 1 };
            return { rows: [{ id: 1 }], rowCount: 1 };
        },
        release() {}
    }));
    await assert.rejects(invitaciones.activarCuenta("a".repeat(64), "contraseña-prueba-2026"), /correo de la ficha ha cambiado/);
    assert.ok(!consultas.some(sql => sql.includes("INSERT INTO usuarios")));
    assert.ok(consultas.includes("ROLLBACK"));
});
