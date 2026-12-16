import Card from './Card'
import { useAlumnos } from '../hooks/useAlumnos'

export default function AlumnoStats() {
  const { alumnos, loading, error } = useAlumnos()

  return (
    <Card title="Total de alumnos">
      <p className="text-3xl font-bold">
        {loading ? 'Cargando...' : error ? 'No disponible' : alumnos.length}
      </p>
    </Card>
  )
}