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

Configurar las variables privadas únicamente en Vercel. No subir el archivo `.env` a GitHub. Aplicar primero la migración de aislamiento en Neon.

## Frontend

- Directorio raíz: `frontend`.
- Framework: Vite.
- Compilación: `npm run build`.
- Directorio de salida: `dist`.
- URL: https://educampus-frontend.vercel.app

Variable de producción:

```env
VITE_API_URL=/api/v1
```

El archivo `vercel.json` reenvía las peticiones de API al backend y mantiene la navegación de React. La sesión utiliza una cookie HttpOnly, Secure y SameSite=Lax. Las operaciones de modificación requieren el origen autorizado.

## Comprobaciones antes de publicar

- Proteger los despliegues de prueba y evitar que versiones antiguas accedan a la base de producción.
- Configurar un límite de peticiones para las rutas de autenticación en Vercel.
- Comprobar registro, inicio y cierre de sesión desde la URL pública.
- Comprobar CRUD, persistencia y aislamiento entre dos cuentas.
- Utilizar únicamente datos ficticios en este prototipo.

La nueva versión funciona en local. La validación en producción está pendiente.
