import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import alumnoRoutes from './routes/alumno.routes.js'
import { gestionarError } from './middlewares/error.middleware.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())
app.use('/api/v1/alumnos', alumnoRoutes)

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