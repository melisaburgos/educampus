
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

URL base local: `http://localhost:3000/api/v1`. En producción el frontend usa `/api/v1` mediante el proxy de Vercel.

| Recurso | Endpoint |
|---|---|
| Alumnos | `/alumnos` |
| Profesores | `/profesores` |
| Asignaturas | `/asignaturas` |
| Matrículas | `/matriculas` |
| Calendario | `/calendario` |

Los administradores pueden consultar, crear, editar y eliminar registros académicos mediante GET, POST, PUT y DELETE dentro de su espacio. Profesor y alumno consultan los registros vinculados a su rol; el calendario permite gestionar eventos propios.

## Autenticación

| Método | Endpoint | Función |
|---|---|---|
| POST | `/auth/registro` | Registrar administrador |
| POST | `/auth/login` | Iniciar sesión |
| GET | `/auth/sesion` | Consultar sesión |
| POST | `/auth/logout` | Cerrar sesión |

Las rutas académicas requieren una sesión iniciada. La autorización se comprueba en el backend según el rol y el ámbito de los datos. El registro público es de administradores; los alumnos y profesores activan cuentas mediante una invitación. Consultar [roles y permisos](roles-permisos.md). El identificador del propietario se obtiene del servidor, no del cuerpo de la petición. Si un registro pertenece a otra cuenta, se responde 404. La API rechaza también las relaciones con alumnos, profesores o asignaturas de otra cuenta.

Las contraseñas se almacenan mediante Argon2 y las sesiones se gestionan mediante Express Session y PostgreSQL. Las peticiones que modifican datos requieren la cabecera Origin del frontend configurado.

## Invitaciones

| Método | Endpoint | Función |
|---|---|---|
| POST | `/invitaciones` | Generar enlace para una ficha propia de alumno o profesor (administrador). |
| POST | `/invitaciones/activar` | Activar cuenta con token y contraseña, sin sesión previa. |

La creación recibe `tipo`, `fichaId`, `email` cuando corresponda y `enviarCorreo` opcional. Para profesores se utiliza el correo de su ficha; para alumnos con correo guardado, el correo indicado debe coincidir. Si un alumno antiguo no tiene correo, puede completarse al invitar. La respuesta incluye `correoEnviado` (`null` para modalidad manual, `true` para envío correcto, `false` si falla el envío). Solo administradores autorizados pueden solicitar envío real. El token tiene una validez de 24 horas, es de un solo uso y se comprueba la coincidencia del correo al activar cuando la ficha tiene correo.

## Correo de alumnos

El correo de contacto se normaliza al guardar y se valida su formato. La omisión en una actualización conserva el valor existente por compatibilidad. Solo el administrador y el propio alumno pueden consultarlo; no se incluye en la respuesta para profesores. Cambiarlo no modifica el correo de inicio de sesión de una cuenta activada.

## Códigos HTTP

| Código | Significado |
|---|---|
| 200 | Operación correcta |
| 201 | Recurso creado |
| 204 | Operación correcta sin contenido |
| 400 | Datos incorrectos |
| 401 | Sesión requerida o credenciales incorrectas |
| 403 | Origen, rol u operación no permitidos |
| 404 | Recurso no encontrado |
| 409 | Conflicto de datos |
| 500 | Error interno del servidor |

## Persistencia

Los datos se almacenan de forma persistente en Neon, conservándose después de recargar la aplicación o reiniciar el servidor.

## Pruebas

Se han comprobado las operaciones CRUD, las validaciones, la persistencia y la autenticación básica en local y en los casos de producción indicados en [validación final](validacion-final.md).
