# Arquitectura de la aplicación EduCampus

## 1. Estructura de componentes principales

EduCampus estará organizado mediante una arquitectura
modular que permitirá separar las diferentes funcionalidades
de la aplicación, facilitando su desarrollo, mantenimiento
y futuras ampliaciones.

La aplicación contará con dos áreas principales, diferenciadas
según el perfil del usuario.

### Área de administración

- Panel principal (Dashboard).
- Gestión de alumnos.
- Gestión de profesores.
- Gestión de asignaturas.
- Gestión de matrículas.
- Gestión del calendario académico.
- Gestión de trámites administrativos.

### Área del alumno

- Panel personal (Dashboard).
- Consulta de datos personales y académicos.
- Consulta de profesores asignados.
- Consulta de asignaturas.
- Consulta del estado de la matrícula.
- Consulta del calendario académico.
- Seguimiento de trámites administrativos.

### Componentes generales

- Inicio de sesión.
- Cabecera de navegación (Header).
- Menú lateral (Sidebar).
- Pie de página (Footer).
- Sistema de navegación mediante React Router.

Cada área tendrá sus propias páginas y compartirá
componentes comunes para evitar la duplicación de código
y mantener una estructura coherente.

## 2. Componentes reutilizables

Para evitar la duplicación de código y facilitar el mantenimiento
de EduCampus, se desarrollarán componentes reutilizables que
podrán utilizarse en diferentes páginas de la aplicación.

Estos componentes estarán organizados dentro de la carpeta
`frontend/src/components/`.

| Componente | Funcionalidad |
|---|---|
| Header.tsx | Cabecera de navegación. |
| Sidebar.tsx | Menú lateral de navegación. |
| Footer.tsx | Pie de página. |
| Button.tsx | Botones de acción. |
| Input.tsx | Campos de entrada de datos. |
| Card.tsx | Tarjetas informativas y estadísticas. |
| DataTable.tsx | Tablas para visualizar información. |
| SearchBar.tsx | Búsqueda de información. |
| Filter.tsx | Filtrado de datos. |
| Modal.tsx | Ventanas emergentes y confirmaciones. |
| StatusBadge.tsx | Identificación visual de estados. |
| Loading.tsx | Indicador de carga. |
| Alert.tsx | Mensajes de éxito, advertencia y error. |

Estos componentes podrán utilizarse tanto en el área de
administración como en el área del alumno, dependiendo
de las necesidades y permisos de cada perfil.

La reutilización de componentes permitirá mantener un diseño
uniforme, reducir la duplicación de código y facilitar
la incorporación de nuevas funcionalidades.

## 3. Gestión del estado de la aplicación

Para gestionar el estado de EduCampus se utilizarán los
mecanismos que proporciona React, diferenciando entre
el estado local y el estado global de la aplicación.

### Estado local

Se utilizará el hook `useState` para gestionar la información
propia de cada componente, como:

- Datos introducidos en formularios.
- Filtros y búsquedas.
- Apertura y cierre de ventanas emergentes.
- Listados de alumnos, profesores y matrículas.
- Indicadores de carga.
- Mensajes de confirmación y error.

### Estado global

Se utilizará Context API para compartir información entre
los diferentes componentes de la aplicación, como:

- Usuario autenticado.
- Estado de la sesión.
- Perfil del usuario (administrador o alumno).
- Información necesaria para controlar la navegación.

Esta configuración estará organizada dentro de la carpeta
`frontend/src/context/`.

### Comunicación y actualización de datos

Se utilizará el hook `useEffect` cuando sea necesario
sincronizar los componentes con la API del backend.

Las peticiones se realizarán de forma asíncrona mediante
Fetch API, permitiendo consultar y actualizar la información
sin recargar completamente la página.

La validación de los permisos de acceso y la seguridad
de los datos se realizarán también en el backend.

