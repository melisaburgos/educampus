
# Arquitectura de EduCampus

## Arquitectura general

EduCampus utiliza una arquitectura fullstack que separa la interfaz, la lógica de negocio y la persistencia de datos.

```mermaid
flowchart TD
    A[Usuario] --> B[Frontend: React y TypeScript]
    B --> C[API REST: Node.js y Express]
    C --> D[Controllers]
    D --> E[Services]
    E --> F[(PostgreSQL - Neon)]
    B --> G[Einstein: mascota interactiva]
```

## Frontend

- Componentes reutilizables.
- Context API y hooks personalizados.
- Navegación con React Router.
- Formularios y tablas de datos.
- Diseño responsive con Tailwind CSS.
- Calendario académico con FullCalendar.

## Backend

El backend se organiza en las siguientes carpetas:

| Carpeta | Responsabilidad |
|---|---|
| config | Conexión a PostgreSQL. |
| routes | Definición de endpoints. |
| controllers | Validación de peticiones. |
| services | Lógica de negocio y consultas SQL. |
| middlewares | Autenticación y gestión de errores. |

## Base de datos

PostgreSQL, alojado en Neon, almacena los registros académicos, usuarios y sesiones.

## Autenticación

Se utilizan Argon2, Express Session y cookies de sesión. El acceso a las rutas académicas requiere autenticación.

Como prototipo, todas las cuentas registradas tienen las mismas operaciones CRUD en su espacio privado. Los servicios filtran por el usuario de la sesión y la base de datos comprueba que las relaciones pertenecen a la misma cuenta.

## Decisiones de diseño

Se ha priorizado la modularidad, la reutilización de componentes, la persistencia de datos y la facilidad de uso.
