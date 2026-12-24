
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

## Conclusión

Las pruebas manuales realizadas confirman el funcionamiento de las funcionalidades desarrolladas en el entorno local.

Queda pendiente la validación de la nueva versión en producción.