Esta organización permitirá mantener una aplicación
dinámica, modular y fácil de mantener, evitando compartir
información innecesaria entre los componentes.

## 3. Gestión del estado de la aplicación

Para gestionar el estado de EduCampus se utilizarán los
mecanismos que proporciona React, diferenciando entre
el estado local y el estado global de la aplicación.

### Estado local

Se utilizará el hook `useState` para gestionar la información
propia de cada componente, como:

- Datos introducidos en formularios.
- Filtros y búsquedas.
- Apertura y cierre de ventanas emergentes.
- Listados de alumnos, profesores y matrículas.
- Indicadores de carga.
- Mensajes de confirmación y error.

### Estado global

Se utilizará Context API para compartir información entre
los diferentes componentes de la aplicación, como:

- Usuario autenticado.
- Estado de la sesión.
- Perfil del usuario (administrador o alumno).
- Información necesaria para controlar la navegación.

Esta configuración estará organizada dentro de la carpeta
`frontend/src/context/`.

### Comunicación y actualización de datos

Se utilizará el hook `useEffect` cuando sea necesario
sincronizar los componentes con la API del backend.

Las peticiones se realizarán de forma asíncrona mediante
Fetch API, permitiendo consultar y actualizar la información
sin recargar completamente la página.

La validación de los permisos de acceso y la seguridad
de los datos se realizarán también en el backend.

Esta organización permitirá mantener una aplicación
dinámica, modular y fácil de mantener, evitando compartir
información innecesaria entre los componentes.

## 4. Diseño del backend y API REST

El backend de EduCampus se desarrollará utilizando Node.js
y Express, siguiendo una arquitectura modular que permitirá
separar las responsabilidades de cada parte del servidor.

La comunicación entre el frontend y el backend se realizará
mediante una API REST, utilizando peticiones HTTP asíncronas
y el formato JSON para el intercambio de información.

### Estructura del backend

| Carpeta | Responsabilidad |
|---|---|
| config | Configuración del servidor y conexión a la base de datos. |
| controllers | Gestión de las peticiones y respuestas HTTP. |
| models | Representación de los datos de la aplicación. |
| routes | Definición de los endpoints de la API REST. |
| services | Gestión de la lógica de negocio. |
| middlewares | Autenticación, permisos y gestión de errores. |
| utils | Funciones auxiliares reutilizables. |

### Métodos HTTP

- **GET:** Consultar información.
- **POST:** Crear nuevos registros.
- **PUT:** Actualizar registros completos.
- **PATCH:** Actualizar parcialmente un registro.
- **DELETE:** Eliminar registros cuando esté permitido.

### Recursos principales de la API REST

Se utilizará el prefijo `/api/v1/` para identificar
la primera versión de la API.

| Recurso | Endpoint | Métodos HTTP |
|---|---|---|
| Alumnos | /api/v1/alumnos | GET, POST |
| Alumno | /api/v1/alumnos/:id | GET, PUT, PATCH |
| Profesores | /api/v1/profesores | GET, POST |
| Profesor | /api/v1/profesores/:id | GET, PUT, PATCH |
| Asignaturas | /api/v1/asignaturas | GET, POST |
| Asignatura | /api/v1/asignaturas/:id | GET, PUT, DELETE |
| Matrículas | /api/v1/matriculas | GET, POST |
| Matrícula | /api/v1/matriculas/:id | GET, PATCH |
| Calendario | /api/v1/calendario | GET, POST |
| Evento académico | /api/v1/calendario/:id | GET, PUT, DELETE |
| Trámites | /api/v1/tramites | GET, POST |
| Trámite | /api/v1/tramites/:id | GET, PATCH |
| Inicio de sesión | /api/v1/auth/login | POST |
| Cierre de sesión | /api/v1/auth/logout | POST |
| Usuario autenticado | /api/v1/auth/me | GET |

### Contratos de datos

La API devolverá la información en formato JSON.

