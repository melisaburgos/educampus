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

## Pruebas manuales reportadas

24/12/2026: CRUD con Laura; registro de Marcos y creación de un alumno; otro usuario no vio dicho registro; cuenta nueva sin registros ajenos; carga de módulos y sesión conservada al recargar en Vercel. Estas pruebas no son una auditoría ni verifican todos los caminos de autorización de la API.

## Pendiente antes de considerar un uso más amplio

- En Vercel, activar y verificar límites de peticiones de autenticación (POST /api/v1/auth/login y /api/v1/auth/registro) tanto en el frontend que actúa de proxy como en el backend directamente accesible. Una regla de ejemplo inicial es 10 peticiones por minuto por IP, ajustada tras observar tráfico legítimo. No se añade un contador en memoria porque Vercel puede ejecutar varias instancias. Los límites de Vercel pueden ser regionales.
- Comprobar que los despliegues Preview no comparten credenciales de producción y que los despliegues antiguos no permiten acceso a los datos.
- Revisar dependencias y lockfiles con npm audit, validar las cabeceras reales y realizar pruebas de API de acceso cruzado por ID (lectura, modificación, eliminación y relaciones).
- Sincronizar la documentación y utilizar únicamente datos ficticios para este prototipo académico.

No se necesita ninguna migración adicional para los refuerzos de esta revisión.

Referencias: [OWASP REST Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html) y [Vercel WAF Rate Limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting).
