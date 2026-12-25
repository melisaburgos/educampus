import * as servicio from "../services/profesor.service.js";

function validarProfesor(datos) {
    return datos &&
    typeof datos.nombre === "string" &&
    datos.nombre.trim() &&
    typeof datos.apellidos === "string" &&
    datos.apellidos.trim() &&
    typeof datos.email === "string" &&
   /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.email.trim()) &&
   typeof datos.especialidad === "string" &&
   datos.especialidad.trim() &&
   ["alta", "baja"].includes(datos.estado);
}
function prepararDatos(datos) {
    return {
        nombre: datos.nombre.trim(),
        apellidos: datos.apellidos.trim(),
        email: datos.email.trim().toLowerCase(),
        especialidad: datos.especialidad.trim(),
        estado: datos.estado
    };
}
function validarId(id) {
    return Number.isInteger(id) && id > 0 && id <= 2147483647;

}
export async function listar(req, res, next) {
    try {
        res.status(200).json(await servicio.consultarProfesoresPorRol(req.usuario));
    } catch (error) {
        next(error);
    }
}
export async function obtener(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!validarId(id)) {
            return res.status(400).json({ error: "ID incorrecto"});
        }
        const [profesor] = await servicio.consultarProfesoresPorRol(req.usuario, id);

        if (!profesor) {
            return res.status(404).json({
                error: "Profesor no encontrado"
            });
        }
            res.status(200).json(profesor);
        } catch (error) {
            next(error);
        }
    }
    export async function crear(req, res, next) {
        try {
            if (!validarProfesor(req.body)) {
                return res.status(400).json({
                    error: "Datos incorrectos"
                });
            }
            const profesor = await servicio.crearProfesor(
                req.usuario.id, prepararDatos(req.body)
            );
            res.status(201).json(profesor);
        } catch (error) {
            if (error.code === "23505") {
                return res.status(409).json({
                  error: "El correo electrónico ya existe"  
                });            
        }
        next(error);
    }
}
export async function actualizar(req, res, next) {
    try {
        const id = Number(req.params.id);
        
        if (!validarId(id) || !validarProfesor(req.body)) {
            return res.status(400).json({
                error: "Datos incorrectos"
 });
        }
        const profesor = await servicio.actualizarProfesor(
            req.usuario.id, id,
            prepararDatos(req.body)
        );
        if (!profesor) {
            return res.status(404).json({
                error: "Profesor no encontrado"
            });
        }
        res.status(200).json(profesor);
    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({
                error: "El correo electrónico ya existe"
            });
        }
        next(error);
    }
}
export async function eliminar(req, res, next) {
    try {
        const id = Number(req.params.id);

        if (!validarId(id)) {
            return res.status(400).json({ error: "ID incorrecto"});
        }
        const eliminado = await servicio.eliminarProfesor(req.usuario.id, id);
        if (!eliminado) {
            return res.status(404).json({
                error: "Profesor no encontrado"
            });
        }
res.status(204).send();
        } catch (error) {
            if (error.code === "23503") {
                return res.status(409).json({ error: "El profesor tiene asignaturas asociadas" });
            }
            next(error);
        }
    }

