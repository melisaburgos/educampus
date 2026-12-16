import * as servicio from '../services/alumno.service.js'

function validarAlumno(datos) {
    return datos &&
        typeof datos.nombre === 'string' &&
        datos.nombre.trim() &&
        typeof datos.apellidos === 'string' &&
        datos.apellidos.trim() &&
        typeof datos.estudios === 'string' &&
        datos.estudios.trim() &&
        ['alta', 'baja'].includes(datos.estado)
}

function prepararDatos(datos) {
    return {
        nombre: datos.nombre.trim(),
        apellidos: datos.apellidos.trim(),
        estudios: datos.estudios.trim(),
        estado: datos.estado
    }
}

export function listar(req, res) {
    res.status(200).json(servicio.obtenerAlumnos())
}

export function obtener(req, res) {
    const alumno = servicio.obtenerAlumno(Number(req.params.id))

    if (!alumno) {
        return res.status(404).json({ error: 'Alumno no encontrado' })
    }

    res.status(200).json(alumno)
}

export function crear(req, res) {
    if (!validarAlumno(req.body)) {
        return res.status(400).json({ error: 'Datos incorrectos' })
    }

    const alumno = servicio.crearAlumno(prepararDatos(req.body))
    res.status(201).json(alumno)
}

export function actualizar(req, res) {
    if (!validarAlumno(req.body)) {
        return res.status(400).json({ error: 'Datos incorrectos' })
    }

    const alumno = servicio.actualizarAlumno(
        Number(req.params.id),
        prepararDatos(req.body)
    )

    if (!alumno) {
        return res.status(404).json({ error: 'Alumno no encontrado' })
    }

    res.status(200).json(alumno)
}

export function eliminar(req, res) {
    const eliminado = servicio.eliminarAlumno(Number(req.params.id))

    if (!eliminado) {
        return res.status(404).json({ error: 'Alumno no encontrado' })
    }

    res.status(204).send()
}