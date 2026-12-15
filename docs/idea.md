# EduCampus: idea del proyecto

## 1. Descripción de la idea del proyecto

La idea de este proyecto nace de aprovechar los conocimientos y el trabajo realizado durante la actividad 4, orientándolos hacia el desarrollo de una aplicación web funcional y con una utilidad real.

Para ello, he elegido desarrollar **EduCampus**, una plataforma de gestión académica enfocada principalmente en dos tipos de usuarios: los alumnos y el personal administrativo de los centros educativos.

Por una parte, la aplicación permitirá al personal administrativo gestionar alumnos, profesores, matrículas, asignaturas y el calendario académico desde un mismo lugar.

Por otra parte, los alumnos podrán consultar de manera autónoma el estado de sus matrículas, las asignaturas en las que están inscritos, los profesores que les han sido asignados, las fechas académicas y el estado de sus trámites.

La finalidad de EduCampus es ofrecer una alternativa más dinámica, ágil y accesible a los procesos tradicionales de gestión académica, reduciendo las largas filas y los tiempos de espera que se producen al solicitar información en las oficinas administrativas.

Con esta propuesta, se pretende mejorar la experiencia de los alumnos y, al mismo tiempo, reducir la carga de trabajo del personal administrativo, facilitando una gestión más eficiente y organizada.

## 2. Descripción de la aplicación

EduCampus será una aplicación web de gestión académica que contará con una interfaz intuitiva, dinámica y fácil de utilizar, adaptada a diferentes dispositivos, como ordenadores, tablets y teléfonos móviles.

La aplicación estará organizada en dos áreas principales:

### Área de administración

Permitirá al personal administrativo registrar, consultar, modificar y gestionar la información relacionada con los alumnos, profesores, asignaturas y matrículas. También permitirá controlar el estado de las matrículas, gestionar altas y bajas y actualizar el calendario académico.

### Área del alumno

Permitirá a los estudiantes consultar su información académica, comprobar si están matriculados, conocer las asignaturas y los profesores que les han sido asignados, consultar el calendario académico y realizar un seguimiento del estado de sus trámites.

Toda la información estará centralizada en una misma plataforma, facilitando su actualización y consulta. Cada usuario tendrá acceso a las funcionalidades correspondientes a su perfil.

## 3. Problema que intenta resolver

Actualmente, muchos alumnos tienen que acudir presencialmente a las oficinas administrativas de sus centros educativos para consultar información sobre sus matrículas, asignaturas, profesores asignados o el estado de sus trámites. Esto puede generar largas filas, tiempos de espera y desplazamientos innecesarios.

Por otro lado, el personal administrativo debe atender numerosas consultas, muchas de ellas repetitivas, lo que aumenta su carga de trabajo y puede retrasar otras gestiones importantes.

EduCampus pretende resolver estas dificultades mediante la digitalización y centralización de la información académica, permitiendo que los alumnos puedan realizar sus consultas desde cualquier lugar y sin depender del horario de atención de las oficinas administrativas.

De esta manera, se busca reducir los tiempos de espera, mejorar el acceso a la información y facilitar el trabajo del personal administrativo, consiguiendo una gestión académica más eficiente, organizada y accesible.

## 4. Usuario objetivo

EduCampus está dirigido principalmente a dos tipos de usuarios dentro de los centros educativos:

### Alumnos

Estudiantes que necesitan consultar información relacionada con sus matrículas, asignaturas, profesores asignados, calendario académico y estado de sus trámites. La aplicación les permitirá acceder a esta información de manera autónoma, rápida y sencilla, sin necesidad de acudir presencialmente a las oficinas administrativas.

### Personal administrativo

Profesionales encargados de gestionar y actualizar la información académica de los centros educativos. EduCampus les permitirá centralizar los datos, organizar las matrículas, gestionar las altas y bajas de alumnos y reducir la cantidad de consultas presenciales.

La aplicación estará diseñada teniendo en cuenta las necesidades de ambos usuarios, ofreciendo una interfaz intuitiva y accesible, independientemente de sus conocimientos tecnológicos.

## 5. Almacenamiento y gestión de datos

EduCampus contará con un sistema de almacenamiento persistente que permitirá guardar, consultar, modificar y actualizar la información académica de forma centralizada.

Los principales datos que se gestionarán serán:

- **Alumnos:** datos personales, información académica y estado de alta o baja.
- **Profesores:** datos personales y asignaturas asignadas.
- **Asignaturas:** nombre, descripción y profesor responsable.
- **Matrículas:** alumno, asignaturas matriculadas, fecha y estado de la matrícula (activa, pendiente o cancelada).
- **Calendario académico:** fechas de exámenes, periodos de matriculación y eventos académicos.
- **Trámites:** solicitudes realizadas por los alumnos y estado de cada gestión.

La comunicación entre la interfaz de usuario y el servidor se realizará mediante una API REST, utilizando peticiones asíncronas que permitirán consultar y actualizar la información sin necesidad de recargar toda la página.

Los datos se almacenarán en una base de datos, garantizando su persistencia incluso después de cerrar la aplicación o acceder desde otro dispositivo.

También se tendrán en cuenta la seguridad y la privacidad de la información. El personal administrativo podrá gestionar los datos, mientras que los alumnos únicamente podrán consultar su propia información académica y aquella de carácter general que les corresponda.

## 6. Funcionalidades principales

EduCampus contará con diferentes funcionalidades destinadas a facilitar la gestión académica y el acceso a la información. Estas estarán organizadas según los dos perfiles de usuario de la aplicación.

### Área de administración

