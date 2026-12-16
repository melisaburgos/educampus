import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="text-center text-white py-16">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <h2 className="text-2xl mb-6">
        Página no encontrada
      </h2>

      <Link to="/" className="bg-blue-600 px-6 py-3 rounded-lg">
        Volver al inicio
      </Link>
    </div>
  )
}