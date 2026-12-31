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
import { requerirSesion, requerirRol } from "./middlewares/auth.middleware.js";
import { protegerOrigen } from "./middlewares/origen.middleware.js";
import { cabecerasSeguridad } from "./middlewares/seguridad.middleware.js";
import invitacionRoutes from "./routes/invitacion.routes.js";

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000
const origenFrontend = process.env.FRONTEND_ORIGIN;
const sessionSecret = process.env.SESSION_SECRET;
const produccion = process.env.NODE_ENV === "production" || process.env.VERCEL === "1";

if (!origenFrontend || new URL(origenFrontend).origin !== origenFrontend) {
    throw new Error("FRONTEND_ORIGIN debe ser un origen válido sin barra final");
}
if (produccion && !origenFrontend.startsWith("https://")) {
    throw new Error("FRONTEND_ORIGIN debe utilizar HTTPS en producción");
}
if (!sessionSecret || sessionSecret.length < 32) {
    throw new Error("SESSION_SECRET debe tener al menos 32 caracteres");
}

// Vercel termina la conexión HTTPS antes de llegar a Express.
if (process.env.VERCEL === "1") {
    app.set("trust proxy", 1);
}
app.disable("x-powered-by");

app.use("/api/v1", cabecerasSeguridad);

app.use(cors({
    origin: origenFrontend,
    credentials: true
}));

app.use('/api/v1', protegerOrigen(origenFrontend));
// Los formularios académicos envían JSON pequeño; no se aceptan cuerpos ilimitados.
app.use(express.json({ limit: "32kb" }));

const PgSession = connectPgSimple(session);

app.use(session({
    name: "educampus.sid",
    secret: sessionSecret,
    store: new PgSession({
        pool,
        tableName: "sesiones"
    }),
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: produccion,
        sameSite: "lax",
        maxAge: 8 * 60 * 60 * 1000
    }
}));
// Protección provisional: solo administradores pueden modificar datos académicos.
// Las lecturas mantienen el aislamiento existente hasta implementar los filtros por rol.
function protegerEscritura(req, res, next) {
    if (["GET", "HEAD", "OPTIONS"].includes(req.method)) {
        return requerirRol("admin", "profesor", "alumno")(req, res, next);
    }
    return requerirRol("admin")(req, res, next);
}
app.use("/api/v1/alumnos", requerirSesion, protegerEscritura, alumnoRoutes);
app.use("/api/v1/profesores", requerirSesion, protegerEscritura, profesorRoutes);
// Agenda personal: cada rol puede gestionar exclusivamente sus propios eventos.
app.use("/api/v1/calendario", requerirSesion, requerirRol("admin", "profesor", "alumno"), calendarioRoutes);
app.use("/api/v1/asignaturas", requerirSesion, protegerEscritura, asignaturaRoutes);
app.use("/api/v1/matriculas", requerirSesion, protegerEscritura, matriculaRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/invitaciones", invitacionRoutes);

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
