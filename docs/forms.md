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

La función registrarAlumno añade el alumno al estado
global mediante Context API, limpia el buscador
y cierra el formulario.

Actualmente los datos se mantienen en memoria.
Posteriormente se conectarán con la API REST.