# 🎓 EduCampus

Sistema de gestión académica fullstack desarrollado como parte de la Actividad 5 del Bootcamp de Corner Estudios.

EduCampus permite gestionar alumnos, profesores, asignaturas, matrículas y eventos académicos mediante una aplicación web con autenticación, control de acceso por roles y persistencia de datos en PostgreSQL.

Cada administrador dispone de un espacio académico independiente, mientras que los profesores y alumnos acceden a la información que les corresponde según sus permisos.

## 🔗 Enlaces del proyecto

- **Repositorio:** [GitHub](https://github.com/melisaburgos/educampus)
- **Aplicación web:** [EduCampus](https://educampus-frontend.vercel.app)
- **Backend:** [API de EduCampus](https://educampus-virid.vercel.app)
- **Tablero Kanban:** [Trello](https://trello.com/b/Z4Ka89Nf/educampus)

## 📑 Índice

- [Tecnologías](#-tecnologías)
- [Funcionalidades](#-funcionalidades)
- [Roles y permisos](#-roles-y-permisos)
- [Arquitectura de la aplicación](#-arquitectura-de-la-aplicación)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Base de datos](#-base-de-datos)
- [Autenticación y seguridad](#-autenticación-y-seguridad)
- [Instalación local](#-instalación-local)
- [API REST](#-api-rest)
- [Pruebas y validación](#-pruebas-y-validación)
- [Einstein, la mascota de EduCampus](#-einstein-la-mascota-de-educampus)
- [Documentación técnica](#-documentación-técnica)
- [Despliegue](#-despliegue)
- [Organización del proyecto](#-organización-del-proyecto)
- [Problemas encontrados y soluciones](#-problemas-encontrados-y-soluciones)
- [Estado del proyecto](#-estado-del-proyecto)
- [Autora](#-autora)

## 🛠️ Tecnologías

### Frontend

[![Frontend](https://skillicons.dev/icons?i=react,ts,vite,tailwind)](https://skillicons.dev)

| Tecnología | Función |
|---|---|
| React | Desarrollo de interfaces mediante componentes reutilizables. |
| TypeScript | Tipado estático y control de errores. |
| Vite | Entorno de desarrollo y compilación. |
| Tailwind CSS | Diseño y estilos de la aplicación. |
| React Router | Navegación entre páginas. |
| Context API | Gestión del estado compartido y autenticación. |
| FullCalendar | Calendario académico interactivo. |

### Backend

[![Backend](https://skillicons.dev/icons?i=nodejs,express,js)](https://skillicons.dev)

| Tecnología | Función |
|---|---|
| Node.js | Entorno de ejecución del servidor. |
| Express | Desarrollo de la API REST. |
| JavaScript | Lógica del backend. |
| Argon2 | Hash de contraseñas. |
| Express Session | Gestión de sesiones. |
| Connect PG Simple | Persistencia de sesiones en PostgreSQL. |
| EmailJS | Envío de correos de invitación desde el backend. |

### Base de datos

[![Base de datos](https://skillicons.dev/icons?i=postgres)](https://skillicons.dev)

- PostgreSQL.
- Neon Database.
- Consultas SQL.
- Claves primarias y foráneas.
- Restricciones de integridad.

### Herramientas y despliegue

[![Herramientas](https://skillicons.dev/icons?i=git,github,vercel,vscode)](https://skillicons.dev)

- Git y GitHub.
- Visual Studio Code.
- Vercel.
- Trello.
- Mermaid.

## 🚀 Funcionalidades

- Pantalla de bienvenida con selección de perfil.
- Registro de administradores.
- Inicio y cierre de sesión.
- Activación de cuentas mediante invitaciones.
- Envío de invitaciones reales mediante EmailJS o generación manual de enlaces.
- Restricción del envío de correos a administradores autorizados.
- Gestión de alumnos, profesores, asignaturas y matrículas.
- Operaciones CRUD según los permisos del usuario.
- Búsqueda y filtrado de registros.
- Formularios con validación.
- Panel de inicio con estadísticas dinámicas.
- Calendario académico interactivo.
- Control de acceso basado en roles.
- Aislamiento de datos entre administradores.
- Persistencia de datos en PostgreSQL.
- Diseño adaptable.
- Mascota interactiva personalizada.

### Vista de la aplicación

![Pantalla de bienvenida de EduCampus](docs/images/bienvenida.png)

Para consultar las diferentes pantallas y sus explicaciones:

📖 [Manual de funcionamiento y capturas](docs/funcionamiento.md)

## 👥 Roles y permisos

EduCampus dispone de tres perfiles diferenciados.

### Administrador

- Gestiona su propio espacio académico.
- Crea, consulta, modifica y elimina registros académicos.
- Gestiona alumnos, profesores, asignaturas y matrículas.
- Genera invitaciones para activar cuentas de alumnos y profesores de su espacio académico.
- Puede enviar correos reales si está incluido en la lista de administradores autorizados; los demás administradores pueden generar enlaces manuales.
- Consulta estadísticas generales.
- Gestiona su calendario académico.

### Profesor

- Consulta su perfil.
- Consulta los alumnos asignados.
- Consulta las asignaturas que imparte.
- Consulta las matrículas relacionadas.
- Gestiona su calendario personal.

### Alumno

- Consulta su ficha académica.
- Consulta sus profesores.
- Consulta sus asignaturas.
- Consulta sus matrículas.
- Gestiona su calendario personal.

### Tabla de permisos

| Funcionalidad | Administrador | Profesor | Alumno |
|---|---|---|---|
| Gestión de registros académicos | ✅ | ❌ | ❌ |
| Consulta de alumnos asignados | ✅ | ✅ | ❌ |
| Consulta de profesores | ✅ | Perfil propio | Asignados |
| Consulta de ficha académica | ✅ | ❌ | Propia |
| Consulta de asignaturas | ✅ | Asignadas | Matriculadas |
| Consulta de matrículas | ✅ | Relacionadas | Propias |
| Generación manual de invitaciones | ✅ | ❌ | ❌ |
| Envío de invitaciones por correo | Solo autorizados | ❌ | ❌ |
| Calendario personal | ✅ | ✅ | ✅ |

Los permisos se comprueban tanto en la interfaz como en el backend. El aislamiento actual se realiza por cuenta de administrador, no mediante una entidad de institución compartida.

Más información: [Roles y permisos](docs/roles-permisos.md).

## 🏗️ Arquitectura de la aplicación

EduCampus utiliza una arquitectura cliente-servidor que separa la interfaz, la lógica de negocio y la persistencia de datos.

```mermaid
flowchart TD
    A["Usuario"] --> B["Frontend - React y TypeScript"]
    B <-->|Peticiones HTTP y JSON| C["API REST - Node.js y Express"]
    C --> D["Rutas"]
    D --> E["Middlewares de autenticación"]
    E --> F["Controladores"]
    F --> G["Servicios"]
    G <-->|Consultas SQL| H[("PostgreSQL - Neon")]
    G -->|Envío autorizado de invitaciones| I["EmailJS"]
    I --> J["Correo del destinatario"]
```

### Responsabilidades de cada capa

| Capa | Responsabilidad |
|---|---|
| Frontend | Interfaz, navegación y formularios. |
| API REST | Comunicación entre cliente y servidor. |
| Rutas | Definición de endpoints. |
| Middlewares | Autenticación, seguridad y gestión de errores. |
| Controladores | Procesamiento de peticiones y respuestas. |
| Servicios | Lógica de negocio y consultas SQL. |
| Base de datos | Almacenamiento persistente de la información. |
| EmailJS | Envío de la plantilla de activación desde el servidor. |

## 📂 Estructura del proyecto

```text
educampus/
├── backend/
│   ├── scripts/
│   ├── sql/
│   │   ├── aislamiento-usuarios.sql
│   │   ├── roles-permisos.sql
│   │   ├── invitaciones-activacion.sql
│   │   └── email-alumnos.sql
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   ├── services/
│   │   │   ├── email.service.js
│   │   │   └── invitacion.service.js
│   │   └── index.js
│   ├── test/
│   │   ├── aislamiento.test.js
│   │   ├── email-alumnos.test.js
│   │   ├── origen.test.js
│   │   └── seguridad.test.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   │   └── einstein.png
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── types/
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   └── vercel.json
│
├── docs/
│   ├── images/
│   ├── agile.md
│   ├── api-client.md
│   ├── api.md
│   ├── components.md
│   ├── context.md
│   ├── database.md
│   ├── deployment.md
│   ├── design.md
│   ├── forms.md
│   ├── funcionamiento.md
│   ├── hooks.md
│   ├── idea.md
│   ├── project-management.md
│   ├── retrospective.md
│   ├── roles-permisos.md
│   ├── routing.md
│   ├── seguridad.md
│   ├── testing.md
│   └── validacion-final.md
│
└── README.md
```

### Organización del frontend

- `api/`: comunicación con el backend.
- `components/`: componentes reutilizables.
- `context/`: estado compartido de la aplicación.
- `hooks/`: lógica reutilizable.
- `pages/`: pantallas de la aplicación.
- `types/`: interfaces y tipos de TypeScript.
- `public/`: recursos gráficos y archivos estáticos.

### Organización del backend

- `config/`: configuración de la base de datos.
- `controllers/`: gestión de peticiones y respuestas.
- `middlewares/`: autenticación, seguridad y errores.
- `routes/`: endpoints de la API REST.
- `services/`: lógica de negocio y consultas SQL.
- `sql/`: migraciones de la base de datos.
- `test/`: pruebas automatizadas.

El árbol muestra los principales archivos y directorios del proyecto.

## 🗄️ Base de datos

La aplicación utiliza PostgreSQL alojado en Neon Database.

### Tablas

| Tabla | Función |
|---|---|
| usuarios | Cuentas de acceso a la aplicación. |
| alumnos | Fichas académicas de los alumnos. |
| profesores | Información del profesorado. |
| asignaturas | Asignaturas y profesores asignados. |
| matriculas | Relación entre alumnos y asignaturas. |
| eventos_calendario | Eventos del calendario. |
| sesiones | Persistencia de sesiones. |
| invitaciones_activacion | Invitaciones para activar cuentas. |

### Relaciones principales

- Un administrador puede gestionar múltiples registros académicos.
- Un profesor puede impartir varias asignaturas.
- Un alumno puede matricularse en varias asignaturas.
- Una asignatura puede tener varios alumnos matriculados.
- La tabla `matriculas` establece la relación entre alumnos y asignaturas.
- Las fichas de alumnos y profesores pueden vincularse a una cuenta de acceso.
- Las invitaciones permiten activar las cuentas vinculadas a las fichas académicas.

### Integridad y persistencia

- Claves primarias y foráneas.
- Restricciones de unicidad.
- Prevención de matrículas duplicadas.
- Claves foráneas compuestas para impedir relaciones entre espacios académicos diferentes.
- Aislamiento de registros mediante el identificador de su propietario.

Los datos se conservan después de recargar la aplicación o reiniciar el servidor.

No se utiliza LocalStorage como sistema de persistencia académica.

📊 [Base de datos y diagrama entidad-relación](docs/database.md)

## 🔐 Autenticación y seguridad

La aplicación incorpora diferentes mecanismos de autenticación y protección de datos:

- Contraseñas almacenadas mediante hash Argon2.
- Sesiones persistentes en PostgreSQL.
- Cookies HttpOnly.
- Cookies Secure en producción.
- Protección de rutas privadas.
- Validación del origen de las peticiones.
- Control de acceso basado en roles (RBAC).
- Aislamiento de los espacios académicos.
- Generación de invitaciones temporales de un solo uso.
- Validez de 24 horas para las invitaciones.
- Restricción del registro directo a administradores.
- Gestión de errores sin exponer información interna.
- Variables de entorno para proteger credenciales.

Los alumnos y profesores no pueden acceder a información académica que no les corresponda, incluso cuando intentan realizar peticiones directamente a la API.

Más información: [Documentación de seguridad](docs/seguridad.md).

### Invitaciones y activación de cuentas

EduCampus integra EmailJS desde el backend de Node.js para facilitar la incorporación de alumnos y profesores.

El administrador crea primero la ficha académica con su correo electrónico y genera una invitación. El correo guardado se rellena automáticamente en el diálogo de invitación, tanto para alumnos como para profesores. En fichas antiguas de alumnos sin correo puede completarse al invitar. Cambiar el correo de contacto de una cuenta activada no modifica su correo de inicio de sesión.

Existen dos modalidades:

- **Correo electrónico real:** el administrador autorizado selecciona el envío por EmailJS y el destinatario recibe una plantilla personalizada en español con su nombre, correo, rol y botón de activación.
- **Enlace manual:** el administrador genera y copia un enlace sin realizar un envío por correo; resulta útil para cuentas ficticias y demostraciones.

El destinatario establece su propia contraseña y puede iniciar sesión con el rol vinculado a su ficha. Si existe una sesión anterior, puede cerrarla desde la confirmación de activación.

#### Medidas específicas de seguridad

- Tokens aleatorios de 256 bits generados mediante `randomBytes`.
- Almacenamiento del hash SHA-256 del token en PostgreSQL; el token original se utiliza para construir el enlace.
- Caducidad de 24 horas y un único uso.
- Revocación de invitaciones pendientes anteriores al generar una nueva para la misma ficha.
- Comprobación de sesión, rol y propiedad de la ficha al generar invitaciones.
- Validación del token y de la contraseña en el backend al activar la cuenta.
- Contraseñas de entre 15 y 128 caracteres, almacenadas mediante hash Argon2.
- Eliminación del token de la URL tras una activación correcta.
- Envío de correos reales limitado a los administradores incluidos en `EDUCAMPUS_EMAIL_ADMIN_EMAILS`. La restricción se comprueba en el backend, antes de generar la invitación.
- Credenciales de EmailJS almacenadas únicamente en variables de entorno del servidor.

Si el envío de correo falla después de crear la invitación, el administrador conserva la opción de copiar el enlace manual.

#### Evidencias visuales

Capturas de las pruebas realizadas en local, con información personal y tokens ocultos.

**Invitación enviada correctamente**

![Invitación enviada correctamente](docs/images/emailjs-invitacion.png)

**Correo de bienvenida recibido**

![Correo de bienvenida recibido](docs/images/emailjs-correo.png)

**Activación completada**

![Activación completada](docs/images/emailjs-activacion.png)

**Acceso al perfil de profesor**

![Acceso al perfil de profesor](docs/images/emailjs-perfil-profesor.png)

**Bloqueo de envío no autorizado**

![Bloqueo de envío no autorizado](docs/images/emailjs-envio-bloqueado.png)

**Rechazo de token reutilizado**

![Rechazo de token reutilizado](docs/images/token-reutilizado.png)


#### Alcance actual y futuras ampliaciones

Cada administrador dispone de un espacio académico independiente. Como posible evolución, se contempla incorporar una entidad de institución para asociar varios administradores a un mismo centro y compartir sus recursos de forma autorizada. Para una explotación real también será necesario revisar los límites de solicitudes, la verificación de administradores y el tratamiento de datos personales.

## ⚙️ Instalación local

### Requisitos previos

- Node.js.
- npm.
- Git.
- Una base de datos PostgreSQL con el esquema de EduCampus.
- Visual Studio Code u otro editor de código.

### 1. Clonar el repositorio

```bash
git clone https://github.com/melisaburgos/educampus.git
cd educampus
```

### 2. Configurar el backend

```bash
cd backend
npm ci
```

Crear un archivo `.env` dentro de `backend/` con las siguientes variables:

```env
DATABASE_URL=tu_conexion_a_postgresql
SESSION_SECRET=tu_clave_secreta
FRONTEND_ORIGIN=http://localhost:5173

# Configuración de invitaciones
EDUCAMPUS_FRONTEND_URL=http://localhost:5173

# Configuración de EmailJS (valores de ejemplo)
EMAILJS_SERVICE_ID=tu_service_id
EMAILJS_TEMPLATE_ID=tu_template_id
EMAILJS_PUBLIC_KEY=tu_clave_publica
EMAILJS_PRIVATE_KEY=tu_clave_privada
EDUCAMPUS_EMAIL_ADMIN_EMAILS=administrador@example.test
```

Para utilizar el envío real, configurar un servicio y una plantilla de EmailJS y sustituir los valores de ejemplo por los obtenidos en la cuenta correspondiente. No publicar las claves reales. La integración usa los parámetros de plantilla `name`, `email`, `role` y `activation_url`.

`EDUCAMPUS_EMAIL_ADMIN_EMAILS` admite varios correos separados por comas. Si la lista está vacía, el envío real queda restringido y la generación manual sigue disponible. Reiniciar el backend después de modificar sus variables de entorno.

Utilizar una clave de sesión aleatoria de al menos 32 caracteres.

Para actualizar una base de datos existente, consultar la documentación y aplicar únicamente las migraciones pendientes en este orden:

1. [Aislamiento de usuarios](backend/sql/aislamiento-usuarios.sql).
2. [Roles y permisos](backend/sql/roles-permisos.sql).
3. [Invitaciones de activación](backend/sql/invitaciones-activacion.sql).
4. [Correo de alumnos](backend/sql/email-alumnos.sql).

No ejecutar nuevamente las migraciones que ya estén aplicadas sin revisar previamente su contenido.

Iniciar el backend:

```bash
npm run dev
```

El servidor estará disponible en:

`http://localhost:3000`

### 3. Configurar el frontend

Abrir una segunda terminal desde la raíz del proyecto:

```bash
cd frontend
npm ci
cp .env.example .env.local
```

Configurar el archivo `.env.local`:

```env
VITE_API_URL=http://localhost:3000/api/v1
```

Iniciar el frontend:

```bash
npm run dev
```

### 4. Acceder a la aplicación

Abrir en el navegador:

[http://localhost:5173](http://localhost:5173)

El frontend y el backend deben estar ejecutándose simultáneamente.

**Importante:** los archivos `.env` y `.env.local` con información privada no deben publicarse en GitHub.

## 📡 API REST

URL base local:

```text
http://localhost:3000/api/v1
```

### Recursos académicos

| Recurso | Endpoint |
|---|---|
| Estado de la API | `/health` |
| Alumnos | `/alumnos` |
| Profesores | `/profesores` |
| Asignaturas | `/asignaturas` |
| Matrículas | `/matriculas` |
| Calendario | `/calendario` |

### Operaciones CRUD

| Método HTTP | Operación |
|---|---|
| GET | Consultar registros. |
| POST | Crear registros. |
| PUT | Actualizar registros. |
| DELETE | Eliminar registros. |

Las operaciones están sujetas a los permisos del usuario autenticado.

### Autenticación e invitaciones

| Método | Endpoint | Función |
|---|---|---|
| POST | `/auth/registro` | Registrar administrador. |
| POST | `/auth/login` | Iniciar sesión. |
| GET | `/auth/sesion` | Consultar sesión activa. |
| POST | `/auth/logout` | Cerrar sesión. |
| POST | `/invitaciones` | Generar una invitación manual o solicitar el envío de un correo autorizado. |
| POST | `/invitaciones/activar` | Activar una cuenta mediante token y contraseña. |

La creación de invitaciones requiere una sesión de administrador. El cuerpo admite `tipo`, `fichaId`, `email` y `enviarCorreo` (opcional). Se utiliza el correo de la ficha; solo los alumnos antiguos sin correo pueden completarlo al generar la invitación. Para alumnos con correo guardado se rechaza un correo diferente; se comprueba de nuevo la coincidencia al activar cuando la ficha tiene correo. La respuesta incluye el indicador `correoEnviado` para distinguir el resultado del envío; la activación no requiere una sesión previa, pero sí un token válido.

### Códigos de respuesta

| Código | Significado |
|---|---|
| 200 | Operación correcta. |
| 201 | Recurso creado. |
| 204 | Operación correcta sin contenido. |
| 400 | Datos incorrectos. |
| 401 | Sesión requerida o credenciales incorrectas. |
| 403 | Acceso u operación no permitida. |
| 404 | Recurso no encontrado o no disponible para el usuario. |
| 409 | Conflicto de datos. |
| 500 | Error interno del servidor. |

Más información: [Documentación de la API REST](docs/api.md).

## ✅ Pruebas y validación

Se han realizado pruebas manuales y automatizadas para comprobar el funcionamiento de la aplicación.

### Pruebas manuales

- Registro e inicio de sesión.
- Funcionamiento de los tres roles.
- Activación de cuentas mediante invitaciones.
- Operaciones CRUD.
- Validación de formularios.
- Persistencia de datos.
- Actualización de estadísticas.
- Restricción de accesos no autorizados.
- Aislamiento entre administradores.
- Comprobación directa de permisos mediante peticiones a la API.

#### Validación del sistema de invitaciones

Pruebas manuales realizadas en local el 31 de diciembre de 2026:

| Prueba | Resultado |
|---|---|
| Envío real de invitaciones a alumnos y profesores | ✅ Correcto |
| Recepción en Outlook y Gmail | ✅ Correcto |
| Envío a una dirección con alias de Gmail | ✅ Correcto |
| Activación e inicio de sesión de alumno | ✅ Correcto |
| Activación e inicio de sesión de profesor | ✅ Correcto |
| Envío con administrador autorizado | ✅ Correcto |
| Envío con administrador no autorizado | ✅ Bloqueado |
| Generación manual con administrador secundario | ✅ Correcto |
| Reutilización de un token consumido | ✅ Bloqueada |
| Activación con sesión de administrador abierta | ✅ Correcto |
| Visualización de datos propios del administrador secundario | ✅ Correcto |

El 31/12/2026 se comprobó también en producción el envío real y la activación de un alumno y un profesor, el acceso a sus fichas y datos académicos, el aislamiento de un segundo administrador, el bloqueo de envío no autorizado y la activación por enlace manual de un solo uso. La última mejora del correo se verificó en local y en el dominio público: alta de alumno, correo guardado y autocompletado al invitar, y edición de una ficha antigua con correo recuperado.

### Pruebas automatizadas del backend

| Resultado | Cantidad |
|---|---:|
| Pruebas ejecutadas | 37 |
| Pruebas superadas | 37 |
| Pruebas fallidas | 0 |
| Pruebas omitidas | 0 |

Las pruebas comprueban operaciones CRUD, aislamiento de consultas, políticas de origen, cabeceras de seguridad y gestión de errores. La ejecución final del 31/12/2026 obtuvo 37 pruebas superadas y 0 fallos, incluidas seis pruebas adicionales sobre el correo de alumnos, persistencia, visibilidad e invitaciones.

Para ejecutar las pruebas desde la raíz del proyecto:

```bash
cd backend
DATABASE_URL="postgresql://test:test@localhost:5432/test" npm test
```

Se utiliza una dirección ficticia para ejecutar las pruebas automatizadas actuales sin utilizar la conexión de Neon.

### Compilación del frontend

```bash
cd frontend
npm run build
```

La compilación del frontend y la comprobación de sintaxis del backend se han realizado satisfactoriamente durante las pruebas locales. El 31/12/2026 se volvió a compilar el frontend correctamente antes de publicar la mejora del correo.

### Resultado de las pruebas

![Resultado de las pruebas automatizadas (captura anterior, 31 pruebas)](docs/images/pruebas.png)

La captura corresponde a la ejecución anterior; el resultado final es de 37 pruebas superadas.

- [Documentación de pruebas](docs/testing.md).
- [Validación final](docs/validacion-final.md).

## 🤓 Einstein, la mascota de EduCampus

Einstein aporta identidad visual y una experiencia más interactiva a la aplicación.

Sus animaciones están desarrolladas mediante React, CSS y una ilustración con seis poses.

- Reacciona al movimiento del cursor.
- Adopta una postura pensativa durante los formularios.
- Se tapa los ojos al introducir contraseñas.
- Celebra las operaciones realizadas correctamente.
- Respeta la preferencia del usuario de reducir las animaciones.

![Einstein, mascota de EduCampus](frontend/public/einstein.png)

## 📚 Documentación técnica

La carpeta `docs/` contiene la documentación funcional, técnica y organizativa del proyecto.

### Documentación visual y base de datos

| Documento | Descripción |
|---|---|
| [Manual de funcionamiento y capturas](docs/funcionamiento.md) | Capturas reales de la aplicación con explicaciones de sus funcionalidades. |
| [Base de datos y diagrama entidad-relación](docs/database.md) | Tablas, relaciones, claves y restricciones de PostgreSQL. |

### Desarrollo frontend

| Documento | Descripción |
|---|---|
| [Diseño](docs/design.md) | Diseño visual de la aplicación. |
| [Componentes](docs/components.md) | Componentes reutilizables. |
| [Formularios](docs/forms.md) | Gestión y validación de formularios. |
| [Hooks](docs/hooks.md) | Lógica reutilizable de React. |
| [Context API](docs/context.md) | Gestión del estado compartido. |
| [Routing](docs/routing.md) | Navegación entre páginas. |
| [Cliente API](docs/api-client.md) | Comunicación con el backend. |

### Backend, seguridad y validación

| Documento | Descripción |
|---|---|
| [API REST](docs/api.md) | Arquitectura y endpoints del backend. |
| [Roles y permisos](docs/roles-permisos.md) | Control de acceso y perfiles. |
| [Seguridad](docs/seguridad.md) | Mecanismos de protección. |
| [Testing](docs/testing.md) | Pruebas realizadas. |
| [Validación final](docs/validacion-final.md) | Comprobaciones del proyecto. |
| [Despliegue](docs/deployment.md) | Configuración de Vercel. |

### Gestión del proyecto

| Documento | Descripción |
|---|---|
| [Idea del proyecto](docs/idea.md) | Objetivos y planteamiento inicial. |
| [Metodología Agile](docs/agile.md) | Metodología de desarrollo. |
| [Gestión del proyecto](docs/project-management.md) | Organización y seguimiento. |
| [Retrospectiva](docs/retrospective.md) | Aprendizajes, dificultades y mejoras. |

## 🌐 Despliegue

EduCampus dispone de dos proyectos en Vercel conectados al repositorio de GitHub.

| Servicio | Plataforma |
|---|---|
| Frontend | Vercel |
| Backend | Vercel |
| Base de datos | Neon Database |
| Control de versiones | GitHub |

### Frontend

[https://educampus-frontend.vercel.app](https://educampus-frontend.vercel.app)

### Backend

[https://educampus-virid.vercel.app](https://educampus-virid.vercel.app)

La configuración de producción utiliza variables de entorno privadas y el reenvío de las peticiones de API mediante `vercel.json`.

Las mejoras de roles, invitaciones y EmailJS ([PR #34](https://github.com/melisaburgos/educampus/pull/34)) y correo de alumnos ([PR #35](https://github.com/melisaburgos/educampus/pull/35)) se integraron en `main` y se validaron en producción el 31/12/2026. La migración del correo se aplicó en Neon antes de publicar el código.

#### Configuración de EmailJS en producción

Configurar en el proyecto **backend** de Vercel las seis variables de invitaciones descritas en la instalación local. En producción, utilizar:

```env
EDUCAMPUS_FRONTEND_URL=https://educampus-frontend.vercel.app
```

Las claves de EmailJS y la lista de administradores autorizados se configuran en el backend; no deben incluirse en variables públicas del frontend ni en el repositorio. Conservar también las variables de conexión a Neon, sesión y origen existentes.

#### Validación realizada después del despliegue

- [x] Comprobar el acceso público y las sesiones de los tres roles.
- [x] Verificar el envío de una invitación real y que el enlace apunta al dominio público, no a localhost.
- [x] Activar la cuenta e iniciar sesión con el rol correspondiente.
- [x] Comprobar que un token utilizado no se puede reutilizar.
- [x] Verificar el aislamiento de administradores y el bloqueo de envíos no autorizados.
- [x] Confirmar la persistencia de datos en Neon.
- [x] Comprobar el correo de alumnos guardado, autocompletado en la invitación y recuperado en fichas existentes.

Más información: [Documentación del despliegue](docs/deployment.md).

## 📋 Organización del proyecto

El proyecto se ha desarrollado utilizando metodología Agile y Kanban.

Para organizar el trabajo se han utilizado:

- GitHub Issues.
- GitHub Projects.
- Ramas de desarrollo.
- Pull Requests.
- Trello.
- Documentación técnica en Markdown.

Las tareas se distribuyen en las siguientes etapas:

```mermaid
flowchart LR
    A["Backlog"] --> B["Todo"]
    B --> C["In Progress"]
    C --> D["Review"]
    D --> E["Done"]
```

[Consultar tablero de Trello](https://trello.com/b/Z4Ka89Nf/educampus).

## 🧩 Problemas encontrados y soluciones

| Problema | Solución |
|---|---|
| Persistencia de información | Integración de PostgreSQL mediante Neon Database. |
| Pérdida de sesión al recargar | Persistencia de sesiones en PostgreSQL. |
| Separación de registros entre cuentas | Aislamiento mediante el identificador del propietario. |
| Diferenciación de perfiles | Implementación de roles y permisos. |
| Acceso directo no autorizado a la API | Validación de permisos desde el backend. |
| Vinculación de alumnos y profesores | Activación de cuentas mediante invitaciones. |
| Envío de invitaciones reales | Integración de EmailJS desde el backend y plantilla personalizada. |
| Error 404 al activar con una sesión previa | Ruta de activación disponible con o sin sesión iniciada. |
| Uso no autorizado del servicio de correo | Lista de administradores autorizados comprobada en el backend; alternativa de enlace manual. |
| Correo ya registrado en pruebas | Alias de Gmail para cuentas de demostración independientes que reciben mensajes en la misma bandeja. |
| Relaciones entre espacios académicos | Restricciones y claves foráneas compuestas. |
| Adaptación de pruebas anteriores | Actualización de las pruebas al sistema de roles y comprobación de las consultas SQL. |

## 📌 Estado del proyecto

- [x] Frontend desarrollado.
- [x] Backend y API REST desarrollados.
- [x] Base de datos PostgreSQL integrada.
- [x] Operaciones CRUD implementadas.
- [x] Autenticación y sesiones.
- [x] Roles de administrador, profesor y alumno.
- [x] Activación de cuentas mediante invitaciones.
- [x] Integración de EmailJS desde el backend.
- [x] Envío real de invitaciones a alumnos y profesores.
- [x] Generación manual de enlaces de activación.
- [x] Restricción de envíos reales a administradores autorizados.
- [x] Validación manual de tokens de un solo uso.
- [x] Aislamiento de espacios académicos.
- [x] Calendario interactivo.
- [x] Mascota interactiva.
- [x] Correo de contacto de alumnos integrado con las invitaciones.
- [x] Pruebas automatizadas finales: 37 superadas.
- [x] Repetición satisfactoria de pruebas automatizadas y compilación antes de la publicación.
- [x] Diagramas y documentación técnica.
- [x] Manual de funcionamiento con capturas.
- [x] Despliegue inicial en Vercel.
- [x] Publicación y validación de las últimas mejoras en producción.

## 👩‍💻 Autora

**Melisa Estefania Burgos López**

- Proyecto: EduCampus.
- Actividad 5.
- Corner Estudios.
- Año: 2026.

---

🎓 EduCampus — Sistema de gestión académica.
