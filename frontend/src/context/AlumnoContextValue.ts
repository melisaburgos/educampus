import { createContext } from 'react'
import type { Alumno } from '../types/Alumno'

interface AlumnoContextType {
  alumnos: Alumno[]
  agregarAlumno: (datos: Omit<Alumno, 'id'>) => void
}

export const AlumnoContext =
  createContext<AlumnoContextType | null>(null)