import Card from './Card'
import { useAlumnos } from '../hooks/useAlumnos'

export default function AlumnoStats() {
  const { alumnos } = useAlumnos()

  return (
    <Card title="Total de alumnos">
      <p className="text-3xl font-bold">
        {alumnos.length}
      </p>
    </Card>
  )
}