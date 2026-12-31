
# Pruebas y validación de EduCampus

## Pruebas funcionales en local

| Prueba | Resultado |
|---|---|
| CRUD de alumnos | Correcto |
| CRUD de profesores | Correcto |
| CRUD de asignaturas | Correcto |
| CRUD de matrículas | Correcto |
| Gestión del calendario | Correcto |
| Validación de formularios | Correcto |
| Control de matrículas duplicadas | Correcto |
| Persistencia en Neon | Correcto |
| Estadísticas del panel de inicio | Correcto |
| Registro e inicio de sesión | Correcto |
| Cierre de sesión | Correcto |
| Mostrar y ocultar contraseña | Correcto |
| Protección de la API sin sesión | Correcto |
| Animaciones de Einstein | Correcto |

## Validación del código

```bash
npm --prefix frontend run build
npm --prefix frontend run lint
```

Ambos comandos finalizaron sin errores en las comprobaciones anteriores. La compilación se repitió correctamente el 31/12/2026; no se presenta una nueva ejecución de lint en esa fecha.

## Pruebas automáticas de aislamiento

`npm --prefix backend test` comprueba los controladores y las consultas con un pool simulado, sin conectarse a Neon.

El 31/12/2026: **37 pruebas ejecutadas y superadas, 0 fallos, 0 omitidas**. Las seis pruebas nuevas comprueban normalización y formato del correo, edición sin modificar propietario ni perder correo omitido, visibilidad limitada al administrador y alumno propio, invitación con correo guardado, recuperación de fichas antiguas y rechazo de activación si cambia el correo.

## Aislamiento por cuenta

Se ha comprobado manualmente en local con dos cuentas: cada una conserva sus propios registros y puede utilizar los CRUD. Las siguientes son comprobaciones adicionales de la API:

1. Iniciar sesión con dos cuentas distintas, una en incógnito.
2. Crear un registro en cada módulo con la primera cuenta.
3. Comprobar que la segunda cuenta no ve esos registros ni sus estadísticas.
4. Crear, editar y eliminar registros propios con la segunda cuenta.
5. Intentar consultar, editar o eliminar un ID ajeno mediante la API: debe responder 404.
6. Intentar crear una matrícula o asignatura con IDs relacionados ajenos: debe rechazarse.
7. Crear el mismo código de asignatura o correo de profesor en ambas cuentas: debe permitirse; dentro de una cuenta debe rechazarse el duplicado.
8. Cerrar y abrir sesión: deben recuperarse los registros de la cuenta correspondiente.

## Protección del origen

Las pruebas automáticas verifican que las peticiones de modificación solo se aceptan desde el origen configurado.

## Conclusión

Las pruebas manuales del 31/12/2026 confirmaron en Vercel el acceso de administrador, alumno y profesor, las invitaciones reales, los perfiles y datos vinculados, el aislamiento de un segundo administrador, el bloqueo de correo no autorizado, la invitación manual y el rechazo de reutilización del token. La última mejora se comprobó con un alta de alumno y autocompletado del correo al invitar, tanto en local como en producción, y la edición de una ficha existente en producción.

La versión de la Actividad 5 queda publicada y validada en los casos descritos. Las pruebas adicionales de autorización cruzada por ID y de integración completa siguen siendo recomendaciones de ampliación, no resultados verificados.
