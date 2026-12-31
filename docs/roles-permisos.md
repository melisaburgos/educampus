# Roles y permisos de EduCampus

## Modelo implementado

| Recurso | Administrador | Profesor | Alumno |
|---|---|---|---|
| Alumnos | De su espacio | De sus asignaturas | Su ficha |
| Profesores | De su espacio | Su ficha | Sus profesores |
| Matrículas | De su espacio | De sus asignaturas | Las propias |
| Asignaturas | De su espacio | Las asignadas | Las matriculadas |
| Escritura académica | Sí, dentro de su espacio | No | No |
| Calendario | Eventos propios | Eventos propios | Eventos propios |
| Invitaciones manuales | Sí, para fichas propias | No | No |
| Envío real por EmailJS | Solo autorizados | No | No |

El campo `usuario_id` identifica al propietario del espacio académico y `cuenta_id` vincula la ficha con la cuenta del alumno o profesor. La autorización se aplica en el backend, no únicamente mediante menús del frontend. No existe un administrador global ni una entidad de institución compartida.

## Registro y activación

El registro público del prototipo crea administradores. Para alumnos y profesores, el administrador registra una ficha, genera una invitación y facilita el enlace de activación. Se utiliza el correo de la ficha, que se guarda también para alumnos. El enlace caduca en 24 horas y es de un solo uso. El envío real se limita a la lista de administradores autorizados; los demás pueden generar enlaces manuales. El destinatario establece su propia contraseña y accede con el rol correspondiente.

## Validación

El 31/12/2026 se comprobó en producción el acceso de los tres roles, la activación por correo de alumno y profesor, las fichas y datos académicos vinculados, el aislamiento de un segundo administrador, el bloqueo de envío real no autorizado, la generación manual y el rechazo de reutilización del enlace. Las 37 pruebas automatizadas del backend finalizaron sin fallos; no representan una auditoría exhaustiva de autorización.

## Mejoras futuras

Para un uso institucional real, incorporar verificación de administradores, una entidad de institución y permisos compartidos explícitos, además de ampliar las pruebas de autorización cruzada por ID. Utilizar solo datos ficticios en este prototipo.

Consultar [base de datos](database.md), [seguridad](seguridad.md) y [validación final](validacion-final.md).
