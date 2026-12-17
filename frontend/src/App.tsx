import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import Inicio from './pages/Inicio'
const Alumnos = lazy(() => import('./pages/Alumnos'))
const Seccion = lazy(() => import('./pages/Seccion'))
const NotFound = lazy(() => import('./pages/NotFound'))
import { lazy, Suspense } from 'react'

function App() {
  const location = useLocation()
  const navigate = useNavigate()

  const menuItems = [
    { label: 'Inicio', path: '/' },
    { label: 'Alumnos', path: '/alumnos' },
    { label: 'Profesores', path: '/profesores' },
    { label: 'Matrículas', path: '/matriculas' },
    { label: 'Asignaturas', path: '/asignaturas' },
    { label: 'Calendario académico', path: '/calendario' },
  ]

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col">
      <Header
        title="EduCampus"
        userName="Melisa"
        role="administrador"
      />

      <div className="flex flex-1 flex-col md:flex-row">
        <Sidebar
          items={menuItems}
          activePath={location.pathname}
          onNavigate={(path) => navigate(path)}
        />

        <main className="flex-1 min-w-0 p-6">
          <Suspense fallback={<p role="status">Cargando página...</p>}>
          <Routes>
            <Route path="/" element={<Inicio />} />

            <Route path="/alumnos" element={<Alumnos />} />

            <Route
              path="/profesores"
              element={<Seccion titulo="Profesores" />}
            />

            <Route
              path="/matriculas"
              element={<Seccion titulo="Matrículas" />}
            />

            <Route
              path="/asignaturas"
              element={<Seccion titulo="Asignaturas" />}
            />

            <Route
              path="/calendario"
              element={<Seccion titulo="Calendario académico" />}
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </main>
      </div>

      <Footer appName="EduCampus" version="0.1.0" />
    </div>
  )
}

export default App