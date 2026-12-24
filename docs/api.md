
# Backend y API REST de EduCampus

## Arquitectura

El backend utiliza Node.js, Express y PostgreSQL alojado en Neon.

| Capa | Responsabilidad |
|---|---|
| Routes | Define los endpoints. |
| Controllers | Valida las peticiones y gestiona las respuestas. |
| Services | Ejecuta la lógica de negocio y consultas SQL. |
| Middlewares | Controla la autenticación y los errores. |
| Config | Configura la conexión a la base de datos. |

## API REST

URL base local: `http://localhost:3000/api/v1`

| Recurso | Endpoint |
|---|---|
| Alumnos | `/alumnos` |
| Profesores | `/profesores` |
| Asignaturas | `/asignaturas` |
| Matrículas | `/matriculas` |
| Calendario | `/calendario` |

Cada módulo permite consultar, crear, editar y eliminar registros mediante GET, POST, PUT y DELETE.

## Autenticación

| Método | Endpoint | Función |
|---|---|---|
| POST | `/auth/registro` | Registrar usuario |
| POST | `/auth/login` | Iniciar sesión |
| GET | `/auth/sesion` | Consultar sesión |
| POST | `/auth/logout` | Cerrar sesión |

Las rutas académicas requieren una sesión iniciada. Todas las cuentas pueden realizar los mismos CRUD exclusivamente sobre sus propios registros. El identificador del propietario se obtiene del servidor, no del cuerpo de la petición. Si un registro pertenece a otra cuenta, se responde 404. La API rechaza también las relaciones con alumnos, profesores o asignaturas de otra cuenta.

Las contraseñas se almacenan mediante Argon2 y las sesiones se gestionan mediante Express Session y PostgreSQL. Las peticiones que modifican datos requieren la cabecera Origin del frontend configurado.

## Códigos HTTP

| Código | Significado |
|---|---|
| 200 | Operación correcta |
| 201 | Recurso creado |
| 204 | Operación correcta sin contenido |
| 400 | Datos incorrectos |
| 401 | Sesión requerida o credenciales incorrectas |
| 403 | Origen de la petición no permitido |
| 404 | Recurso no encontrado |
| 409 | Conflicto de datos |
| 500 | Error interno del servidor |

## Persistencia

Los datos se almacenan de forma persistente en Neon, conservándose después de recargar la aplicación o reiniciar el servidor.

## Pruebas

Se han comprobado las operaciones CRUD, las validaciones, la persistencia y la autenticación básica en el entorno local.