Por ejemplo, una petición GET al endpoint
`/api/v1/alumnos/1` podrá devolver:

```json
{
  "id": 1,
  "nombre": "Laura",
  "apellidos": "García Pérez",
  "email": "laura@example.com",
  "estado": "activo"
}
```

Los datos utilizados en este ejemplo son ficticios.

Los contratos de respuesta se organizarán de la siguiente forma:

| Recurso | Datos devueltos |
|---|---|
| Alumnos | Identificador, nombre, apellidos, email y estado. |
| Profesores | Identificador, nombre, apellidos, email y asignaturas asignadas. |
| Asignaturas | Identificador, nombre, descripción y profesor asignado. |
| Matrículas | Identificador, alumno, asignaturas, fecha y estado. |
| Calendario | Identificador, título, descripción y fecha del evento. |
| Trámites | Identificador, alumno, tipo, fecha y estado de la solicitud. |
| Autenticación | Identificador del usuario y perfil de acceso, sin devolver contraseñas. |

Las peticiones GET de colecciones devolverán listas de registros.
Las consultas individuales devolverán un único objeto JSON.
Las operaciones POST devolverán el registro creado y las
operaciones PUT y PATCH devolverán el registro actualizado.
Las operaciones DELETE correctas podrán devolver una respuesta
sin contenido.

### Códigos de respuesta HTTP

| Código | Significado |
|---|---|
| 200 | Petición realizada correctamente. |
| 201 | Registro creado correctamente. |
| 204 | Operación correcta sin contenido de respuesta. |
| 400 | Datos incorrectos o petición no válida. |
| 401 | Usuario no autenticado. |
| 403 | Usuario sin permisos suficientes. |
| 404 | Recurso no encontrado. |
| 409 | Conflicto con un registro existente. |
| 500 | Error interno del servidor. |

### Seguridad y permisos

La aplicación contará con dos perfiles de usuario:

- **Administrador:** podrá gestionar la información académica
  y administrativa.
- **Alumno:** podrá consultar únicamente su propia información
  académica y los datos generales autorizados.

El backend será responsable de validar las peticiones,
comprobar la identidad del usuario y verificar sus permisos
antes de permitir el acceso o la modificación de los datos.

Las contraseñas se almacenarán mediante un sistema de hash
seguro y nunca se devolverán en las respuestas de la API.

## 5. Persistencia y almacenamiento de datos

EduCampus utilizará un sistema de almacenamiento persistente
en el servidor que permitirá conservar la información
académica y administrativa, incluso después de cerrar
la aplicación o acceder desde otro dispositivo.

### Datos almacenados en el servidor

La base de datos almacenará la información necesaria
para el funcionamiento de la aplicación:

- Datos personales y académicos de los alumnos.
- Datos de los profesores.
- Asignaturas y profesores asignados.
- Matrículas y sus diferentes estados.
- Eventos y fechas del calendario académico.
- Trámites administrativos y su estado.
- Usuarios, credenciales protegidas y perfiles de acceso.

Esta información será gestionada por el backend y estará
disponible mediante los endpoints de la API REST.

### Datos gestionados en el cliente

El frontend gestionará temporalmente la información
relacionada con la interacción del usuario:

- Filtros y búsquedas.
- Datos de formularios pendientes de guardar.
- Indicadores de carga.
- Mensajes de confirmación y error.
- Apertura y cierre de menús y ventanas emergentes.
- Estado de la interfaz.

Se podrá utilizar LocalStorage para conservar preferencias
visuales no sensibles, como el modo claro u oscuro.

Los datos académicos y personales no se almacenarán
de forma persistente en LocalStorage, para proteger
la privacidad de los usuarios.

### Seguridad y persistencia

El backend será responsable de validar la información,
comprobar los permisos de acceso y garantizar la
integridad de los datos.

Las contraseñas se almacenarán mediante un sistema
de hash seguro.

