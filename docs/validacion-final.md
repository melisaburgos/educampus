# Validación final de EduCampus

**Actividad 5 – Bootcamp Corner Estudios**  
**Autora:** Melisa Estefania Burgos López  
**Fecha de validación:** 24 y 31 de diciembre de 2026

Este documento recoge las comprobaciones realizadas para la entrega de EduCampus y actualiza el estado de las pruebas, el despliegue y la seguridad descritos en el resto de la documentación.

## 1. Entorno de producción

| Elemento | Servicio |
|---|---|
| Frontend | React, TypeScript, Vite y Tailwind CSS en Vercel |
| Backend | Node.js y Express en Vercel |
| Base de datos | PostgreSQL alojado en Neon |
| Control de versiones | Git y GitHub |

- [Aplicación pública](https://educampus-frontend.vercel.app)
- [Backend](https://educampus-virid.vercel.app)
- [Repositorio](https://github.com/melisaburgos/educampus)
- [Tablero de Trello](https://trello.com/b/Z4Ka89Nf/educampus)

## 2. Pruebas funcionales

Comprobaciones manuales realizadas durante el desarrollo y la validación del despliegue:

| Comprobación | Resultado observado |
|---|---|
| Creación, consulta, edición y eliminación de registros (CRUD) | Correcto en las pruebas realizadas |
| Registro e inicio de sesión | Correcto |
| Persistencia de registros en Neon | Correcto |
| Acceso desde una ventana de incógnito | Correcto |
| Separación de registros entre cuentas de prueba | Correcto en los listados comprobados |
| Cuenta nueva sin registros de otras cuentas | Correcto |
| Persistencia de sesión al actualizar la página | Correcto, también tras publicar la regla del Firewall |
| Interfaz en español y título EduCampus | Correcto |
| Acceso al calendario académico | Correcto |

Cada administrador dispone de su propio espacio académico y puede gestionar sus CRUD; los alumnos y profesores consultan únicamente la información vinculada a sus fichas y asignaciones, sin permisos de escritura académica. Ningún administrador tiene acceso global a otros espacios. En las pruebas de aislamiento se utilizaron cuentas y registros de prueba; estas comprobaciones no sustituyen una auditoría de autorización de todos los endpoints.

### Validación final en producción (31/12/2026)

| Comprobación | Resultado observado |
|---|---|
| Correo de invitación real para alumno y profesor y activación en el dominio público | Correcto |
| Fichas y datos académicos vinculados por rol | Correcto |
| Segundo administrador sin datos del primero | Correcto |
| Envío real de correo por administrador no autorizado | Bloqueado |
| Invitación manual de alumno, activación y rechazo de reutilización | Correcto |
| Alta de alumno con correo y autocompletado al invitar | Correcto |
| Correo recuperado en ficha antigua y edición | Correcto |
| Migración de correo en rama de pruebas y producción de Neon | Correcto |
| Despliegue de frontend y backend tras integrar las mejoras | Correcto |

## 3. Pruebas automatizadas y dependencias

Resultados obtenidos en la terminal local:

| Comando | Resultado |
|---|---|
| `npm --prefix backend test` (31/12/2026) | 37 pruebas superadas, 0 fallos |
| `npm --prefix frontend run build` (31/12/2026) | Compilación correcta |
| `npm --prefix backend audit` (24/12/2026) | 0 vulnerabilidades conocidas detectadas |
| `npm --prefix frontend audit` (24/12/2026) | 0 vulnerabilidades conocidas detectadas |

Las pruebas del backend incluyen comprobaciones con dependencias simuladas, aislamiento de consultas, validación de origen, cabeceras y tratamiento de errores. El resultado de npm audit corresponde a las dependencias y avisos conocidos en el momento de la ejecución; no garantiza la ausencia de otras vulnerabilidades.

## 4. Medidas de seguridad

- Contraseñas almacenadas mediante hash Argon2.
- Sesiones persistentes en PostgreSQL y cookies HttpOnly, Secure en producción y SameSite=Lax.
- Autenticación obligatoria para acceder a las operaciones académicas.
- Consultas parametrizadas y aislamiento de registros por cuenta.
- Validación del origen en las operaciones de modificación.
- Cabeceras de seguridad, limitación del tamaño de cuerpos JSON y respuestas de error sin detalles internos.
- Archivos de entorno excluidos del repositorio mediante Git.
- Roles y generación de invitaciones con comprobación del propietario, token de 24 horas y un único uso, y restricción del envío real a administradores autorizados.
- Correo de contacto del alumno separado del identificador de acceso; validación de coincidencia con la invitación.

### Firewall de Vercel

Se publicó una regla de limitación de peticiones en el proyecto del backend para la ruta de inicio de sesión, con ventana fija de 60 segundos, 30 peticiones por IP y respuesta HTTP 429 cuando se supera el límite. Se comprobó que la sesión de prueba seguía funcionando al actualizar la página.

La regla aparece activada en el panel de Vercel. No se realizó una prueba deliberada de saturación para provocar el código 429. Se mantiene el plan Hobby; la segunda regla independiente de registro no se activó por la limitación del plan.

## 5. Mejoras futuras

- Verificar la ejecución efectiva del límite y ampliar la protección al registro y al frontend que actúa como proxy.
- Comprobar la configuración de los despliegues de prueba y de las versiones anteriores.
- Ampliar las pruebas de integración y autorización cruzada por ID, y verificar las cabeceras en producción.
- Valorar una entidad de institución con administradores compartidos, verificación de nuevos administradores y una política CSP más completa.

La revisión realizada es apropiada para documentar las comprobaciones de un prototipo académico, no una auditoría de seguridad exhaustiva. Se recomienda utilizar únicamente datos ficticios.

## 6. Conclusión

EduCampus se encuentra desplegado en producción y las funcionalidades comprobadas permiten gestionar información académica con persistencia real, autenticación y espacios independientes por cuenta. El desarrollo, las incidencias y las decisiones técnicas quedan documentados en el repositorio. Las mejoras futuras enumeradas no se presentan como funcionalidades ya verificadas.

Documentación relacionada: [pruebas](./testing.md), [seguridad](./seguridad.md), [despliegue](./deployment.md), [base de datos](./database.md) y [README](../README.md).
