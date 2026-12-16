# Integración del frontend con la API REST

## 1. Cliente API

Se ha creado `frontend/src/api/client.ts` utilizando fetch,
TypeScript y funciones asíncronas.

## 2. Configuración

La URL del backend se configura mediante la variable de entorno
VITE_API_URL en el archivo .env.local.

## 3. Operaciones implementadas

- GET: consultar los alumnos.
- POST: registrar nuevos alumnos.

## 4. Gestión del estado

Se utiliza Context API para compartir los datos obtenidos
del backend entre los componentes de React.

## 5. Gestión de errores

- Indicador de carga.
- Mensaje de registro correcto.
- Mensajes de error.
- Botón para reintentar la conexión.

## 6. Pruebas realizadas

- Consulta y registro de alumnos.
- Conservación de datos al recargar la página.
- Detección de errores de conexión.
- Compilación y ESLint sin errores.

Actualmente los datos se almacenan en la memoria del servidor.
La persistencia mediante una base de datos se incorporará
posteriormente.