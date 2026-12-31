import * as servicio from "../services/auth.service.js";

function validarEmail(email) {
    return typeof email === "string" &&
        email.trim().length <= 254 &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export async function registrar(req, res, next) {
    try {
        const { nombre, email, password, rol = 'alumno' } = req.body ?? {};
if (rol !== "admin") {
    return res.status(403).json({
        error: "Los alumnos y profesores deben activar su cuenta mediante una invitación."
    });
}
        if (
            !['admin', 'profesor', 'alumno'].includes(rol) ||
            typeof nombre !== "string" ||
            !nombre.trim() ||
            nombre.trim().length > 100 ||
            !validarEmail(email) ||
            typeof password !== "string" ||
            password.length < 15 ||
            password.length > 128
        ) {
            return res.status(400).json({
                error: "Datos incorrectos. La contraseña debe tener entre 15 y 128 caracteres"
            });
        }

        const usuario = await servicio.registrarUsuario({
            nombre,
            email,
            password,
            rol
        });

        res.status(201).json(usuario);

    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({
                error: "No se pudo registrar la cuenta con ese correo"
            });
        }

        next(error);
    }
}

export async function login(req, res, next) {
    try {
        const { email, password, rol } = req.body ?? {};

        if (!validarEmail(email) ||
            typeof password !== "string" ||
            !password ||
            password.length > 128) {
            return res.status(400).json({
                error: "Datos incorrectos"
            });
        }

        const usuario = await servicio.autenticarUsuario(
            email,
            password
        );

        if (!usuario || (rol !== undefined && usuario.rol !== rol)) {
            return res.status(401).json({
                error: "Correo o contraseña incorrectos"
            });
        }

        req.session.regenerate(error => {
            if (error) return next(error);

            req.session.userId = usuario.id;

            req.session.save(error => {
                if (error) return next(error);

                res.status(200).json(usuario);
            });
        });

    } catch (error) {
        next(error);
    }
}

export async function sesion(req, res, next) {
    try {
        if (!req.session?.userId) {
            return res.status(401).json({
                error: "No has iniciado sesión"
            });
        }

        const usuario = await servicio.obtenerUsuario(
            req.session.userId
        );

        if (!usuario) {
            return res.status(401).json({
                error: "Sesión no válida"
            });
        }

        res.status(200).json(usuario);

    } catch (error) {
        next(error);
    }
}

export function logout(req, res, next) {
    req.session.destroy(error => {
        if (error) return next(error);

        res.clearCookie("educampus.sid", {
            path: "/",
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production" || process.env.VERCEL === "1"
        });

        res.status(204).send();
    });
}