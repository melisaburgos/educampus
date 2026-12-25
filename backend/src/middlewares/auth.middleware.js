import { obtenerUsuario } from "../services/auth.service.js";

export async function requerirSesion(req, res, next) {
    res.set("Cache-Control", "no-store");

    try {
        if (!req.session?.userId) {
            return res.status(401).json({
                error: "Debes iniciar sesión"
            });
        }

        const usuario = await obtenerUsuario(
            req.session.userId
        );

        if (!usuario) {
            return res.status(401).json({
                error: "Sesión no válida"
            });
        }

        req.usuario = usuario;

        next();

    } catch (error) {
        next(error);
    }
}

// Autoriza únicamente roles obtenidos de la sesión verificada en PostgreSQL.
// Debe ejecutarse después de requerirSesion.
export function requerirRol(...roles) {
    return (req, res, next) => {
        if (!req.usuario) {
            return res.status(401).json({ error: "Debes iniciar sesión" });
        }
        if (!["admin", "profesor", "alumno"].includes(req.usuario.rol) || !roles.includes(req.usuario.rol)) {
            return res.status(403).json({ error: "No tienes permiso para esta operación" });
        }
        next();
    };
}