- **Panel principal (Dashboard):** Visualizar un resumen de los alumnos, profesores, matrículas y sus diferentes estados.
- **Gestión de alumnos:** Registrar, consultar y modificar los datos de los alumnos, así como gestionar sus altas y bajas.
- **Gestión de profesores:** Registrar y actualizar la información de los profesores y asignarles las asignaturas correspondientes.
- **Gestión de asignaturas:** Crear, modificar y consultar las asignaturas disponibles.
- **Gestión de matrículas:** Registrar matrículas y actualizar su estado (activa, pendiente o cancelada).
- **Gestión del calendario académico:** Incorporar y actualizar fechas de exámenes, periodos de matriculación y eventos académicos.
- **Gestión de trámites:** Consultar y actualizar el estado de las solicitudes de los alumnos.

### Área del alumno

- **Consulta de información personal y académica.**
- **Consulta del estado de su matrícula.**
- **Consulta de las asignaturas matriculadas.**
- **Consulta de los profesores asignados.**
- **Acceso al calendario académico.**
- **Seguimiento del estado de sus trámites.**

### Funcionalidades generales

- Inicio de sesión y acceso diferenciado según el perfil del usuario.
- Sistema de búsqueda y filtrado de información.
- Almacenamiento persistente de los datos.
- Actualización dinámica de la información mediante peticiones asíncronas.
- Diseño responsive, adaptado a ordenadores, tablets y teléfonos móviles.
- Validación de datos y gestión de errores.

Estas funcionalidades permitirán ofrecer una aplicación organizada, accesible y eficiente, adaptada a las necesidades de los alumnos y del personal administrativo.

## 7. Funcionalidades opcionales

Además de las funcionalidades principales, EduCampus podrá incorporar otras características que permitan mejorar la experiencia de los usuarios y ampliar las posibilidades de la aplicación.

- **Gestión de calificaciones:** Permitir a los alumnos consultar sus notas y resultados académicos.
- **Control de asistencia:** Registrar y consultar las faltas de asistencia de los alumnos.
- **Notificaciones y avisos:** Informar sobre cambios en las matrículas, fechas de exámenes, eventos académicos y resolución de trámites.
- **Consulta de horarios:** Permitir a los alumnos visualizar sus horarios de clase y los profesores correspondientes.
- **Generación de informes:** Facilitar al personal administrativo la creación y descarga de informes académicos en formato PDF.
- **Descarga de justificantes:** Permitir a los alumnos obtener justificantes de matrícula y otros documentos académicos.
- **Estadísticas avanzadas:** Visualizar mediante gráficos la información relacionada con las matrículas, altas, bajas y rendimiento académico.
- **Modo claro y oscuro:** Permitir al usuario personalizar la apariencia de la aplicación.

Estas funcionalidades no serán imprescindibles para el funcionamiento inicial de EduCampus, pero podrán incorporarse progresivamente dependiendo del tiempo disponible y de las necesidades que se identifiquen durante el desarrollo.

## 8. Posibles mejoras futuras

EduCampus se plantea como una aplicación que podrá evolucionar y adaptarse a las nuevas necesidades de los centros educativos. Una vez desarrolladas y consolidadas las funcionalidades iniciales, se podrán incorporar las siguientes mejoras:

- **Acceso para profesores:** Crear un perfil independiente que permita gestionar calificaciones, asistencia y consultar los alumnos de sus asignaturas.
- **Solicitud de trámites online:** Permitir que los alumnos inicien trámites administrativos directamente desde la aplicación.
- **Comunicación interna:** Incorporar un sistema de mensajería entre alumnos, profesores y personal administrativo.
- **Gestión de citas:** Permitir que los alumnos soliciten citas con administración cuando sea necesario realizar una gestión presencial.
- **Asistente virtual con inteligencia artificial:** Resolver preguntas frecuentes relacionadas con matrículas, asignaturas y trámites administrativos.
- **Aplicación móvil:** Desarrollar una versión específica para dispositivos Android e iOS.
- **Gestión de múltiples centros educativos:** Adaptar la plataforma para que pueda ser utilizada por diferentes instituciones.
- **Integración con otras plataformas educativas:** Facilitar el intercambio de información con otros sistemas de gestión académica.

Estas mejoras permitirán que EduCampus evolucione hacia una plataforma de gestión académica más completa, manteniendo su objetivo principal de reducir los tiempos de espera, facilitar el acceso a la información y mejorar la calidad de la atención a los alumnos.

## 9. Repositorio de GitHub

Para el desarrollo de EduCampus, he creado un repositorio en GitHub que permitirá almacenar el código fuente, gestionar las distintas versiones de la aplicación y documentar todo el proceso de desarrollo.

La organización del proyecto se realizará mediante las siguientes herramientas:

- **GitHub Issues:** Registro y seguimiento de las tareas y requisitos del proyecto.
- **GitHub Projects:** Organización y seguimiento del progreso del desarrollo.
- **Ramas (branches):** Desarrollo de funcionalidades de forma independiente.
- **Commits:** Registro de los cambios realizados durante el desarrollo.
- **Pull Requests:** Revisión e integración de los cambios.
- **Trello:** Planificación y seguimiento visual de las tareas mediante la metodología Kanban.
- **Documentación:** Almacenamiento de la investigación, las decisiones técnicas y la evolución del proyecto dentro de la carpeta `docs`.

### Enlaces del proyecto

- **Repositorio de GitHub:** [EduCampus](https://github.com/melisaburgos/educampus)
- **Tablero de Trello:** [EduCampus - Tablero Kanban](https://trello.com/b/Z4Ka89Nf/educampus)