La información estará centralizada en una base de datos
alojada en un entorno accesible desde internet, evitando
que el funcionamiento de la aplicación dependa de un
servidor ejecutado en el ordenador local.

La elección del motor de base de datos se realizará
durante la fase de implementación del backend.

## 6. Diagrama del flujo de datos

El siguiente diagrama representa la comunicación entre
los usuarios, el frontend, la API REST, el backend
y la base de datos de EduCampus.

```mermaid
flowchart TD
    A[Administrador] --> C
    B[Alumno] --> C

    C["Frontend - React, TypeScript y Tailwind CSS"]
    D["API REST - /api/v1/"]
    E["Backend - Node.js y Express"]
    F[(Base de datos)]

    C -->|Petición HTTP| D
    D -->|Respuesta JSON| C

    D -->|Procesar petición| E
    E -->|Devolver respuesta| D

    E -->|Consultar o modificar datos| F
    F -->|Devolver datos| E

    style C fill:#dbeafe,stroke:#2563eb,color:#172554
    style D fill:#f3e8ff,stroke:#9333ea,color:#581c87
    style E fill:#dcfce7,stroke:#16a34a,color:#14532d
    style F fill:#fef3c7,stroke:#d97706,color:#78350f
```

### Funcionamiento del flujo de datos

1. El usuario accede a EduCampus desde el navegador.
2. El frontend realiza una petición HTTP a la API REST.
3. El backend recibe la petición y comprueba la identidad
   del usuario, sus permisos y los datos recibidos.
4. Si es necesario, consulta o modifica la información
   almacenada en la base de datos.
5. El backend devuelve una respuesta a través de la API REST.
6. El frontend recibe la información en formato JSON
   cuando corresponde y actualiza la interfaz sin necesidad
   de recargar completamente la página.

Esta arquitectura permite separar las responsabilidades
de cada capa, facilitando el mantenimiento, la seguridad
y la ampliación de la aplicación.

## 7. Decisiones de arquitectura

Para el desarrollo de EduCampus se ha elegido una arquitectura
modular, separando el frontend, el backend y la base de datos.

Esta decisión permitirá desarrollar las diferentes partes
de la aplicación de forma organizada e independiente,
facilitando su mantenimiento y futuras ampliaciones.

### Tecnologías seleccionadas

| Tecnología | Justificación |
|---|---|
| React | Permite desarrollar interfaces dinámicas mediante componentes reutilizables. |
| TypeScript | Facilita la detección de errores mediante el tipado de datos. |
| Vite | Proporciona un entorno de desarrollo rápido. |
| Tailwind CSS | Facilita el diseño de interfaces modernas y responsive. |
| React Router | Permite gestionar la navegación entre las páginas. |
| Context API | Permite compartir el estado global de la aplicación. |
| Fetch API | Facilita la comunicación asíncrona con el backend. |
| Node.js | Permite ejecutar JavaScript en el servidor. |
| Express | Facilita la creación del servidor y los endpoints de la API REST. |
| JSON | Permite intercambiar información entre el cliente y el servidor. |
| Mermaid | Permite crear diagramas dentro de la documentación Markdown. |
| Git y GitHub | Facilitan el control de versiones y el seguimiento del desarrollo. |
| Trello | Permite organizar las tareas mediante Kanban. |

### Criterios de diseño

- Separación de responsabilidades.
- Reutilización de componentes.
- Organización modular del código.
- Persistencia de los datos en el servidor.
- Seguridad y privacidad de la información.
- Control de acceso según el perfil del usuario.
- Diseño responsive y accesible.
- Facilidad de mantenimiento y ampliación.

### Conclusión

La arquitectura seleccionada permitirá construir EduCampus
de forma progresiva, manteniendo una estructura organizada
y facilitando la incorporación de nuevas funcionalidades.

Las decisiones tomadas durante esta fase servirán como
base para el desarrollo de la aplicación, aunque podrán
adaptarse según las necesidades que surjan durante
la implementación.