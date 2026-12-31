
# 🗄️ Base de datos de EduCampus

## 1. Tecnología

EduCampus utiliza PostgreSQL alojado en Neon Database como sistema de persistencia externa.

La conexión se realiza desde el backend mediante variables de entorno, evitando exponer las credenciales de acceso en el código fuente.

## 2. Tablas de la base de datos

| Tabla | Función |
|---|---|
| `usuarios` | Cuentas de acceso a la aplicación. |
| `alumnos` | Fichas académicas de los alumnos. |
| `profesores` | Información del profesorado. |
| `asignaturas` | Asignaturas y profesores asignados. |
| `matriculas` | Relación entre alumnos y asignaturas. |
| `eventos_calendario` | Eventos académicos. |
| `sesiones` | Persistencia de sesiones de usuario. |
| `invitaciones_activacion` | Gestión de invitaciones para activar cuentas. |

![Base de datos PostgreSQL en Neon](images/neon-tablas.png)

## 3. Diagrama entidad-relación

El siguiente diagrama representa las relaciones entre las principales entidades de EduCampus.

```mermaid
erDiagram
    USUARIOS ||--o{ ALUMNOS : posee
    USUARIOS ||--o{ PROFESORES : posee
    USUARIOS ||--o{ ASIGNATURAS : posee
    USUARIOS ||--o{ MATRICULAS : posee
    USUARIOS ||--o{ EVENTOS_CALENDARIO : posee
    USUARIOS ||--o{ INVITACIONES_ACTIVACION : genera

    USUARIOS o|--o{ ALUMNOS : cuenta_vinculada
    USUARIOS o|--o{ PROFESORES : cuenta_vinculada

    PROFESORES o|--o{ ASIGNATURAS : imparte
    ALUMNOS ||--o{ MATRICULAS : realiza
    ASIGNATURAS ||--o{ MATRICULAS : contiene

    ALUMNOS o|--o{ INVITACIONES_ACTIVACION : recibe
    PROFESORES o|--o{ INVITACIONES_ACTIVACION : recibe

    USUARIOS {
        int id PK
        text email UK
    }

    ALUMNOS {
        int id PK
        int usuario_id FK
        int cuenta_id FK
        text email
    }

    PROFESORES {
        int id PK
        int usuario_id FK
        int cuenta_id FK
    }

    ASIGNATURAS {
        int id PK
        int usuario_id FK
        int profesor_id FK
    }

    MATRICULAS {
        int id PK
        int usuario_id FK
        int alumno_id FK
        int asignatura_id FK
    }

    EVENTOS_CALENDARIO {
        int id PK
        int usuario_id FK
    }

    INVITACIONES_ACTIVACION {
        int id PK
        int usuario_id FK
        int alumno_id FK
        int profesor_id FK
        text token_hash UK
    }

    SESIONES {
        string sid PK
    }
```

El diagrama es una representación simplificada de las claves y relaciones principales. No incluye todos los atributos ni los índices adicionales de las tablas.

La tabla `sesiones` no tiene una clave foránea directa con `usuarios`.

## 4. Relaciones principales

| Relación | Descripción |
|---|---|
| Usuario - Alumno | El administrador gestiona sus fichas de alumnos. |
| Usuario - Profesor | El administrador gestiona sus fichas de profesores. |
| Profesor - Asignatura | Un profesor puede impartir varias asignaturas. |
| Alumno - Matrícula | Un alumno puede tener varias matrículas. |
| Asignatura - Matrícula | Una asignatura puede tener varios alumnos matriculados. |
| Usuario - Evento | Los eventos se asocian a un usuario. |
| Usuario - Invitación | El administrador puede generar invitaciones. |
| Alumno o profesor - Invitación | La invitación permite activar una cuenta vinculada a una ficha académica. |

La relación entre alumnos y asignaturas es de muchos a muchos y se resuelve mediante la tabla intermedia `matriculas`.

## 5. Aislamiento de datos

Las cinco tablas académicas incorporan la columna `usuario_id`, que referencia a `usuarios.id`.

