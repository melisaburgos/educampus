import { useState, useContext } from 'react'
import Button from './components/Button'
import Input from './components/Input'
import Card from './components/Card'
import DataTable from './components/DataTable'
import type { Alumno } from './types/Alumno'
import SearchBar from './components/SearchBar'
import StatusBadge from './components/StatusBadge'
import Modal from './components/Modal'
import AlumnoForm from './components/AlumnoForm'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import { AlumnoContext } from './context/AlumnoContextValue'

function App() {
  const [nombre, setNombre] = useState('')
  const [busqueda, setBusqueda] = useState('')
  const [modalAbierto, setModalAbierto] = useState(false)
  const [activePath, setActivePath] = useState('/')

  const menuItems = [
  { label: 'Inicio', path: '/' },
  { label: 'Alumnos', path: '/alumnos' },
  { label: 'Profesores', path: '/profesores' },
  { label: 'Matrículas', path: '/matriculas' },
  { label: 'Asignaturas', path: '/asignaturas' },
  { label: 'Calendario académico', path: '/calendario' },
]
const contexto = useContext(AlumnoContext)

if (!contexto) {
  throw new Error('AlumnoContext no disponible')
}

const { alumnos, agregarAlumno } = contexto

const registrarAlumno = (datos: Omit<Alumno, 'id'>) => {
  agregarAlumno(datos)
  setBusqueda('')
  setModalAbierto(false)
}

const normalizar = (texto: string) =>
  texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

const alumnosFiltrados = alumnos.filter((alumno) =>
  normalizar(
    `${alumno.nombre} ${alumno.apellidos} ${alumno.estudios} ${alumno.estado}`
  ).includes(normalizar(busqueda.trim()))
)
  return (
    <div className="min-h-screen bg-slate-900">
  <Header
    title="EduCampus"
    userName="Melisa"
    role="administrador"
  />
  <div className="flex flex-col md:flex-row">
  <Sidebar
    items={menuItems}
    activePath={activePath}
    onNavigate={setActivePath}
  />

  <main className="flex-1 min-w-0 p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <Card title="Total de alumnos">
        <p className="text-3xl font-bold">150</p>
      </Card>
      <Card title="Profesores">
        <p className="text-3xl font-bold">24</p>
      </Card>
      <Card title="Matriculas activas">
        <p className="text-3xl font-bold text-green-600">132</p>
      </Card>
      <Card title="Matriculas pendientes">
        <p className="text-3xl font-bold text-amber-600">18</p>
      </Card>
    </div>
    <div className="mb-8">
  <h2 className="text-2xl font-bold text-white mb-4">
    Gestión de alumnos
  </h2>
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

  <DataTable
    data={alumnosFiltrados}
    columns={[
      { header: 'ID', render: (alumno) => alumno.id },
      { header: 'Nombre', render: (alumno) => alumno.nombre },
      { header: 'Apellidos', render: (alumno) => alumno.apellidos },
      { header: 'Estudios', render: (alumno) => alumno.estudios },
      {
  header: 'Estado',
  render: (alumno) => <StatusBadge status={alumno.estado} />,
},
    ]}
  />
</div>
      <div className="bg-white p-6 rounded-lg mb-6 max-w-md">
        <Input
        name="nombre"
        label="Nombre del alumno"
        placeholder="Introduce el nombre"
        value={nombre}
        onChange={setNombre}
        required
        />
      </div>

      <div className="flex flex-wrap gap-4">
        <Button onClick={() => alert('Datos guardados')}>
          Guardar
        </Button>

        <Button 
        variant="secondary">
          Cancelar
        </Button>

        <Button variant="danger">
          Eliminar
        </Button>

               <Button disabled>
          Desactivado
        </Button>
      </div>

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
</main>
</div>
<Footer appName="EduCampus" version="0.1.0" />

</div>
  )
}
export default App