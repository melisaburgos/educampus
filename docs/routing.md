
# Rutas y navegación de EduCampus

## Navegación

La aplicación utiliza React Router para navegar entre páginas sin recargar completamente la aplicación.

## Rutas implementadas

| Ruta | Página |
|---|---|
| `/` | Bienvenida y selección de perfil sin sesión; panel de inicio con sesión |
| `/alumnos` | Gestión de alumnos |
| `/profesores` | Gestión de profesores |
| `/asignaturas` | Gestión de asignaturas |
| `/matriculas` | Gestión de matrículas |
| `/calendario` | Calendario académico |
| `/login` | Inicio de sesión según perfil (`?rol=alumno`, `?rol=profesor` o `?rol=admin`) |
| `/registro` | Registro de administradores |
| `/activar` | Activación de cuentas mediante enlace público |
| `*` | Página 404 |

## Protección de rutas

Sin sesión, el acceso a rutas académicas redirige a la bienvenida. La activación es pública, incluso si hay una sesión abierta. Con sesión, el menú se adapta al rol y el backend aplica los permisos sobre los datos.

## Lazy Loading

Se utiliza React.lazy y Suspense para cargar los módulos bajo demanda y optimizar la carga de la aplicación.

## Mascota

Einstein acompaña al usuario durante la navegación y reacciona a los cambios de ruta.
