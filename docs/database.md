
# Base de datos de EduCampus

## Tecnología

PostgreSQL alojado en Neon Database.

## Tablas

| Tabla | Función |
|---|---|
| alumnos | Información de los alumnos. |
| profesores | Información del profesorado. |
| asignaturas | Asignaturas y profesores asignados. |
| matriculas | Relación entre alumnos y asignaturas. |
| eventos_calendario | Eventos académicos. |
| usuarios | Cuentas de acceso a la aplicación. |
| sesiones | Persistencia de sesiones. |

## Espacios independientes

Las cinco tablas académicas tienen una columna `usuario_id` que referencia a `usuarios.id`. Las cuentas nuevas empiezan sin registros. No se comparten datos privados entre cuentas.

Para una base ya creada, ejecutar [aislamiento-usuarios.sql](../backend/sql/aislamiento-usuarios.sql) en Neon antes de arrancar la API. La migración conserva y asigna los registros sin propietario a la cuenta original indicada en el script. Si la primera fase ya se ejecutó, completa las restricciones sin repetir los cambios. La columna histórica `rol` se conserva por compatibilidad con el esquema, pero no concede permisos.

## Relaciones

```mermaid
erDiagram
    USUARIOS ||--o{ ALUMNOS : posee
    USUARIOS ||--o{ PROFESORES : posee
    USUARIOS ||--o{ ASIGNATURAS : posee
    USUARIOS ||--o{ MATRICULAS : posee
    USUARIOS ||--o{ EVENTOS_CALENDARIO : posee
    PROFESORES ||--o{ ASIGNATURAS : imparte
    ALUMNOS ||--o{ MATRICULAS : realiza
    ASIGNATURAS ||--o{ MATRICULAS : contiene
```

## Integridad de los datos

- Claves primarias y foráneas.
- Control de matrículas duplicadas.
- Códigos de asignatura y correos de profesores únicos dentro de cada cuenta.
- Claves foráneas compuestas para impedir relaciones entre registros de cuentas distintas.
- Restricciones de eliminación de registros relacionados.
- Contraseñas almacenadas mediante hash Argon2.
- Conexión configurada mediante variables de entorno.

## Persistencia

Los datos se conservan después de reiniciar el servidor y recargar la aplicación, sin utilizar LocalStorage.
