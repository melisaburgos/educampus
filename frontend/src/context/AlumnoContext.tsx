import { useState, useCallback } from 'react'
import type { ReactNode } from 'react'
import type { Alumno } from '../types/Alumno'
import { AlumnoContext } from './AlumnoContextValue'

interface AlumnoProviderProps {
  children: ReactNode
}

export default function AlumnoProvider({
  children,
}: AlumnoProviderProps) {
  const [alumnos, setAlumnos] = useState<Alumno[]>([
    {
      id: 1,
      nombre: 'Laura',
      apellidos: 'García Pérez',
      estudios: 'DAM',
      estado: 'alta',
    },
    {
      id: 2,
      nombre: 'Daniel',
      apellidos: 'López Martin',
      estudios: 'DAW',
      estado: 'alta',
    },
    {
      id: 3,
      nombre: 'Marta',
      apellidos: 'Ruiz Garcia',
      estudios: 'DAM',
      estado: 'baja',
    },
  ])
const agregarAlumno = useCallback((datos: Omit<Alumno, 'id'>) => {
  setAlumnos((anteriores) => [
    ...anteriores,
    {
      ...datos,
      id: Math.max(0, ...anteriores.map((alumno) => alumno.id)) + 1,
    },
  ])
}, [])

  return (
    <AlumnoContext.Provider value={{ alumnos, agregarAlumno }}>
      {children}
    </AlumnoContext.Provider>
  )
}