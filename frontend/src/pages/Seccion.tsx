interface SeccionProps {
  titulo: string
}

export default function Seccion({ titulo }: SeccionProps) {
  return (
    <div className="bg-white rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-4">
        {titulo}
      </h2>
      <p>Sección en desarrollo.</p>
    </div>
  )
}