
# Formularios e interacción de EduCampus

## Formularios implementados

- Alumnos.
- Profesores.
- Asignaturas.
- Matrículas.
- Eventos académicos.
- Registro de administradores.
- Generación de invitaciones.
- Activación de cuentas.
- Inicio de sesión.

## Validación de datos

Los formularios comprueban los campos obligatorios y los formatos de los datos. El backend realiza validaciones adicionales antes de guardar la información.

El alta y edición de alumnos incluyen el correo electrónico de contacto, igual que las fichas de profesores. Se valida y guarda en el backend; el diálogo de invitación lo muestra automáticamente. Si una ficha antigua de alumno no tiene correo, puede completarse al invitar. En cuentas activadas, editar el contacto no cambia el identificador de inicio de sesión.

El administrador puede copiar un enlace manual o solicitar el envío real si está autorizado. El formulario de activación solicita y confirma la contraseña (15 a 128 caracteres); el enlace caduca en 24 horas y solo se utiliza una vez.

## Interacción con el usuario

- Ventanas modales para gestionar registros.
- Mensajes de error y confirmación.
- Confirmación antes de eliminar registros.
- Opción para mostrar y ocultar contraseñas.
- Reacciones de la mascota Einstein.

## Gestión de datos

Los formularios realizan peticiones asíncronas a la API REST y almacenan los datos en PostgreSQL mediante Neon.
