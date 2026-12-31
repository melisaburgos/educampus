# Revisión de seguridad de EduCampus

## Medidas existentes revisadas

- Contraseñas con hash Argon2; la API no devuelve el hash.
- Validación del tamaño y formato de las credenciales; contraseña de registro de 15 a 128 caracteres.
- Sesiones persistentes en PostgreSQL, regeneración del identificador al iniciar sesión y eliminación al cerrar sesión.
- Cookies HttpOnly, Secure en producción y SameSite=Lax.
- Origen exacto permitido en operaciones que modifican datos.
- Autenticación obligatoria en los cinco módulos académicos y consultas SQL parametrizadas con `usuario_id` obtenido de la sesión.
- Restricciones compuestas de la migración SQL para impedir relaciones entre registros de cuentas distintas. La cuenta de demostración denominada administrador no tiene permisos globales.
- No se utilizan tokens de autenticación en LocalStorage.

## Refuerzos incorporados en esta revisión

- Límite de 32 KiB para cuerpos JSON; respuesta HTTP 413 cuando el cuerpo supera el límite.
- Cabeceras de seguridad en la API y frontend, incluyendo no-sniff, protección frente a incrustación en frames, política de referrer y bloqueo de permisos de navegador innecesarios.
- CSP limitada a frame-ancestors, base-uri y object-src: no constituye una política completa de protección frente a XSS.
- Respuestas de error genéricas y registros del servidor sin volcar datos del error, evitando exposición accidental de SQL o información privada.
- Exclusión de archivos de entorno en Git (no equivale a eliminar secretos que pudieran existir en commits históricos).
- Pruebas unitarias para cabeceras, origen y errores.

## Roles e invitaciones

- El administrador solo gestiona fichas de su espacio; alumno y profesor consultan los datos vinculados a su rol.
- Registro público de administradores en el prototipo; alumnos y profesores acceden por invitación.
- Tokens aleatorios de 256 bits, almacenados como hash SHA-256, caducidad de 24 horas, uso único y revocación de invitaciones pendientes anteriores de la misma ficha.
- Comprobación de sesión, rol, propiedad y correo de la ficha al generar una invitación; validación de la coincidencia del correo al activar.
- Envío real restringido en el backend a administradores autorizados mediante variables de entorno. El enlace manual es una alternativa; debe compartirse de forma privada.
- El correo de contacto de alumnos no se devuelve a profesores y no modifica las credenciales de acceso de cuentas ya activadas.

## Pruebas manuales reportadas

24/12/2026: CRUD con Laura; registro de Marcos y creación de un alumno; otro usuario no vio dicho registro; cuenta nueva sin registros ajenos; carga de módulos y sesión conservada al recargar en Vercel. Estas pruebas no son una auditoría ni verifican todos los caminos de autorización de la API.

31/12/2026: activación de alumno y profesor mediante correo en producción; aislamiento de segundo administrador, bloqueo de envío no autorizado, activación manual y rechazo de reutilización. El backend superó 37 pruebas y el frontend compiló correctamente. Los resultados de la revisión de dependencias del 24/12/2026 se conservan como evidencia histórica.

## Pendiente antes de considerar un uso más amplio

- El backend de Vercel tiene activada una regla para el inicio de sesión de 30 peticiones por IP en 60 segundos. Verificar su ejecución efectiva (no se provocó un 429) y ampliar la protección al registro y al frontend que actúa como proxy.
- Comprobar que los despliegues Preview no comparten credenciales de producción y que los despliegues antiguos no permiten acceso a los datos.
- Revisar dependencias y lockfiles con npm audit, validar las cabeceras reales y realizar pruebas de API de acceso cruzado por ID (lectura, modificación, eliminación y relaciones).
- Verificar la identidad de administradores antes de permitir su registro en un uso real, revisar el tratamiento de datos personales y utilizar únicamente datos ficticios para este prototipo académico.

Las migraciones aplicadas se detallan en [base de datos](database.md).

Referencias: [OWASP REST Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) y [Vercel WAF Rate Limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting).
