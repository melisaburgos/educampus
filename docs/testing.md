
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

Ambos comandos finalizaron sin errores.

## Pruebas automáticas de aislamiento

`npm --prefix backend test` comprueba los controladores y las consultas con un pool simulado, sin conectarse a Neon.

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

Las pruebas manuales realizadas confirman el funcionamiento de las funcionalidades desarrolladas en el entorno local.

Queda pendiente la validación de la nueva versión en producción.
