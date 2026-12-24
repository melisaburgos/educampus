import test from "node:test";
import assert from "node:assert/strict";
import { protegerOrigen } from "../src/middlewares/origen.middleware.js";

const permitido = "https://educampus-frontend.vercel.app";
const middleware = protegerOrigen(permitido);

for (const metodo of ["GET", "HEAD", "OPTIONS", "POST", "PUT", "PATCH", "DELETE"]) {
    test(`origen: ${metodo} comprueba la política de acceso`, () => {
        for (const origen of [permitido, "https://otra.example", undefined, "null"]) {
            let continuar = false;
            const res = {
                codigo: 200,
                set(nombre, valor) {
                    assert.equal(nombre, "Cache-Control");
                    assert.equal(valor, "no-store");
                },
                status(codigo) { this.codigo = codigo; return this; },
                json() { return this; }
            };
            middleware(
                { method: metodo, get: nombre => nombre === "Origin" ? origen : undefined },
                res, () => { continuar = true; }
            );
            const permitidoEnMetodo = ["GET", "HEAD", "OPTIONS"].includes(metodo) || origen === permitido;
            assert.equal(continuar, permitidoEnMetodo);
            assert.equal(res.codigo, permitidoEnMetodo ? 200 : 403);
        }
    });
}
