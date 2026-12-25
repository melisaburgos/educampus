# Roles y permisos (propuesta en desarrollo)

| Recurso | Administrador | Profesor | Alumno |
| --- | --- | --- | --- |
| Alumnos | Del centro autorizado | De sus asignaturas | Su ficha |
| Profesores | Del centro autorizado | Su ficha | Sus profesores |
| Matrículas | Del centro autorizado | De sus asignaturas | Las propias |
| Asignaturas | Del centro autorizado | Las asignadas | Las matriculadas |
| Escritura académica | Sí, dentro del centro | No | No |

## Estado
El servicio de autenticación devuelve el rol almacenado en PostgreSQL. El registro público sigue asignando alumno. El frontend dispone del tipo de rol previsto; verificar los valores reales de Neon antes de activar permisos.

## Pendiente
El campo usuario_id actual identifica el propietario del espacio privado, no al alumno o profesor académico. No sustituir ese filtro por acceso global. Diseñar una relación explícita entre cuentas, centro/espacio y fichas académicas; migrar sin borrar datos y probar con una base separada. Verificar restricciones y valores de rol existentes. Aplicar autorización en cada endpoint, incluyendo consultas por ID, y después adaptar rutas, menús y acciones del frontend. Denegar roles desconocidos. No permitir que el registro público elija un rol privilegiado.

## Pruebas pendientes
Verificar aislamiento entre centros, acceso a matrículas propias y asignadas, rechazo de escrituras no autorizadas, acceso directo por URL y conservación de datos existentes. No desplegar ni integrar en main hasta completar las pruebas.
