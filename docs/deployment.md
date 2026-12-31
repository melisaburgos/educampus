# Despliegue en Vercel

Dos proyectos conectados a GitHub, con la rama `main` como rama de producción.

## Backend

- Directorio raíz: `backend`.
- Framework: Express.
- URL: https://educampus-virid.vercel.app

Variables de entorno (Production):

| Variable | Valor |
|---|---|
| DATABASE_URL | Conexión privada a Neon |
| SESSION_SECRET | Clave aleatoria de al menos 32 caracteres |
| FRONTEND_ORIGIN | https://educampus-frontend.vercel.app |
| EDUCAMPUS_FRONTEND_URL | https://educampus-frontend.vercel.app |
| EMAILJS_SERVICE_ID | Identificador del servicio |
| EMAILJS_TEMPLATE_ID | Identificador de la plantilla |
| EMAILJS_PUBLIC_KEY | Clave de EmailJS |
| EMAILJS_PRIVATE_KEY | Clave privada de EmailJS |
| EDUCAMPUS_EMAIL_ADMIN_EMAILS | Lista de administradores autorizados, separada por comas |

Configurar las variables privadas únicamente en Vercel. No subir el archivo `.env` a GitHub. Revisar el esquema y disponer de una copia de seguridad antes de aplicar únicamente las migraciones pendientes en Neon: aislamiento, roles, invitaciones y correo de alumnos (en ese orden). Consultar [base de datos](database.md). Si no hay administradores autorizados, la generación manual de enlaces sigue disponible.

## Frontend

- Directorio raíz: `frontend`.
- Framework: Vite.
- Compilación: `npm run build`.
- Directorio de salida: `dist`.
- URL: https://educampus-frontend.vercel.app

No configurar `VITE_API_URL` en producción: el cliente utiliza `/api/v1` por defecto. Se eliminó la variable antigua que apuntaba directamente al dominio del backend y se desplegó de nuevo el frontend. Para desarrollo local, puede mantenerse en `.env.local` la URL local del backend.


El archivo `vercel.json` reenvía las peticiones de API al backend y mantiene la navegación de React. La sesión utiliza una cookie HttpOnly, Secure y SameSite=Lax. Las operaciones de modificación requieren el origen autorizado.

## Comprobaciones antes de publicar

- Proteger los despliegues de prueba y evitar que versiones antiguas accedan a la base de producción.
- Configurar un límite de peticiones para las rutas de autenticación en Vercel.
- Comprobar registro, inicio y cierre de sesión desde la URL pública.
- Comprobar CRUD, persistencia y aislamiento entre dos cuentas.
- Utilizar únicamente datos ficticios en este prototipo.

Validación manual del 24/12/2026 en producción: registro, inicio de sesión, CRUD, aislamiento de registros entre cuentas, acceso en incógnito y sesión conservada al recargar. La interfaz en español y el título EduCampus también se han comprobado. El 31/12/2026 se integraron las mejoras de roles e invitaciones (PR #34) y correo de alumnos (PR #35) en `main`. Tras aplicar la migración en Neon, se comprobaron los despliegues y el nuevo campo en producción, así como el autocompletado al invitar y la ficha existente. Las pruebas de alumno, profesor, administrador y enlaces manuales se documentan en [validación final](validacion-final.md).

El Firewall del backend tiene una regla de inicio de sesión activada (30 peticiones por IP en 60 segundos); no se provocó deliberadamente un 429. Queda por comprobar explícitamente la separación de credenciales de los previews y ampliar la protección de autenticación. Consultar [seguridad.md](./seguridad.md).
