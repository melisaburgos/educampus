
# Integración del frontend con la API REST

## Cliente API

El archivo `frontend/src/api/client.ts` centraliza las peticiones HTTP al backend mediante Fetch API y async/await.

## Configuración

La URL del backend se configura mediante la variable de entorno `VITE_API_URL`.

Las peticiones utilizan `credentials: "include"` para gestionar las cookies de sesión.

## Operaciones implementadas

- Consulta, creación, edición y eliminación de registros.
- Registro e inicio de sesión.
- Consulta y cierre de sesión.
- Comunicación con PostgreSQL a través del backend.

## Gestión de errores

El cliente comprueba las respuestas HTTP y comunica los errores a los componentes para mostrar mensajes al usuario.

## Integración con Einstein

Después de una operación de creación, edición o eliminación correcta, el cliente emite el evento `educampus:celebrar`, que activa la animación de la mascota.

## Persistencia

Los datos se recuperan desde la API REST y se almacenan de forma persistente en Neon, sin utilizar LocalStorage.
