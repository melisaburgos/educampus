import { obtenerUsuario } from "../services/auth.service.js";

export async function requerirSesion(req, res, next) {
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

export function requerirAdministrador(req, res, next) {
    if (req.usuario?.rol !== "admin") {
        return res.status(403).json({
            error: "No tienes permisos de administrador"
        });
    }

    next();
}