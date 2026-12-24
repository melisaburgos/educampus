
# 🎓 EduCampus

Sistema de gestión académica fullstack desarrollado como parte de la Actividad 5 del Bootcamp de Corner Estudios.

EduCampus permite gestionar alumnos, profesores, asignaturas, matrículas y eventos académicos desde una interfaz centralizada, con persistencia de datos, autenticación y un espacio académico independiente por cuenta.

## 🛠️ Tecnologías

### Frontend

[![Frontend](https://skillicons.dev/icons?i=react,ts,vite,tailwind)](https://skillicons.dev)

- React Router
- Context API
- FullCalendar

### Backend

[![Backend](https://skillicons.dev/icons?i=nodejs,express,js)](https://skillicons.dev)

- API REST
- Argon2
- Express Session
- Connect PG Simple

### Base de datos

[![Base de datos](https://skillicons.dev/icons?i=postgres)](https://skillicons.dev)

- PostgreSQL
- Neon Database

### Herramientas y despliegue

[![Herramientas](https://skillicons.dev/icons?i=git,github,vercel,vscode)](https://skillicons.dev)

## 🚀 Funcionalidades

- Gestión de alumnos, profesores, asignaturas y matrículas mediante operaciones CRUD.
- Gestión de eventos en el calendario académico.
- Búsqueda y filtrado de registros.
- Formularios con validación.
- Panel de inicio con estadísticas dinámicas.
- Navegación con React Router.
- Gestión de estados mediante Context API.
- Comunicación asíncrona con una API REST.
- Persistencia de datos en PostgreSQL mediante Neon.
- Registro, inicio y cierre de sesión.
- Opción para mostrar y ocultar contraseñas.
- Control de acceso mediante sesiones.
- Cada usuario puede probar todos los CRUD con sus propios registros.
- Mascota interactiva personalizada.

## 🤓 Einstein, la mascota de EduCampus

Einstein acompaña al usuario durante la navegación por la aplicación.

Sus animaciones están desarrolladas mediante React, CSS y una ilustración con seis poses.

- Reacciona al movimiento del cursor.
- Adopta una postura pensativa al rellenar formularios.
- Se tapa los ojos al introducir contraseñas.
- Celebra las operaciones de creación, edición y eliminación realizadas correctamente.
- Respeta la preferencia del usuario de reducir las animaciones.

![Einstein, mascota de EduCampus](./frontend/public/einstein.png)

## 🗄️ Base de datos

La aplicación utiliza PostgreSQL alojado en Neon para almacenar los datos de forma persistente.

Tablas principales:

- alumnos
- profesores
- asignaturas
- matriculas
- eventos_calendario
- usuarios
- sesiones

Se utilizan relaciones entre tablas y restricciones para evitar registros duplicados y preservar la integridad de los datos.

## 🔐 Autenticación

- Registro de usuarios.
- Hash de contraseñas mediante Argon2.
- Inicio y cierre de sesión.
- Cookies HttpOnly y Secure en producción.
- Validación del origen en las operaciones de modificación.
- Persistencia de sesiones en PostgreSQL.
- Protección de las rutas académicas mediante autenticación.

Todas las cuentas tienen las mismas funcionalidades. La API utiliza el identificador de la sesión para consultar y modificar exclusivamente los registros de esa cuenta. Las cuentas nuevas comienzan vacías y los datos existentes se conservan en su cuenta propietaria. El aislamiento se ha comprobado manualmente tanto en local como en producción: una cuenta de prueba creó un alumno y otra cuenta no pudo verlo en su listado; las cuentas recién registradas comenzaron vacías. Todas las cuentas, incluida la cuenta de demostración llamada administrador, tienen acceso únicamente a sus propios datos.

## 🌐 Despliegue

- **Frontend:** [EduCampus](https://educampus-frontend.vercel.app)
- **Backend:** https://educampus-virid.vercel.app

El despliegue en producción se ha validado manualmente desde la URL pública. Véase [la configuración de Vercel](./docs/deployment.md).

## 📡 API REST

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/v1/health` | Estado de la API |
| GET | `/api/v1/alumnos` | Listar alumnos |
| GET | `/api/v1/profesores` | Listar profesores |
| GET | `/api/v1/asignaturas` | Listar asignaturas |
| GET | `/api/v1/matriculas` | Listar matrículas |
| GET | `/api/v1/calendario` | Listar eventos |
| POST | `/api/v1/auth/registro` | Registrar usuario |
| POST | `/api/v1/auth/login` | Iniciar sesión |
| GET | `/api/v1/auth/sesion` | Consultar sesión |
| POST | `/api/v1/auth/logout` | Cerrar sesión |

Los módulos académicos disponen de operaciones CRUD y requieren una sesión iniciada.

## ⚙️ Instalación local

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

Crear un archivo `.env` con las variables de entorno:

```env
DATABASE_URL=tu_conexion_a_postgresql
SESSION_SECRET=tu_clave_secreta
FRONTEND_ORIGIN=http://localhost:5173
```

La base de datos debe disponer previamente de las tablas correspondientes de EduCampus. Para actualizar una instalación existente, ejecuta [la migración de aislamiento](./backend/sql/aislamiento-usuarios.sql) en Neon antes de iniciar el backend. Consulta [la documentación de la base de datos](./docs/database.md).

Iniciar el servidor:

```bash
npm run dev
```

### 3. Configurar el frontend

Desde otra terminal, situada en la raíz del proyecto:

```bash
cd frontend
npm ci
cp .env.example .env.local
```

Configurar la variable de entorno local:

```env
VITE_API_URL=http://localhost:3000/api/v1
```

Iniciar la aplicación:

```bash
npm run dev
```

Acceder a http://localhost:5173.

## ✅ Pruebas y validación

- Operaciones CRUD.
- Persistencia de datos tras recargar la página.
- Validación de formularios.
- Control de registros duplicados.
- Registro e inicio de sesión.
- Cierre y recuperación de sesión.
- Bloqueo del acceso a la API sin autenticación.
- Pruebas manuales en producción: CRUD con Laura, registro de Marcos, separación de registros entre cuentas, navegación en incógnito y mantenimiento de sesión al recargar.
- Pruebas unitarias de cabeceras, origen autorizado y tratamiento de errores (`backend/test/seguridad.test.js`).
- Actualización de estadísticas.
- Reacciones de la mascota interactiva.
- Compilación del frontend y revisión con ESLint.

```bash
npm --prefix backend test
npm --prefix frontend run build
npm --prefix frontend run lint
```

## 📋 Organización y documentación

El proyecto se desarrolla mediante metodología Agile y Kanban, utilizando ramas, issues y pull requests.

- [Tablero Kanban - Trello](https://trello.com/b/Z4Ka89Nf/educampus)
- [Documentación técnica](./docs)
- [Documentación de la API](./docs/api.md)

## 📌 Estado del proyecto

Desarrollo funcional desplegado y validado manualmente en producción, con persistencia de datos, autenticación, separación de cuentas y mascota interactiva.

Queda pendiente configurar y verificar la limitación de intentos de autenticación en Vercel, revisar las dependencias y realizar pruebas de seguridad más amplias. Véase [la revisión de seguridad](./docs/seguridad.md).

## 👩‍💻 Autora

Melisa Estefania Burgos López
