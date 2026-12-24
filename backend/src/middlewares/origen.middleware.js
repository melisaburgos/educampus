// Evita peticiones de modificación iniciadas desde otras páginas web.
export function protegerOrigen(origenPermitido) {
    return (req, res, next) => {
        res.set("Cache-Control", "no-store");

        if (["GET", "HEAD", "OPTIONS"].includes(req.method)) {
            return next();
        }

        if (req.get("Origin") !== origenPermitido) {
            return res.status(403).json({
                error: "Origen de la petición no permitido"
            });
        }

        next();
    };
}
