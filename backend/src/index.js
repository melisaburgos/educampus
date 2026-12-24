import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import alumnoRoutes from './routes/alumno.routes.js'
import { gestionarError } from './middlewares/error.middleware.js'
import profesorRoutes from "./routes/profesor.routes.js";
import calendarioRoutes from "./routes/calendario.routes.js";
import asignaturaRoutes from "./routes/asignatura.routes.js";
import matriculaRoutes from "./routes/matricula.routes.js";
import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import authRoutes from "./routes/auth.routes.js";
import { pool } from "./config/db.js";
import { requerirSesion } from "./middlewares/auth.middleware.js";

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors({
    origin: process.env.FRONTEND_ORIGIN,
    credentials: true
}));

app.use(express.json());

const PgSession = connectPgSimple(session);

app.use(session({
    name: "educampus.sid",
    secret: process.env.SESSION_SECRET,
    store: new PgSession({
        pool,
        tableName: "sesiones"
    }),
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 8 * 60 * 60 * 1000
    }
}));
// Todas las cuentas tienen los mismos CRUD; los servicios limitan los datos por usuario.
app.use("/api/v1/alumnos", requerirSesion, alumnoRoutes);
app.use("/api/v1/profesores", requerirSesion, profesorRoutes);
app.use("/api/v1/calendario", requerirSesion, calendarioRoutes);
app.use("/api/v1/asignaturas", requerirSesion, asignaturaRoutes);
app.use("/api/v1/matriculas", requerirSesion, matriculaRoutes);
app.use("/api/v1/auth", authRoutes);

app.get('/api/v1/health', (req, res) => {
    res.status(200).json({
        mensaje: 'API de EduCampus funcionando'
    })
})

app.use((req, res) => {
    res.status(404).json({
        error: 'Ruta no encontrada'
    })
})

app.use(gestionarError)

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`)
})
