
# Context API en EduCampus

## Introducción

Context API permite compartir el estado de la aplicación entre diferentes componentes sin pasar propiedades innecesariamente.

## Contextos implementados

| Contexto | Responsabilidad |
|---|---|
| AlumnoContext | Gestión de alumnos. |
| ProfesorContext | Gestión de profesores. |
| AsignaturaContext | Gestión de asignaturas. |
| MatriculaContext | Gestión de matrículas. |
| CalendarioContext | Gestión de eventos académicos. |
| AuthContext | Registro, autenticación y sesión del usuario. |

## Funcionamiento

Los contextos gestionan los datos recuperados desde la API REST, los estados de carga y los errores.

Los componentes acceden a ellos mediante hooks personalizados.

## Ventajas

- Centralización del estado.
- Reutilización de la lógica.
- Actualización dinámica de la interfaz.
- Mejor organización y mantenimiento del código.
