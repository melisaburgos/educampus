import { useAuth } from "../hooks/useAuth";
import { useState, useMemo } from 'react'
import Button from '../components/Button'
import DataTable from '../components/DataTable'
import SearchBar from '../components/SearchBar'
import StatusBadge from '../components/StatusBadge'
import Modal from '../components/Modal'
import AlumnoForm from '../components/AlumnoForm'
import { useAlumnos } from '../hooks/useAlumnos'
import type { Alumno } from '../types/Alumno'
import InvitacionModal from "../components/InvitacionModal";

const normalizar = (texto: string) =>
  texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

export default function Alumnos() {
    const { usuario } = useAuth();
    const puedeEditar = usuario?.rol === "admin";
    const puedeVerCorreo = puedeEditar || usuario?.rol === "alumno";
  const [busqueda, setBusqueda] = useState('')
  const [modalAbierto, setModalAbierto] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [alumnoSeleccionado, setAlumnoSeleccionado] = useState<Alumno | null>(null)
  const [alumnoInvitado, setAlumnoInvitado] =
  useState<Alumno | null>(null);
  const { alumnos, agregarAlumno, editarAlumno, borrarAlumno, loading, error, recargarAlumnos } = useAlumnos()

const registrarAlumno = async (datos: Omit<Alumno, 'id'>) => {
    if (alumnoSeleccionado) {
        await editarAlumno(alumnoSeleccionado.id, datos)
        setMensaje('Alumno actualizado correctamente.')
    } else {
        await agregarAlumno(datos)
        setMensaje('Alumno registrado correctamente.')
    }

    setBusqueda('')
    setModalAbierto(false)
    setAlumnoSeleccionado(null)
}
const abrirEdicion = (alumno: Alumno) => {
    setAlumnoSeleccionado(alumno)
    setModalAbierto(true)
}

const confirmarEliminacion = async (id: number) => {
    if (!window.confirm('¿Deseas eliminar este alumno?')) return

    setMensaje('')

    try {
        await borrarAlumno(id)
        setMensaje('Alumno eliminado correctamente.')
    } catch (error) {
        window.alert(error instanceof Error ? error.message : 'Error al eliminar alumno.')
    }
}

  const alumnosFiltrados = useMemo(() => {
    const termino = normalizar(busqueda.trim())

    return alumnos.filter((alumno) =>
      normalizar(
        `${alumno.nombre} ${alumno.apellidos} ${puedeVerCorreo ? alumno.email ?? "" : ""} ${alumno.estudios} ${alumno.estado}`
      ).includes(termino)
    )
  }, [alumnos, busqueda, puedeVerCorreo])

  return (
    <>
      <h2 className="text-2xl font-bold text-white mb-4">
        {usuario?.rol === "alumno" ? "Mi ficha académica" : usuario?.rol === "profesor" ? "Mis alumnos" : "Gestión de alumnos"}
      </h2>
      {mensaje && (
    <p role="status" className="bg-green-100 text-green-700 p-3 rounded-lg mb-4">
        {mensaje}
    </p>
)}

      <div className="bg-white rounded-lg p-4 mb-4">
        {puedeEditar && (<div className="mb-4">
          <Button onClick={() => setModalAbierto(true)}>
            Nuevo alumno
          </Button>
        </div>)}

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
          ...(puedeVerCorreo ? [{
            header: 'Email',
            render: (alumno: Alumno) => alumno.email || 'Sin correo',
          }] : []),
          { header: 'Estudios', render: (alumno) => alumno.estudios },
          {
            header: 'Estado',
            render: (alumno) => (
              <StatusBadge status={alumno.estado} />
            ),
          },
        ...(puedeEditar ? [{
                            header: "Acciones",
    render: (alumno: Alumno) => (
        <div className="flex gap-2">
            <Button onClick={() => abrirEdicion(alumno)}>
                Editar
            </Button>
            <Button
                variant="danger"
                onClick={() => confirmarEliminacion(alumno.id)}
            >
                Eliminar
            </Button>
      {alumno.estado === "alta" &&
    alumno.cuenta_vinculada === false && (
        <Button
            variant="secondary"
            onClick={() => setAlumnoInvitado(alumno)}
        >
            Generar invitación
        </Button>
)}

{alumno.cuenta_vinculada === true && (
    <span className="text-green-700 text-sm font-medium">
        ✓ Cuenta activada
    </span>
)}
        </div>
    ),
}] : []),
]}
      />

)}

   <Modal
    isOpen={puedeEditar && modalAbierto}
    title={alumnoSeleccionado ? 'Editar alumno' : 'Registrar alumno'}
    onClose={() => {
        setModalAbierto(false)
        setAlumnoSeleccionado(null)
    }}
>
    {puedeEditar && modalAbierto && (
        <AlumnoForm
            alumno={alumnoSeleccionado ?? undefined}
            onSave={registrarAlumno}
            onCancel={() => {
                setModalAbierto(false)
                setAlumnoSeleccionado(null)
            }}
        />
    )}
</Modal>   
{puedeEditar && alumnoInvitado && (
    <InvitacionModal
        tipo="alumno"
        fichaId={alumnoInvitado.id}
        nombre={`${alumnoInvitado.nombre} ${alumnoInvitado.apellidos}`}
        email={alumnoInvitado.email ?? ""}
        onClose={() => {
            setAlumnoInvitado(null)
            recargarAlumnos()
        }}
    />
)}
    </>
  )
}