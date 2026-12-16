import { useContext } from 'react'
import { AlumnoContext } from '../context/AlumnoContextValue'

export function useAlumnos() {
    const contexto = useContext(AlumnoContext)

    if (!contexto) {
        throw new Error('AlumnoContext no disponible')
    }

    return contexto
}