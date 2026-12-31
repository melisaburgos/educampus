import Card from '../components/Card'
import AlumnoStats from '../components/AlumnoStats'
import { useProfesores } from '../hooks/useProfesores'
import { useMatriculas } from '../hooks/useMatriculas'
import { useAsignaturas } from '../hooks/useAsignaturas'
import { useCalendario } from '../hooks/useCalendario'
import { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
export default function Inicio() {
 const { usuario } = useAuth()

const esAdmin = usuario?.rol === 'admin'
const esProfesor = usuario?.rol === 'profesor'
const esAlumno = usuario?.rol === 'alumno'
  const {
    profesores,
    loading: loadingProfesores,
    error: errorProfesores
  } = useProfesores()

  const {
    matriculas,
    loading: loadingMatriculas,
    error: errorMatriculas
  } = useMatriculas()

  const matriculasActivas = matriculas.filter(
    matricula => matricula.estado === 'activa'
  ).length

  const matriculasPendientes = matriculas.filter(
    matricula => matricula.estado === 'pendiente'
  ).length
  const {
  asignaturas,
  loading: loadingAsignaturas,
  error: errorAsignaturas
} = useAsignaturas()

const {
  eventos,
  loading: loadingEventos,
  error: errorEventos
} = useCalendario()

const [ahora, setAhora] = useState(() => Date.now())

useEffect(() => {
  const intervalo = setInterval(() => {
    setAhora(Date.now())
  }, 60000)

  return () => clearInterval(intervalo)
}, [])

const proximosEventos = eventos.filter(
  evento => new Date(evento.fecha_inicio).getTime() >= ahora
).length

   return (
    <>
      <h2 className="text-2xl font-bold text-white mb-6">
        Inicio
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

        {(esAdmin || esProfesor) && <AlumnoStats />}

        {(esAdmin || esAlumno) && (
          <Card title={esAlumno ? "Mis profesores" : "Profesores"}>
            <p className="text-3xl font-bold">
              {loadingProfesores
                ? 'Cargando...'
                : errorProfesores
                  ? 'No disponible'
                  : profesores.length}
            </p>
          </Card>
        )}

        {(esAdmin || esAlumno) && (
          <Card title="Matrículas activas">
            <p className="text-3xl font-bold text-green-600">
              {loadingMatriculas
                ? 'Cargando...'
                : errorMatriculas
                  ? 'No disponible'
                  : matriculasActivas}
            </p>
          </Card>
        )}

        {(esAdmin || esAlumno) && (
          <Card title="Matrículas pendientes">
            <p className="text-3xl font-bold text-amber-600">
              {loadingMatriculas
                ? 'Cargando...'
                : errorMatriculas
                  ? 'No disponible'
                  : matriculasPendientes}
            </p>
          </Card>
        )}

        <Card title={esAdmin ? "Total de asignaturas" : "Mis asignaturas"}>
          <p className="text-3xl font-bold text-blue-600">
            {loadingAsignaturas
              ? 'Cargando...'
              : errorAsignaturas
                ? 'No disponible'
                : asignaturas.length}
          </p>
        </Card>

        <Card title="Próximos eventos">
          <p className="text-3xl font-bold text-purple-600">
            {loadingEventos
              ? 'Cargando...'
              : errorEventos
                ? 'No disponible'
                : proximosEventos}
          </p>
        </Card>

      </div>
    </>
  )
}