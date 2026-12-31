# Organización y gestión del proyecto EduCampus

## 1. Metodología de trabajo

Para el desarrollo de EduCampus he elegido la metodología Kanban,
ya que me permite organizar las tareas de forma visual, controlar
el progreso del proyecto y adaptar la planificación según las
necesidades que surjan durante el desarrollo.

## 2. Organización mediante Trello

He creado un tablero público en Trello para gestionar y realizar
el seguimiento de las diferentes actividades del proyecto.

El tablero está dividido en cinco columnas:

- **Backlog:** tareas pendientes de planificación.
- **Todo:** tareas preparadas para comenzar.
- **In Progress:** tareas que se están realizando.
- **Review:** tareas pendientes de revisión.
- **Done:** tareas finalizadas y comprobadas.

Inicialmente he creado seis tarjetas y, a medida que avance
en el desarrollo, iré incorporando las restantes.

Cada tarjeta contiene:

- Título de la actividad.
- Descripción de los objetivos.
- Checklist de subtareas.
- Responsable de la actividad.
- Etiqueta identificativa.
- Enlace a la Issue correspondiente de GitHub.

## 3. Organización mediante GitHub

He creado un repositorio público en GitHub para almacenar
el código fuente y la documentación de EduCampus.

También he creado 17 Issues correspondientes a las actividades
del proyecto y un tablero en GitHub Projects para realizar
el seguimiento de las mismas.

## 4. Control de versiones

Utilizo Git para gestionar las diferentes versiones del proyecto
y Visual Studio Code como entorno de desarrollo.

Durante el desarrollo utilizaré:

- **Branches:** para trabajar en funcionalidades independientes.
- **Commits:** para registrar los cambios realizados.
- **Push:** para subir los cambios al repositorio remoto.
- **Pull Requests:** para revisar e integrar los cambios.
- **Merge:** para incorporar los cambios a la rama principal.

## 5. Seguimiento del trabajo

A medida que vaya completando las subtareas, marcaré las
casillas correspondientes en Trello y GitHub.

Una vez terminada una actividad, revisaré que cumpla todos
los objetivos establecidos antes de cerrar su Issue y mover
la tarjeta a la columna Done.

## 6. Herramientas utilizadas

| Herramienta | Finalidad |
|-------------|-----------|
| Trello | Planificación y seguimiento mediante Kanban. |
| GitHub | Almacenamiento del código y documentación. |
| GitHub Issues | Gestión de tareas y requisitos. |
| GitHub Projects | Seguimiento del desarrollo. |
| Git | Control de versiones. |
| Visual Studio Code | Entorno de desarrollo. |
| Markdown | Elaboración de documentación técnica. |

## 7. Enlaces del proyecto

- [Repositorio de GitHub](https://github.com/melisaburgos/educampus)
- [Tablero Kanban de Trello](https://trello.com/b/Z4Ka89Nf/educampus)

## 8. Cierre técnico de la Actividad 5 — 31/12/2026

Las mejoras de roles, permisos e invitaciones se integraron mediante el [PR #34](https://github.com/melisaburgos/educampus/pull/34). El correo de alumnos se completó en la rama `feature/email-alumnos` y se integró mediante el [PR #35](https://github.com/melisaburgos/educampus/pull/35). Se aplicó la migración en Neon, se superaron 37 pruebas del backend, se compiló el frontend y se verificó el resultado en Vercel. Consultar [validación final](validacion-final.md).
