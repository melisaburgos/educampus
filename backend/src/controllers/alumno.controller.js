import * as servicio from "../services/alumno.service.js";

function validarAlumno(datos) {
    return datos &&
        typeof datos.nombre === "string" &&
        datos.nombre.trim() &&
        typeof datos.apellidos === "string" &&
        datos.apellidos.trim() &&
        typeof datos.estudios === "string" &&
        datos.estudios.trim() &&
        ["alta", "baja"].includes(datos.estado);
}

function prepararDatos(datos) {
    return {
        nombre: datos.nombre.trim(),
        apellidos: datos.apellidos.trim(),
        estudios: datos.estudios.trim(),
        estado: datos.estado
    };
}

export async function listar(req, res, next) {
    try {
        const alumnos = await servicio.obtenerAlumnos();
        res.status(200).json(alumnos);
    } catch (error) {
        next(error);
    }
}

export async function obtener(req, res, next) {
    try {
        const alumno = await servicio.obtenerAlumno(
            Number(req.params.id)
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
            prepararDatos(req.body)
        );

        res.status(201).json(alumno);
    } catch (error) {
        next(error);
    }
}

export async function actualizar(req, res, next) {
    try {
        if (!validarAlumno(req.body)) {
            return res.status(400).json({
                error: "Datos incorrectos"
            });
        }

        const alumno = await servicio.actualizarAlumno(
            Number(req.params.id),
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
        const eliminado = await servicio.eliminarAlumno(
            Number(req.params.id)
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