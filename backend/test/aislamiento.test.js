import test from "node:test";
import assert from "node:assert/strict";

// No se abre ninguna conexión real: se sustituye pool.query en cada prueba.
process.env.DATABASE_URL ||= "postgresql://test:test@localhost:5432/test";
const { pool } = await import("../src/config/db.js");

const casos = [
    ["alumno", { nombre: "Eva", apellidos: "Demo", estudios: "DAM", estado: "alta" }],
    ["profesor", { nombre: "Eva", apellidos: "Demo", email: "eva@example.com", especialidad: "Programación", estado: "alta" }],
    ["asignatura", { nombre: "Programación", codigo: "PROG", estudios: "DAM", profesor_id: 7 }],
    ["matricula", { alumno_id: 7, asignatura_id: 8, fecha: "2026-12-24", estado: "activa" }],
    ["calendario", { titulo: "Prueba", descripcion: "", fecha_inicio: "2026-12-24T10:00:00Z", fecha_fin: "2026-12-24T11:00:00Z" }]
];

function respuesta() {
    return {
        codigo: 200,
        contenido: undefined,
        status(codigo) { this.codigo = codigo; return this; },
        json(contenido) { this.contenido = contenido; return this; },
        send() { return this; }
    };
}

for (const [modulo, datos] of casos) {
    test(`${modulo}: los cinco CRUD utilizan el usuario de la sesión`, async t => {
        const controlador = await import(`../src/controllers/${modulo}.controller.js`);
        const consultas = [];
        t.mock.method(pool, "query", async (sql, parametros) => {
            consultas.push({ sql, parametros });
            return { rows: [{ id: 19 }], rowCount: 1 };
        });

        const req = {
            usuario: { id: 47, rol: "admin" },
            params: { id: "19" },
            body: { ...datos, usuario_id: 99 }
        };
        const estados = { listar: 200, obtener: 200, crear: 201, actualizar: 200, eliminar: 204 };

        for (const [operacion, codigo] of Object.entries(estados)) {
            const res = respuesta();
            await controlador[operacion](req, res, error => { throw error; });
            assert.equal(res.codigo, codigo);
            assert.equal(consultas.length, 1, operacion);
            const { sql, parametros } = consultas.pop();
            if (operacion === "listar" || operacion === "obtener") {
    const filtro = sql.match(/\busuario_id\s*=\s*\$(\d+)/i);
    assert.ok(filtro, "Debe filtrar por el propietario");
    assert.equal(parametros[Number(filtro[1]) - 1], 47, operacion);
} else {
    assert.equal(parametros.at(-1), 47, operacion);
}
            assert.ok(!parametros.includes(99), "No aceptar usuario_id del cuerpo");
            if (operacion === "crear") {
                assert.match(sql, /INSERT INTO\s+\w+\s*\([^)]*usuario_id/i);
            } else {
                assert.match(sql, /WHERE[\s\S]*usuario_id\s*=\s*\$\d+/i);
            }
            if (modulo === "asignatura" && ["crear", "actualizar"].includes(operacion)) {
                assert.match(sql, /EXISTS\s*\(\s*SELECT 1 FROM profesores WHERE id = \$4 AND usuario_id = \$\d+/i);
            }
            if (modulo === "matricula" && ["crear", "actualizar"].includes(operacion)) {
                assert.match(sql, /EXISTS\s*\(\s*SELECT 1 FROM alumnos WHERE id = \$1 AND usuario_id = \$\d+/i);
                assert.match(sql, /EXISTS\s*\(\s*SELECT 1 FROM asignaturas WHERE id = \$2 AND usuario_id = \$\d+/i);
            }
        }
    });

    test(`${modulo}: un ID no disponible devuelve 404`, async t => {
        const controlador = await import(`../src/controllers/${modulo}.controller.js`);
        t.mock.method(pool, "query", async () => ({ rows: [], rowCount: 0 }));
        const req = { usuario: { id: 47, rol: "admin" }, params: { id: "19" }, body: datos };
        for (const operacion of ["obtener", "actualizar", "eliminar"]) {
            const res = respuesta();
            await controlador[operacion](req, res, error => { throw error; });
            assert.equal(res.codigo, 404);
        }
        if (modulo === "asignatura" || modulo === "matricula") {
            const res = respuesta();
            await controlador.crear(req, res, error => { throw error; });
            assert.equal(res.codigo, 400);
        }
    });
}
