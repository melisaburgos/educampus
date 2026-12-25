import * as servicio from "../services/asignatura.service.js";

function validarId(id) {
    return Number.isInteger(id) && id > 0 && id <= 2147483647;
}

function validarAsignatura(datos) {
    return datos &&
    typeof datos.nombre === "string" &&
    datos.nombre.trim() &&
    typeof datos.codigo === "string" &&
    datos.codigo.trim() &&
    ["DAM", "DAW"].includes(datos.estudios) &&
    (
        datos.profesor_id == null ||
        validarId(datos.profesor_id)
    );
}
function prepararDatos(datos) {
    return {
        nombre: datos.nombre.trim(),
        codigo: datos.codigo.trim().toUpperCase(),
        estudios: datos.estudios,
        profesor_id: datos.profesor_id ?? null
    };
}

function gestionarError(error, res, next) {
    if (error.code === "23505") {
        return res.status(409).json({
            error: "El código de la asignatura ya existe"
        });
    }
    if (error.code === "23503") {
        return res.status(400).json({
            error: "El profesor seleccionado no existe"
        });
    }
        next(error);
    }
    export async function listar(req, res, next) {
        try {
            res.status(200).json(
                await servicio.consultarAsignaturasPorRol(req.usuario)
            );
        } catch (error) {
            next(error)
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
        const [asignatura] = await servicio.consultarAsignaturasPorRol(req.usuario, id);

        if (!asignatura) {
            return res.status(404).json({
                error: "Asignatura no encontrada"
            });
        }
        res.status(200).json(asignatura);
       }  catch (error) {
        next(error);
       }
    }

    export async function crear(req, res, next) {
        try {
            if (!validarAsignatura(req.body)) {
                return res.status(400).json({
                    error: "Datos de la asignatura incorrectos"
                });
            }

            const asignatura = await servicio.crearAsignatura(
                req.usuario.id, prepararDatos(req.body)
            );
            if (!asignatura) {
                return res.status(400).json({ error: "El profesor seleccionado no existe" });
            }
            res.status(201).json(asignatura);

        } catch (error) {
            gestionarError(error, res, next);
        }
    }

    export async function actualizar(req, res, next) {
        try {
            const id = Number(req.params.id);

            if (!validarId(id) || !validarAsignatura(req.body)) {
                return res.status(400).json({
                    error: "Datos de la asignatura incorrectos "
                });
            }
            const asignatura = await servicio.actualizarAsignatura(
                req.usuario.id, id,
                prepararDatos(req.body)
            );
            if (!asignatura) {
                return res.status(404).json({
                    error: "Asignatura no encontrada"
                });
            }
            res.status(200).json(asignatura);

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

        const eliminada = await servicio.eliminarAsignatura(req.usuario.id, id);

        if (!eliminada) {
            return res.status(404).json({
                error: "Asignatura no encontrada"
            });
        }
        res.status(204).send();

    } catch (error) {
        if (error.code === "23503") {
            return res.status(409).json({
                error: "No se pudo eliminar una asignatura con matricula asociadas"
            });
        }
        next(error);
    }
}
