# Context API en EduCampus

## 1. Introducción

Context API permite compartir información entre distintos
componentes sin tener que transmitirla mediante props
de forma repetitiva.

## 2. Implementación

| Archivo | Función |
|---|---|
| AlumnoContextValue.ts | Define el contexto y sus tipos. |
| AlumnoContext.tsx | Gestiona el estado global mediante el Provider, carga datos de la API y actualiza el estado tras las operaciones CRUD. |
| useAlumnos.ts | Facilita el acceso al contexto. |
| Alumnos.tsx | Consume el contexto y permite registrar, modificar y eliminar alumnos. |
| AlumnoStats.tsx | Muestra el número total de alumnos. |
| main.tsx | Incorpora el Provider a la aplicación. |

## 3. Utilidad de Context API

Permite compartir los datos de los alumnos entre
diferentes componentes y mantener la información
sincronizada durante el uso de la aplicación.

Es especialmente útil para compartir datos de usuarios,
preferencias, sesiones y otros estados globales.

## 4. Conclusión

Context API facilita la organización del código,
reduce su repetición y permite mantener actualizados
los componentes que consumen el mismo estado global.
