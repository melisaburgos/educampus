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
