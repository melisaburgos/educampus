import type { Alumno } from '../types/Alumno'
import type { Profesor } from "../types/Profesor";
import type { EventoCalendario } from "../types/EventoCalendario";
import type {
    Asignatura,
    DatosAsignatura
} from "../types/Asignatura";

import type {
    Matricula,
    DatosMatricula
} from "../types/Matricula";
import type {
    Usuario,
    DatosRegistro,
    DatosLogin
} from "../types/Usuario";
import type {
    DatosInvitacion,
    Invitacion
} from "../types/Invitacion";

const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV
  ? 'http://localhost:3000/api/v1'
  : '/api/v1')

async function solicitar<T>(
  ruta: string,
  opciones?: RequestInit
): Promise<T> {
 const respuesta = await fetch(`${API_URL}${ruta}`, {
    ...opciones,
   credentials: opciones?.credentials ?? "include"
});

  if (!respuesta.ok) {
    const datos = await respuesta.json().catch(() => null)
    throw new Error(datos?.error || `Error HTTP ${respuesta.status}`)
  }
const datos = respuesta.status === 204
  ? undefined as T
  : await respuesta.json() as T

const metodo = opciones?.method?.toUpperCase() ?? 'GET'

if (
  ['POST', 'PUT', 'PATCH', 'DELETE'].includes(metodo) &&
  !ruta.startsWith('/auth/')
) {
  window.dispatchEvent(new Event('educampus:celebrar'))
}

return datos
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
export function obtenerProfesores(): Promise<Profesor[]> {
  return solicitar<Profesor[]>("/profesores")
}
export function crearProfesor(
  datos: Omit<Profesor, "id">
): Promise<Profesor> {
  return solicitar<Profesor>("/profesores", {
    method: "POST",
    headers: {"Content-type": "application/json"},
    body: JSON.stringify(datos)
  });
}
export function actualizarProfesor(
  id: number,
  datos: Omit<Profesor, "id">
): Promise<Profesor> {
  return solicitar<Profesor>(`/profesores/${id}`, {
    method: "PUT",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(datos)
  });
}
export function eliminarProfesor(id: number): Promise<void> {
  return solicitar<void>(`/profesores/${id}`, {
    method: "DELETE"
  });
}
export function obtenerEventos(): Promise<EventoCalendario[]> {
  return solicitar<EventoCalendario[]>("/calendario");
}
export function crearEvento(
  datos: Omit<EventoCalendario, "id">
): Promise<EventoCalendario> {
return solicitar<EventoCalendario>("/calendario", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(datos)
});
}
export function actualizarEvento(
  id: number,
  datos: Omit<EventoCalendario, "id">
): Promise<EventoCalendario> {
  return solicitar<EventoCalendario>(`/calendario/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(datos)
  });
}
export function eliminarEvento(id: number): Promise<void> {
  return solicitar<void>(`/calendario/${id}`, {
    method: "DELETE"
  });
}
// API de asignaturas

export function obtenerAsignaturas(): Promise<Asignatura[]> {
    return solicitar<Asignatura[]>("/asignaturas");
}

export function crearAsignatura(
    datos: DatosAsignatura
): Promise<Asignatura> {
    return solicitar<Asignatura>("/asignaturas", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    });
}

export function actualizarAsignatura(
    id: number,
    datos: DatosAsignatura
): Promise<Asignatura> {
    return solicitar<Asignatura>(`/asignaturas/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    });
}

export function eliminarAsignatura(id: number): Promise<void> {
    return solicitar<void>(`/asignaturas/${id}`, {
        method: "DELETE"
    });
}
// API de matriculas

export function obtenerMatriculas(): Promise<Matricula[]> {
    return solicitar<Matricula[]>("/matriculas");
}

export function crearMatricula(
    datos: DatosMatricula
): Promise<Matricula> {
    return solicitar<Matricula>("/matriculas", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    });
}

export function actualizarMatricula(
    id: number,
    datos: DatosMatricula
): Promise<Matricula> {
    return solicitar<Matricula>(`/matriculas/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    });
}

export function eliminarMatricula(id: number): Promise<void> {
    return solicitar<void>(`/matriculas/${id}`, {
        method: "DELETE"
    });
}
export function registrarUsuario(datos: DatosRegistro): Promise<Usuario> {
    return solicitar<Usuario>("/auth/registro", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    });
}

export function iniciarSesion(datos: DatosLogin): Promise<Usuario> {
    return solicitar<Usuario>("/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    });
}

export async function obtenerSesion(): Promise<Usuario | null> {
    const respuesta = await fetch(`${API_URL}/auth/sesion`, {
        credentials: "include",
        cache: "no-store"
    });

    if (respuesta.status === 401) {
        return null;
    }

    if (!respuesta.ok) {
        throw new Error("No se pudo comprobar la sesión");
    }

    return respuesta.json();
}

export function cerrarSesion(): Promise<void> {
    return solicitar<void>("/auth/logout", {
        method: "POST"
    });
}
// API de invitaciones

export function crearInvitacion(
    datos: DatosInvitacion
): Promise<Invitacion> {
    return solicitar<Invitacion>("/invitaciones", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    });
}
export function activarCuenta(
    token: string,
    password: string
): Promise<Usuario> {
    return solicitar<Usuario>("/invitaciones/activar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: "omit",
        body: JSON.stringify({
            token,
            password
        })
    });
}