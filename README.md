# EduCampus

Sistema de gestión académica fullstack desarrollado como parte de la Actividad 5 del Bootcamp de Corner Estudios.

## Tecnologías

### Frontend

[![Frontend](https://skillicons.dev/icons?i=react,ts,vite,tailwind)](https://skillicons.dev)

### Backend

[![Backend](https://skillicons.dev/icons?i=nodejs,express,js)](https://skillicons.dev)

### Herramientas y despliegue

[![Herramientas](https://skillicons.dev/icons?i=git,github,vercel,vscode)](https://skillicons.dev)

## Funcionalidades

- Gestión de alumnos mediante operaciones CRUD.
- Búsqueda y filtrado de alumnos.
- Formularios con validación.
- Navegación con React Router.
- Gestión de estados mediante Context API.
- Comunicación asíncrona con una API REST.
## Despliegue en producción

- **Frontend:** [EduCampus](https://educampus-frontend.vercel.app)
- **Backend:** https://educampus-virid.vercel.app

### API REST

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/v1/health` | Estado de la API |
| GET | `/api/v1/alumnos` | Listar alumnos |
| GET | `/api/v1/alumnos/:id` | Consultar un alumno |
| POST | `/api/v1/alumnos` | Registrar un alumno |
| PUT | `/api/v1/alumnos/:id` | Modificar un alumno |
| DELETE | `/api/v1/alumnos/:id` | Eliminar un alumno |

### Consultas directas

- [Estado de la API](https://educampus-virid.vercel.app/api/v1/health)
- [Listado de alumnos](https://educampus-virid.vercel.app/api/v1/alumnos)
- [Consultar alumno con ID 1](https://educampus-virid.vercel.app/api/v1/alumnos/1)
- [Alumno inexistente - Error 404](https://educampus-virid.vercel.app/api/v1/alumnos/999)

## Instalación local

Clonar el repositorio:

```bash
git clone https://github.com/melisaburgos/educampus.git
cd educampus
```

Iniciar el backend:

```bash
cd backend
npm ci
npm run dev
```

Iniciar el frontend desde otra terminal:

```bash
cd frontend
npm ci
cp .env.example .env.local
npm run dev
```

## Organización y documentación

El proyecto se desarrolla mediante metodología Agile y Kanban, utilizando ramas, issues y pull requests.

- [Tablero Kanban - Trello](https://trello.com/b/Z4Ka89Nf/educampus)
- [Documentación técnica](./docs)
- [Documentación de la API](./docs/api.md)

## Estado del proyecto

En desarrollo. Actualmente los datos se almacenan en memoria, pendiente de la integración de una base de datos.

## Autora

Melisa Estefania Burgos López