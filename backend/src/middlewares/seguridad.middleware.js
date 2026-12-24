// Cabeceras comunes para la API, incluidas las respuestas de error.
export function cabecerasSeguridad(req, res, next) {
    res.set("Cache-Control", "no-store");
    res.set("X-Content-Type-Options", "nosniff");
    res.set("X-Frame-Options", "DENY");
    res.set("Referrer-Policy", "no-referrer");
    next();
}
