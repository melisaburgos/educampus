# Backend y API REST de EduCampus

## 1. Introducción

El backend se ha desarrollado con Node.js y Express.
Permite gestionar los datos de los alumnos mediante
peticiones HTTP y respuestas en formato JSON.

## 2. Arquitectura por capas

| Capa | Responsabilidad |
|---|---|
| Routes | Define los endpoints. |
| Controllers | Valida datos y gestiona las respuestas HTTP. |
| Services | Gestiona la lógica de negocio. |
| Middlewares | Centraliza el tratamiento de errores. |

## 3. Ejecución del servidor

Desde la carpeta backend:

```bash
npm install
npm run dev
```

URL base local: `http://localhost:3000/api/v1`

URL base en producción: `https://educampus-virid.vercel.app/api/v1`

## 4. Endpoints

| Método | Endpoint | Función | HTTP |
|---|---|---|---|
| GET | /health | Comprobar servidor | 200 |
| GET | /alumnos | Listar alumnos | 200 |
| GET | /alumnos/:id | Consultar alumno | 200 |
| POST | /alumnos | Registrar alumno | 201 |
| PUT | /alumnos/:id | Actualizar alumno | 200 |
| DELETE | /alumnos/:id | Eliminar alumno | 204 |

## 5. Ejemplo de petición y respuesta

POST /api/v1/alumnos

Petición:

```json
{
    "nombre": "Ana",
    "apellidos": "Pérez",
    "estudios": "DAM",
    "estado": "alta"
}
```

Respuesta HTTP 201:

```json
{
    "nombre": "Ana",
    "apellidos": "Pérez",
    "estudios": "DAM",
    "estado": "alta",
    "id": 4
}
```

## 6. Gestión de errores

| Código | Significado |
|---|---|
| 400 | Datos incorrectos. |
| 404 | Recurso no encontrado. |
| 500 | Error interno del servidor. |

## 7. Pruebas realizadas

Se han comprobado mediante curl las operaciones CRUD,
la validación de datos y la gestión de errores.

El error 500 se ha comprobado mediante una simulación
controlada, retirada posteriormente del código.

## 8. Persistencia

Actualmente los datos ficticios se almacenan en memoria.
La base de datos y los controles de acceso se incorporarán
posteriormente.

El frontend ya consume esta API mediante el cliente descrito en [api-client.md](./api-client.md).
