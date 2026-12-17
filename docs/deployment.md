# Despliegue en Vercel

EduCampus se despliega desde un único repositorio de GitHub mediante dos proyectos independientes en Vercel.

## Backend

- Directorio raíz: `backend`
- Framework: Express
- URL: https://educampus-virid.vercel.app/api/v1/alumnos

## Frontend

- Directorio raíz: `frontend`
- Framework: Vite
- Comando de compilación: `npm run build`
- Directorio de salida: `dist`
- URL: https://educampus-frontend.vercel.app

## Variables de entorno

El frontend se comunica con la API mediante la variable:

```env
VITE_API_URL=https://educampus-virid.vercel.app/api/v1
```

El archivo `frontend/vercel.json` permite gestionar la navegación y recarga de las rutas de React.

## Verificación en producción

- [x] Acceso al frontend.
- [x] Comunicación con la API REST.
- [x] Operaciones CRUD de alumnos.
- [x] Navegación y recarga de páginas.
- [x] Funcionamiento sin servidores locales activos.

## Persistencia

Actualmente los datos se almacenan en memoria. La persistencia definitiva se implementará mediante una base de datos.
## Incidencias y soluciones

| Incidencia | Solución |
|---|---|
| El repositorio EduCampus no aparecía en Vercel. | Se actualizaron los permisos de integración con GitHub. |
| El backend devolvía un error 404 al acceder al dominio principal. | Se utilizaron los endpoints definidos en la API REST. |
| El frontend necesitaba conectarse al backend de producción en lugar de localhost. | Se configuró la variable de entorno `VITE_API_URL`. |
| Necesidad de garantizar la navegación al recargar las rutas de React. | Se configuró el archivo `vercel.json` para redirigir las rutas a `index.html`. |

## Resultado

El frontend y el backend se encuentran desplegados en Vercel y funcionan de forma independiente de los servidores locales.