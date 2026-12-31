import * as servicio from "../services/alumno.service.js";

function validarAlumno(datos) {
    return datos &&
        typeof datos.nombre === "string" &&
        datos.nombre.trim() &&
        typeof datos.apellidos === "string" &&
        datos.apellidos.trim() &&
        (datos.email === undefined || (
            typeof datos.email === "string" &&
            datos.email.trim().length <= 254 &&
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.email.trim())
        )) &&
        typeof datos.estudios === "string" &&
        datos.estudios.trim() &&
        ["alta", "baja"].includes(datos.estado);
}

function validarId(id) {
    return Number.isInteger(id) && id > 0 && id <= 2147483647;
}

function prepararDatos(datos) {
    return {
        nombre: datos.nombre.trim(),
        apellidos: datos.apellidos.trim(),
        email: datos.email === undefined ? null : datos.email.trim().toLowerCase(),
        estudios: datos.estudios.trim(),
        estado: datos.estado
    };
}

export async function listar(req, res, next) {
    try {
        const alumnos = await servicio.consultarAlumnosPorRol(req.usuario);
        res.status(200).json(alumnos);
    } catch (error) {
        next(error);
    }
}

export async function obtener(req, res, next) {
    try {
        if (!validarId(Number(req.params.id))) {
            return res.status(400).json({ error: "ID incorrecto" });
        }
        const [alumno] = await servicio.consultarAlumnosPorRol(
            req.usuario, Number(req.params.id)
        );

        if (!alumno) {
            return res.status(404).json({
                error: "Alumno no encontrado"
            });
        }

        res.status(200).json(alumno);
    } catch (error) {
        next(error);
    }
}

export async function crear(req, res, next) {
    try {
        if (!validarAlumno(req.body)) {
            return res.status(400).json({
                error: "Datos incorrectos"
            });
        }

        const alumno = await servicio.crearAlumno(
            req.usuario.id, prepararDatos(req.body)
        );

        res.status(201).json(alumno);
    } catch (error) {
        next(error);
    }
}

export async function actualizar(req, res, next) {
    try {
        if (!validarId(Number(req.params.id))) {
            return res.status(400).json({ error: "ID incorrecto" });
        }
        if (!validarAlumno(req.body)) {
            return res.status(400).json({
                error: "Datos incorrectos"
            });
        }

        const alumno = await servicio.actualizarAlumno(
            req.usuario.id, Number(req.params.id),
            prepararDatos(req.body)
        );

        if (!alumno) {
            return res.status(404).json({
                error: "Alumno no encontrado"
            });
        }

        res.status(200).json(alumno);
    } catch (error) {
        next(error);
    }
}

export async function eliminar(req, res, next) {
    try {
        if (!validarId(Number(req.params.id))) {
            return res.status(400).json({ error: "ID incorrecto" });
        }
        const eliminado = await servicio.eliminarAlumno(
            req.usuario.id, Number(req.params.id)
        );

        if (!eliminado) {
            return res.status(404).json({
                error: "Alumno no encontrado"
            });
        }

        res.status(204).send();
    } catch (error) {
        if (error.code === "23503") {
            return res.status(409).json({
                error: "El alumno tiene matrículas asociadas"
            });
        }

        next(error);
    }
}
