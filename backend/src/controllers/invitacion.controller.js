import * as servicio from "../services/invitacion.service.js";
import { enviarCorreoActivacion } from "../services/email.service.js";

export async function crear(req, res, next) {
    try {
        const invitacion = await servicio.crearInvitacion(
            req.usuario.id,
            req.body ?? {}
        );

        const { nombre, ...datosInvitacion } = invitacion;

        let correoEnviado = null;

        if (req.body?.enviarCorreo === true) {
            try {
                const enlace = new URL(
                    "/activar",
                    process.env.EDUCAMPUS_FRONTEND_URL
                );

                enlace.hash = `token=${encodeURIComponent(invitacion.token)}`;

                await enviarCorreoActivacion({
                    nombre,
                    correo: invitacion.email,
                    rol: req.body.tipo === "alumno"
                        ? "Alumno"
                        : "Profesor",
                    enlace: enlace.toString()
                });

                correoEnviado = true;

            } catch {
                correoEnviado = false;
                console.warn("No se pudo enviar el correo de activación");
            }
        }

        res.status(201).json({
            ...datosInvitacion,
            correoEnviado
        });

    } catch (error) {
        if (error instanceof servicio.ErrorInvitacion) {
            return res.status(400).json({
                error: error.message
            });
        }

        next(error);
    }
}
export async function activar(req, res, next) {
    try {
        const { token, password } = req.body ?? {};

        const usuario = await servicio.activarCuenta(
            token,
            password
        );

        res.status(201).json(usuario);

    } catch (error) {
        if (error instanceof servicio.ErrorInvitacion) {
            return res.status(400).json({
                error: "No se pudo activar la cuenta. Comprueba la invitación y la contraseña."
            });
        }

        if (error.code === "23505") {
            return res.status(409).json({
                error: "No se pudo registrar la cuenta"
            });
        }

        next(error);
    }
}