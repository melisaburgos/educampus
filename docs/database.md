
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

## Relaciones

```mermaid
erDiagram
    PROFESORES ||--o{ ASIGNATURAS : imparte
    ALUMNOS ||--o{ MATRICULAS : realiza
    ASIGNATURAS ||--o{ MATRICULAS : contiene
```

## Integridad de los datos

- Claves primarias y foráneas.
- Control de matrículas duplicadas.
- Restricciones de eliminación de registros relacionados.
- Contraseñas almacenadas mediante hash Argon2.
- Conexión configurada mediante variables de entorno.

## Persistencia

Los datos se conservan después de reiniciar el servidor y recargar la aplicación, sin utilizar LocalStorage.
