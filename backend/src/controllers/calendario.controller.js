import * as servicio from "../services/calendario.service.js";

function validarEvento(datos) {
    return datos &&
        typeof datos.titulo === "string" &&
        datos.titulo.trim() &&
        (
            datos.descripcion == null ||
            typeof datos.descripcion === "string"
        ) &&
        typeof datos.fecha_inicio === "string" &&
        typeof datos.fecha_fin === "string" &&
        Number.isFinite(Date.parse(datos.fecha_inicio)) &&
        Number.isFinite(Date.parse(datos.fecha_fin)) &&
        Date.parse(datos.fecha_fin) >= Date.parse(datos.fecha_inicio);
}

function prepararDatos(datos) {
    return {
        titulo: datos.titulo.trim(),
        descripcion: datos.descripcion?.trim() || null,
        fecha_inicio: new Date(datos.fecha_inicio).toISOString(),
        fecha_fin: new Date(datos.fecha_fin).toISOString()
    };
}

function validarId(id) {
    return Number.isInteger(id) && id > 0 && id <= 2147483647;
}

export async function listar(req, res, next) {
    try {
        res.status(200).json(await servicio.obtenerEventos(req.usuario.id));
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

        const evento = await servicio.obtenerEvento(req.usuario.id, id);

        if (!evento) {
            return res.status(404).json({
                error: "Evento no encontrado"
            });
        }

        res.status(200).json(evento);
    } catch (error) {
        next(error);
    }
}

export async function crear(req, res, next) {
    try {
        if (!validarEvento(req.body)) {
            return res.status(400).json({
                error: "Datos del evento incorrectos"
            });
        }

        const evento = await servicio.crearEvento(
            req.usuario.id, prepararDatos(req.body)
        );

        res.status(201).json(evento);
    } catch (error) {
        next(error);
    }
}

export async function actualizar(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!validarId(id) || !validarEvento(req.body)) {
            return res.status(400).json({
                error: "Datos del evento incorrectos"
            });
        }

        const evento = await servicio.actualizarEvento(
            req.usuario.id, id,
            prepararDatos(req.body)
        );

        if (!evento) {
            return res.status(404).json({
                error: "Evento no encontrado"
            });
        }

        res.status(200).json(evento);
    } catch (error) {
        next(error);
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

        const eliminado = await servicio.eliminarEvento(req.usuario.id, id);

        if (!eliminado) {
            return res.status(404).json({
                error: "Evento no encontrado"
            });
        }

        res.status(204).send();
    } catch (error) {
        next(error);
    }
}
