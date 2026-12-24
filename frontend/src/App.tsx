import {
    Routes,
    Route,
    Navigate,
    useLocation,
    useNavigate
} from "react-router-dom";

import { lazy, Suspense } from "react";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

import Inicio from "./pages/Inicio";
import Login from "./pages/Login";
import Registro from "./pages/Registro";

import { useAuth } from "./hooks/useAuth";

import AlumnoProvider from "./context/AlumnoContext";
import ProfesorProvider from "./context/ProfesorContext";
import CalendarioProvider from "./context/CalendarioContext";
import AsignaturaProvider from "./context/AsignaturaContext";
import MatriculaProvider from "./context/MatriculaContext";

const Alumnos = lazy(() => import("./pages/Alumnos"));
const Profesores = lazy(() => import("./pages/Profesores"));
const Matriculas = lazy(() => import("./pages/Matriculas"));
const Asignaturas = lazy(() => import("./pages/Asignaturas"));
const Calendario = lazy(() => import("./pages/Calendario"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
    const location = useLocation();
    const navigate = useNavigate();
    const { usuario, loading } = useAuth();

    const menuItems = [
        { label: "Inicio", path: "/" },
        { label: "Alumnos", path: "/alumnos" },
        { label: "Profesores", path: "/profesores" },
        { label: "Matrículas", path: "/matriculas" },
        { label: "Asignaturas", path: "/asignaturas" },
        { label: "Calendario académico", path: "/calendario" }
    ];

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-900 flex items-center justify-center">
                <p role="status" className="text-white">
                    Comprobando sesión...
                </p>
            </div>
        );
    }

    if (!usuario) {
        return (
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/registro" element={<Registro />} />
                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        );
    }

    return (
        <AlumnoProvider>
            <ProfesorProvider>
                <CalendarioProvider>
                    <AsignaturaProvider>
                        <MatriculaProvider>

                            <div className="min-h-screen bg-slate-900 flex flex-col">

                                <Header
                                    title="EduCampus"
                                    userName={usuario.nombre}
                                    role={
                                        usuario.rol === "admin"
                                            ? "administrador"
                                            : "alumno"
                                    }
                                />

                                <div className="flex flex-1 flex-col md:flex-row">

                                    <Sidebar
                                        items={menuItems}
                                        activePath={location.pathname}
                                        onNavigate={path => navigate(path)}
                                    />

                                    <main className="flex-1 min-w-0 p-6">

                                        <Suspense fallback={
                                            <p role="status" className="text-white">
                                                Cargando página...
                                            </p>
                                        }>

                                            <Routes>
                                                <Route path="/" element={<Inicio />} />

                                                <Route path="/alumnos" element={<Alumnos />} />

                                                <Route path="/profesores" element={<Profesores />} />

                                                <Route path="/matriculas" element={<Matriculas />} />

                                                <Route path="/asignaturas" element={<Asignaturas />} />

                                                <Route path="/calendario" element={<Calendario />} />

                                                <Route path="/login" element={<Navigate to="/" replace />} />

                                                <Route path="/registro" element={<Navigate to="/" replace />} />

                                                <Route path="*" element={<NotFound />} />
                                            </Routes>

                                        </Suspense>

                                    </main>

                                </div>

                                <Footer appName="EduCampus" version="0.1.0" />

                            </div>

                        </MatriculaProvider>
                    </AsignaturaProvider>
                </CalendarioProvider>
            </ProfesorProvider>
        </AlumnoProvider>
    );
}

export default App;