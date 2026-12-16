import Card from '../components/Card'
import AlumnoStats from '../components/AlumnoStats'

export default function Inicio() {
  return (
    <>
      <h2 className="text-2xl font-bold text-white mb-6">
        Inicio
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <AlumnoStats />

        <Card title="Profesores">
          <p className="text-3xl font-bold">24</p>
        </Card>

        <Card title="Matrículas activas">
          <p className="text-3xl font-bold text-green-600">132</p>
        </Card>

        <Card title="Matrículas pendientes">
          <p className="text-3xl font-bold text-amber-600">18</p>
        </Card>
      </div>
    </>
  )
}