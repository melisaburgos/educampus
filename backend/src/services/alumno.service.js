let alumnos = [
    {
        id: 1,
        nombre: 'Laura',
        apellidos: 'García Pérez',
        estudios: 'DAM',
        estado: 'alta'
    },
    {
        id: 2,
        nombre: 'Daniel',
        apellidos: 'López Martín',
        estudios: 'DAW',
        estado: 'alta'
    },
    {
        id: 3,
        nombre: 'Marta',
        apellidos: 'Ruiz García',
        estudios: 'DAM',
        estado: 'baja'
    }
]

let siguienteId = 4

export function obtenerAlumnos() {
    return alumnos
}

export function obtenerAlumno(id) {
    return alumnos.find(alumno => alumno.id === id)
}

export function crearAlumno(datos) {
    const alumno = {
        ...datos,
        id: siguienteId++
    }

    alumnos.push(alumno)
    return alumno
}

export function actualizarAlumno(id, datos) {
    const alumno = obtenerAlumno(id)

    if (!alumno) return null

    Object.assign(alumno, datos)
    return alumno
}

export function eliminarAlumno(id) {
    const alumno = obtenerAlumno(id)

    if (!alumno) return false

    alumnos = alumnos.filter(alumno => alumno.id !== id)
    return true
}