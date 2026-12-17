import { createContext } from 'react'
import type { Alumno } from '../types/Alumno'

interface AlumnoContextType {
    alumnos: Alumno[]
    loading: boolean
    error: string
    recargarAlumnos: () => void
    agregarAlumno: (datos: Omit<Alumno, 'id'>) => Promise<void>
    editarAlumno: (id: number, datos: Omit<Alumno, 'id'>) => Promise<void>
    borrarAlumno: (id: number) => Promise<void>
}

export const AlumnoContext =
    createContext<AlumnoContextType | null>(null)
