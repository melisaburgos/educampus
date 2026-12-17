import { useState, useEffect, useCallback } from 'react'
import type { ReactNode } from 'react'
import type { Alumno } from '../types/Alumno'
import { AlumnoContext } from './AlumnoContextValue'
import { obtenerAlumnos, crearAlumno, actualizarAlumno, eliminarAlumno } from '../api/client'

interface AlumnoProviderProps {
    children: ReactNode
}

export default function AlumnoProvider({
    children,
}: AlumnoProviderProps) {
    const [alumnos, setAlumnos] = useState<Alumno[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [intento, setIntento] = useState(0)

    useEffect(() => {
        let activo = true

        obtenerAlumnos()
            .then(datos => {
                if (activo) setAlumnos(datos)
            })
            .catch(error => {
                if (activo) setError(error.message)
            })
            .finally(() => {
                if (activo) setLoading(false)
            })

        return () => {
            activo = false
        }
    }, [intento])

    const recargarAlumnos = useCallback(() => {
        setLoading(true)
        setError('')
        setIntento(anterior => anterior + 1)
    }, [])

    const agregarAlumno = useCallback(async (datos: Omit<Alumno, 'id'>) => {
        const alumno = await crearAlumno(datos)
        setAlumnos(anteriores => [...anteriores, alumno])
    }, [])
const editarAlumno = useCallback(async (id: number, datos: Omit<Alumno, 'id'>) => {
    const actualizado = await actualizarAlumno(id, datos)
    setAlumnos(anteriores =>
        anteriores.map(alumno => alumno.id === id ? actualizado : alumno)
    )
}, [])

const borrarAlumno = useCallback(async (id: number) => {
    await eliminarAlumno(id)
    setAlumnos(anteriores =>
        anteriores.filter(alumno => alumno.id !== id)
    )
}, [])
    return (
        <AlumnoContext.Provider
            value={{
                alumnos,
                loading,
                error,
                recargarAlumnos,
                agregarAlumno,
                editarAlumno,
                borrarAlumno
            }}
        >
            {children}
        </AlumnoContext.Provider>
    )
}