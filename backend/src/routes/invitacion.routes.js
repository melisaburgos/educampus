import { Router } from "express";
import * as controlador from "../controllers/invitacion.controller.js";

import {
    requerirSesion,
    requerirRol
} from "../middlewares/auth.middleware.js";

const router = Router();

function autorizarEnvioCorreo(req, res, next) {
    if (req.body?.enviarCorreo !== true) {
        return next();
    }

    const autorizados = (
        process.env.EDUCAMPUS_EMAIL_ADMIN_EMAILS ?? ""
    )
        .split(",")
        .map(email => email.trim().toLowerCase())
        .filter(Boolean);

    const email = String(req.usuario?.email ?? "")
        .trim()
        .toLowerCase();

    if (!autorizados.includes(email)) {
        return res.status(403).json({
            error: "No tienes autorización para enviar correos reales. Puedes generar una invitación manual."
        });
    }

    next();
}

router.post(
    "/",
    requerirSesion,
    requerirRol("admin"),
    autorizarEnvioCorreo,
    controlador.crear
);

router.post(
    "/activar",
    controlador.activar
);

export default router;