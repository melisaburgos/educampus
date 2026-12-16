import { useState, useMemo } from 'react'
import Button from '../components/Button'
import DataTable from '../components/DataTable'
import SearchBar from '../components/SearchBar'
import StatusBadge from '../components/StatusBadge'
import Modal from '../components/Modal'
import AlumnoForm from '../components/AlumnoForm'
import { useAlumnos } from '../hooks/useAlumnos'
import type { Alumno } from '../types/Alumno'

const normalizar = (texto: string) =>
  texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

export default function Alumnos() {
  const [busqueda, setBusqueda] = useState('')
  const [modalAbierto, setModalAbierto] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const { alumnos, agregarAlumno, loading, error, recargarAlumnos } = useAlumnos()

 const registrarAlumno = async (datos: Omit<Alumno, 'id'>) => {
  await agregarAlumno(datos)
  setBusqueda('')
  setModalAbierto(false)
  setMensaje('Alumno registrado correctamente.')
}


  const alumnosFiltrados = useMemo(() => {
    const termino = normalizar(busqueda.trim())

    return alumnos.filter((alumno) =>
      normalizar(
        `${alumno.nombre} ${alumno.apellidos} ${alumno.estudios} ${alumno.estado}`
      ).includes(termino)
    )
  }, [alumnos, busqueda])

  return (
    <>
      <h2 className="text-2xl font-bold text-white mb-4">
        Gestión de alumnos
      </h2>
      {mensaje && (
    <p role="status" className="bg-green-100 text-green-700 p-3 rounded-lg mb-4">
        {mensaje}
    </p>
)}

      <div className="bg-white rounded-lg p-4 mb-4">
        <div className="mb-4">
          <Button onClick={() => setModalAbierto(true)}>
            Nuevo alumno
          </Button>
        </div>

        <SearchBar
          value={busqueda}
          onChange={setBusqueda}
          placeholder="Buscar alumno..."
        />
      </div>
{loading && (
  <p role="status" className="text-white">
    Cargando alumnos...
  </p>
)}

{error && (
  <div role="alert" className="bg-red-100 text-red-700 p-4 rounded-lg mb-4">
    <p>{error}</p>
    <Button onClick={recargarAlumnos}>
      Reintentar
    </Button>
  </div>
)}
{!loading && !error && (
      <DataTable
        data={alumnosFiltrados}
        columns={[
          { header: 'ID', render: (alumno) => alumno.id },
          { header: 'Nombre', render: (alumno) => alumno.nombre },
          { header: 'Apellidos', render: (alumno) => alumno.apellidos },
          { header: 'Estudios', render: (alumno) => alumno.estudios },
          {
            header: 'Estado',
            render: (alumno) => (
              <StatusBadge status={alumno.estado} />
            ),
          },
        ]}
      />
)}

      <Modal
        isOpen={modalAbierto}
        title="Registrar alumno"
        onClose={() => setModalAbierto(false)}
      >
        {modalAbierto && (
          <AlumnoForm
            onSave={registrarAlumno}
            onCancel={() => setModalAbierto(false)}
          />
        )}
      </Modal>
    </>
  )
}