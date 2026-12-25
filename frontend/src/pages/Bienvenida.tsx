import { Link } from "react-router-dom";
const perfiles = [
    { rol: "admin", titulo: "Administrador", icono: "⚙", descripcion: "Gestiona tu propio centro educativo." },
    { rol: "profesor", titulo: "Profesor", icono: "▣", descripcion: "Consulta tus alumnos y asignaturas." },
    { rol: "alumno", titulo: "Alumno", icono: "🎓", descripcion: "Organiza tus estudios y calendario." }
];
export default function Bienvenida() {
    return <main className="min-h-screen bg-slate-900 text-white px-6 py-10">
        <div className="max-w-5xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-blue-300">EduCampus</h1>
            <img src="/einstein.png" alt="Einstein, mascota de EduCampus" className="mx-auto my-6 w-40 h-40 object-contain rounded-2xl motion-safe:animate-pulse" />
            <h2 className="text-2xl font-semibold">¡Bienvenido a EduCampus!</h2>
            <p className="text-slate-300 mt-2">Selecciona tu perfil para comenzar</p>
            <div className="grid gap-5 md:grid-cols-3 mt-8">
                {perfiles.map(p => <section key={p.rol} className="bg-slate-800 border border-slate-700 rounded-2xl p-6 flex flex-col gap-4">
                    <span aria-hidden="true" className="text-4xl text-blue-300">{p.icono}</span>
                    <h3 className="text-xl font-bold">{p.titulo}</h3>
                    <p className="text-slate-300 flex-1">{p.descripcion}</p>
                    <Link className="bg-blue-600 hover:bg-blue-700 rounded-lg p-3 font-semibold" to={"/login?rol=" + p.rol}>Iniciar sesión</Link>
                    <Link className="text-blue-300 hover:underline" to={"/registro?rol=" + p.rol}>Registrarse</Link>
                </section>)}
            </div>
        </div>
    </main>;
}
