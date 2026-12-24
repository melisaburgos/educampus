import test from "node:test";
import assert from "node:assert/strict";
import { cabecerasSeguridad } from "../src/middlewares/seguridad.middleware.js";
import { protegerOrigen } from "../src/middlewares/origen.middleware.js";
import { gestionarError } from "../src/middlewares/error.middleware.js";

function respuesta() {
    return {
        headers: {},
        statusCode: 200,
        body: null,
        set(name, value) { this.headers[name] = value; return this; },
        status(code) { this.statusCode = code; return this; },
        json(data) { this.body = data; return this; }
    };
}

test("La API no permite almacenar respuestas privadas ni interpretar otro tipo de contenido", () => {
    const res = respuesta();
    let continuaciones = 0;
    cabecerasSeguridad({}, res, () => continuaciones++);
    assert.equal(res.headers["Cache-Control"], "no-store");
    assert.equal(res.headers["X-Content-Type-Options"], "nosniff");
    assert.equal(res.headers["X-Frame-Options"], "DENY");
    assert.equal(res.headers["Referrer-Policy"], "no-referrer");
    assert.equal(continuaciones, 1);
});

const origen = "https://educampus-frontend.vercel.app";
for (const metodo of ["POST", "PUT", "PATCH", "DELETE"]) {
    test(`Rechaza ${metodo} sin origen autorizado`, () => {
        for (const origenPeticion of [undefined, "https://example.com", "null"]) {
            const res = respuesta();
            protegerOrigen(origen)({ method: metodo, get: () => origenPeticion }, res,
                () => assert.fail("No debe continuar"));
            assert.equal(res.statusCode, 403);
        }
    });
    test(`Permite ${metodo} desde el origen autorizado`, () => {
        let continuaciones = 0;
        protegerOrigen(origen)({ method: metodo, get: () => origen }, respuesta(),
            () => continuaciones++);
        assert.equal(continuaciones, 1);
    });
}

for (const estado of [400, 413, 415]) {
    test(`El error ${estado} conserva su estado sin revelar detalles internos`, () => {
        const res = respuesta();
        gestionarError({ status: estado, message: "dato privado" }, {}, res, () => {});
        assert.equal(res.statusCode, estado);
        assert.doesNotMatch(JSON.stringify(res.body), /dato privado/);
    });
}

test("Las restricciones de tamaño de PostgreSQL devuelven un error de validación", () => {
    const res = respuesta();
    gestionarError({ code: "22001", detail: "dato privado" }, {}, res, () => {});
    assert.equal(res.statusCode, 400);
    assert.doesNotMatch(JSON.stringify(res.body), /dato privado/);
});

test("El error interno no expone el contenido de la excepción", (t) => {
    const log = t.mock.method(console, "error", () => {});
    const res = respuesta();
    gestionarError({ code: "23505", detail: "dato privado", message: "contraseña" }, {}, res, () => {});
    assert.equal(res.statusCode, 500);
    assert.deepEqual(res.body, { error: "Error interno del servidor" });
    assert.doesNotMatch(JSON.stringify(log.mock.calls[0].arguments), /dato privado|contraseña/);
});
