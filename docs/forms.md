# Formularios e interacción de EduCampus

## 1. Formularios controlados

El componente AlumnoForm utiliza useState para
gestionar los campos nombre, apellidos, estudios
y estado del alumno.

## 2. Validación

Se comprueba que los campos obligatorios no estén
vacíos y se utiliza trim() para eliminar espacios
innecesarios.

## 3. Mensajes al usuario

- Error: informa de los campos obligatorios sin completar.
- Confirmación: informa del registro correcto del alumno.

## 4. Gestión de datos

El formulario permite registrar y modificar alumnos mediante peticiones
asíncronas a la API REST. En la edición, los campos se inicializan con los datos del alumno seleccionado.
Durante el guardado se desactiva el botón de envío y se muestran los errores si la operación falla.
Context API mantiene sincronizados los datos entre los componentes.

Actualmente los datos se almacenan en la memoria del servidor.
