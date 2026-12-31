
# 🎓 Manual de funcionamiento de EduCampus

Este documento presenta las principales funcionalidades de EduCampus mediante capturas reales de la aplicación y una breve explicación de cada pantalla.

## 1. Pantalla de bienvenida

Permite seleccionar uno de los tres perfiles disponibles: administrador, profesor o alumno.

![Pantalla de bienvenida](images/bienvenida.png)

## 2. Inicio de sesión

El usuario accede mediante su correo electrónico y contraseña. El sistema valida sus credenciales y establece una sesión autenticada.

![Inicio de sesión](images/login.png)

## 3. Panel del administrador

Muestra estadísticas generales del espacio académico y permite acceder a los diferentes módulos de gestión.

![Panel del administrador](images/administrador.png)

## 4. Gestión de alumnos

Permite registrar, consultar, modificar, eliminar y buscar alumnos, además de comprobar si sus cuentas están activadas. El alta y la edición incluyen el correo electrónico de contacto. Si la cuenta está activada, cambiar ese correo no modifica el correo de inicio de sesión.

![Gestión de alumnos](images/gestion-alumnos.png)

## 5. Gestión de profesores

Permite administrar los datos del profesorado, sus especialidades, estados y cuentas de acceso.

![Gestión de profesores](images/gestion-profesores.png)

## 6. Gestión de asignaturas

El administrador puede registrar asignaturas y asociarlas a un profesor.

![Gestión de asignaturas](images/asignaturas.png)

### Edición de asignaturas

Mediante un formulario modal se pueden modificar los datos de una asignatura existente.

![Edición de asignaturas](images/editar-asignatura.png)

### Confirmación de eliminación

El sistema solicita una confirmación antes de eliminar un registro, evitando eliminaciones accidentales.

![Confirmación de eliminación](images/eliminar-asignatura.png)

## 7. Gestión de matrículas

Las matrículas permiten relacionar alumnos con asignaturas y gestionar su estado académico.

![Gestión de matrículas](images/matriculas.png)

## 8. Generación de invitaciones

El administrador genera un enlace temporal para que un alumno o profesor pueda activar su cuenta. El correo de la ficha se rellena automáticamente; en alumnos antiguos sin correo puede completarse en este paso. Puede copiar el enlace y compartirlo de forma privada o, si está autorizado, seleccionar el envío por EmailJS. El enlace muestra su fecha de caducidad (24 horas) y es de un solo uso.

Por seguridad, el enlace privado se ha ocultado en la captura.

![Generación de invitaciones](images/invitacion.png)

## 9. Activación de cuentas

El usuario establece y confirma su contraseña mediante el enlace de invitación recibido.

![Formulario de activación](images/activacion-formulario.png)

Una vez completado el proceso, la cuenta queda vinculada a su ficha académica.

![Activación correcta](images/activacion.png)

## 10. Panel del profesor

El profesor puede consultar su perfil, alumnos asignados, asignaturas, matrículas y calendario académico.

![Panel del profesor](images/profesor.png)

## 11. Panel del alumno

El alumno dispone de un espacio personalizado para consultar su información académica.

![Panel del alumno](images/alumno.png)

### Consulta de asignaturas

El alumno únicamente puede consultar las asignaturas relacionadas con sus matrículas.

![Mis asignaturas](images/mis-asignaturas.png)

## 12. Calendario académico

El calendario permite visualizar eventos académicos mediante vistas mensuales, semanales y diarias.

![Calendario académico](images/calendario.png)

## 13. Base de datos PostgreSQL

EduCampus utiliza PostgreSQL alojado en Neon Database como sistema de persistencia externa.

La información se organiza mediante tablas relacionadas y se conserva después de cerrar la aplicación o reiniciar el servidor.

![Tablas de PostgreSQL en Neon](images/neon-tablas.png)

Los hashes de invitaciones y los correos electrónicos se han ocultado en la captura.

## 14. Seguridad y control de permisos

El backend verifica los permisos de cada usuario independientemente de las restricciones de la interfaz.

### Permisos del alumno

El alumno no puede consultar fichas ajenas ni crear registros académicos.

![Permisos del alumno](images/permisos-alumno.png)

### Permisos del profesor

El profesor puede consultar sus alumnos asignados, pero no alumnos ajenos ni generar invitaciones.

![Permisos del profesor](images/permisos-profesor.png)

### Registro restringido

Los profesores y alumnos deben activar sus cuentas mediante invitaciones.

![Registro restringido](images/registro-restringido.png)

### Aislamiento entre administradores

Cada administrador dispone de un espacio académico independiente, sin acceso a los registros privados de otros administradores.

![Aislamiento de datos](images/aislamiento.png)

## 15. Pruebas automatizadas

El backend ha sido sometido a 37 pruebas automatizadas.

| Resultado | Cantidad |
|---|---:|
| Pruebas ejecutadas | 37 |
| Pruebas superadas | 37 |
| Pruebas fallidas | 0 |

Las pruebas verifican operaciones académicas, aislamiento de consultas, políticas de origen, cabeceras de seguridad y gestión de errores.

![Resultado de las pruebas (captura anterior, 31 pruebas)](images/pruebas.png)

La ejecución final del 31/12/2026 incluyó seis pruebas adicionales de correo de alumnos. Se verificó también en el dominio público el registro con correo, el autocompletado de la invitación y la edición de una ficha existente. Consultar [validación final](validacion-final.md).

## 16. Mascota interactiva

![Einstein, mascota de EduCampus](../frontend/public/einstein.png)

Einstein aporta identidad visual a EduCampus mediante sus animaciones y reacciones durante la interacción con el usuario.

## 17. Documentación técnica

- [Base de datos y relaciones](database.md)
- [API REST](api.md)
- [Roles y permisos](roles-permisos.md)
- [Seguridad](seguridad.md)
- [Pruebas](testing.md)
- [Despliegue](deployment.md)
- [Validación final](validacion-final.md)

---

Las capturas corresponden a pruebas reales realizadas durante distintas etapas del desarrollo con datos ficticios.

**Autora:** Melisa Estefania Burgos López

**Proyecto:** EduCampus — Actividad 5

**Corner Estudios — 2026**