Este modelo permite mantener espacios académicos independientes y restringir el acceso a registros ajenos.

Las tablas `alumnos` y `profesores` incorporan además la columna `cuenta_id`, que permite vincular una ficha académica con su correspondiente cuenta de acceso.

## 6. Integridad referencial

La base de datos incorpora mecanismos para mantener la coherencia de la información:

- Claves primarias para identificar los registros.
- Claves foráneas para relacionar las entidades.
- Claves foráneas compuestas para impedir relaciones entre registros pertenecientes a administradores diferentes.
- Restricción de matrículas duplicadas mediante la combinación de `alumno_id` y `asignatura_id`.
- Correo electrónico único en la tabla `usuarios`.
- Hash de invitación único en `invitaciones_activacion`.
- Eliminación en cascada de invitaciones cuando se elimina su ficha académica.
- Desvinculación del profesor de una asignatura mediante `ON DELETE SET NULL`.

## 7. Seguridad

- Contraseñas almacenadas mediante hash Argon2.
- Persistencia de sesiones en PostgreSQL.
- Control de acceso basado en roles.
- Invitaciones temporales para activar cuentas.
- Almacenamiento del hash del token de invitación.
- Separación de los espacios académicos.
- Credenciales de conexión mediante variables de entorno.

## 8. Migraciones SQL

Los scripts de actualización del esquema se encuentran en `backend/sql/`.

| Script | Finalidad |
|---|---|
| [aislamiento-usuarios.sql](../backend/sql/aislamiento-usuarios.sql) | Separación de los espacios académicos. |
| [roles-permisos.sql](../backend/sql/roles-permisos.sql) | Adaptación del esquema a los roles de usuario. |
| [invitaciones-activacion.sql](../backend/sql/invitaciones-activacion.sql) | Activación de cuentas mediante invitaciones. |
| [email-alumnos.sql](../backend/sql/email-alumnos.sql) | Correo de contacto de alumnos y recuperación desde cuentas vinculadas. |

Las migraciones deben aplicarse sobre una base de datos compatible, respetando sus dependencias y comprobando previamente cuáles están instaladas.

## 9. Validación del esquema

En una comprobación anterior a la última migración de correo se consultaron directamente en Neon las siguientes restricciones del esquema PostgreSQL:

| Elemento | Resultado |
|---|---:|
| Tablas | 8 |
| Claves primarias | 8 |
| Claves foráneas | 16 |
| Restricciones UNIQUE | 3 |
| Total de restricciones consultadas | 27 |

## 10. Persistencia

Los datos académicos se conservan después de reiniciar el servidor, cerrar el navegador o recargar la aplicación, sin utilizar LocalStorage como sistema de persistencia académica.

## Documentación relacionada

- [Manual de funcionamiento](funcionamiento.md)
- [Roles y permisos](roles-permisos.md)
- [Seguridad](seguridad.md)
- [API REST](api.md)
- [Pruebas automatizadas](testing.md)


## Correo de contacto de alumnos

El 31/12/2026 se aplicó la migración en la rama de pruebas `roles-permisos` de Neon (5 fichas actualizadas) y en `production` (2 fichas actualizadas), con ejecución correcta. La migración `backend/sql/email-alumnos.sql` añade el correo de la ficha sin modificar propietarios, matrículas, contraseñas ni cuentas. Recupera el email de la cuenta vinculada cuando existe y deja sin correo las fichas antiguas no vinculadas.

El formulario requiere un email válido para altas y ediciones. La API admite solicitudes antiguas sin ese campo para mantener compatibilidad; en una actualización, omitirlo conserva el valor existente. Si una ficha antigua no tiene correo, puede completarse al generar una invitación. Las invitaciones nuevas utilizan el email de la ficha y las pendientes no pueden activarse si su correo ya no coincide con el de la ficha. El administrador y el propio alumno pueden consultar el correo; no se añade a la respuesta para profesores. Editar el correo de contacto no modifica el identificador de acceso de una cuenta ya activada.
