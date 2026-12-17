import type { Alumno } from '../types/Alumno'

const API_URL = import.meta.env.VITE_API_URL

async function solicitar<T>(
  ruta: string,
  opciones?: RequestInit
): Promise<T> {
 const respuesta = await fetch(`${API_URL}${ruta}`, opciones)
  .catch(() => {
    throw new Error('No se pudo conectar con el servidor.')
  }) 

  if (!respuesta.ok) {
    const datos = await respuesta.json().catch(() => null)
    throw new Error(datos?.error || `Error HTTP ${respuesta.status}`)
  }
if (respuesta.status === 204) {
  return undefined as T
}
  return respuesta.json()
}

export function obtenerAlumnos(): Promise<Alumno[]> {
  return solicitar<Alumno[]>('/alumnos')
}

export function crearAlumno(datos: Omit<Alumno, 'id'>): Promise<Alumno> {
  return solicitar<Alumno>('/alumnos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  })
}
export function actualizarAlumno(
  id: number,
  datos: Omit<Alumno, 'id'>
): Promise<Alumno> {
  return solicitar<Alumno>(`/alumnos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  })
}

export function eliminarAlumno(id: number): Promise<void> {
  return solicitar<void>(`/alumnos/${id}`, {
    method: 'DELETE',
  })
}