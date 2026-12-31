
# Integración del frontend con la API REST

## Cliente API

El archivo `frontend/src/api/client.ts` centraliza las peticiones HTTP al backend mediante Fetch API y async/await.

## Configuración

En local, la URL del backend puede configurarse mediante `VITE_API_URL`. En producción se utiliza `/api/v1` por defecto, con el proxy de Vercel hacia el backend.

Las peticiones utilizan `credentials: "include"` para gestionar las cookies de sesión.

## Operaciones implementadas

- Consulta, creación, edición y eliminación de registros.
- Registro de administradores e inicio de sesión según el rol.
- Generación de invitaciones y activación de cuentas de alumno y profesor.
- Consulta y cierre de sesión.
- Comunicación con PostgreSQL a través del backend.

## Gestión de errores

El cliente comprueba las respuestas HTTP y comunica los errores a los componentes para mostrar mensajes al usuario.

## Integración con Einstein

Después de una operación de creación, edición o eliminación correcta, el cliente emite el evento `educampus:celebrar`, que activa la animación de la mascota.

## Persistencia

Los datos se recuperan desde la API REST y se almacenan de forma persistente en Neon, sin utilizar LocalStorage.
