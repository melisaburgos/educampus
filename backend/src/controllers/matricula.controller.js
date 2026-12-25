import * as servicio from "../services/matricula.service.js";

function validarId(id) {
    return Number.isInteger(id) && id > 0 && id <= 2147483647;
}

function validarFecha(fecha) {
    if (
        typeof fecha !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(fecha) ||
        fecha.startsWith("0000")
    ) {
        return false;
    }

    const fechaConvertida = new Date(`${fecha}T00:00:00Z`);

    return Number.isFinite(fechaConvertida.getTime()) &&
        fechaConvertida.toISOString().slice(0, 10) === fecha;
}

function validarMatricula(datos) {
    return datos &&
        validarId(datos.alumno_id) &&
        validarId(datos.asignatura_id) &&
        validarFecha(datos.fecha) &&
        ["activa", "pendiente", "cancelada"].includes(datos.estado);
}

function prepararDatos(datos) {
    return {
        alumno_id: datos.alumno_id,
        asignatura_id: datos.asignatura_id,
        fecha: datos.fecha,
        estado: datos.estado
    };
}

function gestionarError(error, res, next) {
    if (error.code === "23505") {
        return res.status(409).json({
            error: "El alumno ya está matriculado en esta asignatura"
        });
    }

    if (error.code === "23503") {
        return res.status(400).json({
            error: "El alumno o la asignatura seleccionados no existen"
        });
    }

    next(error);
}

export async function listar(req, res, next) {
    try {
        res.status(200).json(
            await servicio.consultarMatriculasPorRol(req.usuario)
        );
    } catch (error) {
        next(error);
    }
}

export async function obtener(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!validarId(id)) {
            return res.status(400).json({
                error: "ID incorrecto"
            });
        }

        const [matricula] = await servicio.consultarMatriculasPorRol(req.usuario, id);

        if (!matricula) {
            return res.status(404).json({
                error: "Matrícula no encontrada"
            });
        }

        res.status(200).json(matricula);

    } catch (error) {
        next(error);
    }
}

export async function crear(req, res, next) {
    try {
        if (!validarMatricula(req.body)) {
            return res.status(400).json({
                error: "Datos de la matrícula incorrectos"
            });
        }

        const matricula = await servicio.crearMatricula(
            req.usuario.id, prepararDatos(req.body)
        );

        if (!matricula) {
            return res.status(400).json({ error: "El alumno o la asignatura seleccionados no existen" });
        }
        res.status(201).json(matricula);

    } catch (error) {
        gestionarError(error, res, next);
    }
}

export async function actualizar(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!validarId(id) || !validarMatricula(req.body)) {
            return res.status(400).json({
                error: "Datos de la matrícula incorrectos"
            });
        }

        const matricula = await servicio.actualizarMatricula(
            req.usuario.id, id,
            prepararDatos(req.body)
        );

        if (!matricula) {
            return res.status(404).json({
                error: "Matrícula no encontrada"
            });
        }

        res.status(200).json(matricula);

    } catch (error) {
        gestionarError(error, res, next);
    }
}
export async function eliminar(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!validarId(id)) {
            return res.status(400).json({
                error: "ID incorrecto"
            });
        }

        const eliminada = await servicio.eliminarMatricula(req.usuario.id, id);

        if (!eliminada) {
            return res.status(404).json({
                error: "Matrícula no encontrada"
            });
        }

        res.status(204).send();

    } catch (error) {
        next(error);
    }
}
