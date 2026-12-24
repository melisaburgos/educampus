
# Rutas y navegación de EduCampus

## Navegación

La aplicación utiliza React Router para navegar entre páginas sin recargar completamente la aplicación.

## Rutas implementadas

| Ruta | Página |
|---|---|
| `/` | Panel de inicio |
| `/alumnos` | Gestión de alumnos |
| `/profesores` | Gestión de profesores |
| `/asignaturas` | Gestión de asignaturas |
| `/matriculas` | Gestión de matrículas |
| `/calendario` | Calendario académico |
| `/login` | Inicio de sesión |
| `/registro` | Registro de usuarios |
| `*` | Página 404 |

## Protección de rutas

Los usuarios sin sesión iniciada son redirigidos al login.

## Lazy Loading

Se utiliza React.lazy y Suspense para cargar los módulos bajo demanda y optimizar la carga de la aplicación.

## Mascota

Einstein acompaña al usuario durante la navegación y reacciona a los cambios de ruta.
