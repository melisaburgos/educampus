import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useSearchParams } from "react-router-dom";
import type { RolUsuario } from "../types/Usuario";
import { useAuth } from "../hooks/useAuth";
import PasswordInput from "../components/PasswordInput";

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [params] = useSearchParams();
    const valor = params.get("rol");
    const rol: RolUsuario | undefined = valor === "admin" || valor === "profesor" || valor === "alumno" ? valor : undefined;
    const titulo = rol === "admin" ? "Administrador" : rol === "profesor" ? "Profesor" : rol === "alumno" ? "Alumno" : "";
    const location = useLocation();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [guardando, setGuardando] = useState(false);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (guardando) return;

        setError("");
        setGuardando(true);

        try {
            await login({ email, password, rol });
            navigate("/", { replace: true });

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "No se pudo iniciar sesión"
            );

        } finally {
            setGuardando(false);
        }
    }

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">

            <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-8">

                <h1 className="text-3xl font-bold text-blue-700 text-center mb-2">
                    EduCampus
                </h1>

                <h2 className="text-xl font-semibold text-slate-800 text-center mb-6">
                    Iniciar sesión {titulo && "· " + titulo}
                </h2>

                {location.state?.registrado && (
                    <p role="status" className="text-green-600 mb-4">
                        Cuenta registrada correctamente.
                    </p>
                )}

                {error && (
                    <p role="alert" className="text-red-600 mb-4">
                        {error}
                    </p>
                )}

                <Link to="/" className="block text-center text-blue-600 mb-4">← Elegir perfil</Link>
                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label htmlFor="email" className="block font-medium mb-1">
                            Correo electrónico
                        </label>

                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            autoComplete="email"
                            maxLength={254}
                            required
                            className="w-full border rounded-lg p-3"
                            placeholder="Introduce tu correo"
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block font-medium mb-1">
                            Contraseña
                        </label>

                        <PasswordInput
                         id="password"
                         value={password}
                         onChange={setPassword}
                         autoComplete="current-password"
                         placeholder="Introduce tu contraseña"
                       />
                    </div>

                    <button
                        type="submit"
                        disabled={guardando}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg p-3 font-semibold disabled:opacity-50"
                    >
                        {guardando ? "Iniciando sesión..." : "Iniciar sesión"}
                    </button>

                </form>

 {rol === "admin" ? (
    <p className="text-center text-slate-600 mt-6">
        ¿No tienes cuenta?{" "}
        <Link
            to="/registro?rol=admin"
            className="text-blue-600 font-semibold"
        >
            Regístrate
        </Link>
    </p>
) : (
    <p className="text-center text-slate-600 mt-6">
        ¿No tienes cuenta? Solicita una invitación a tu administrador.
    </p>
)}
            </div>

        </div>
    );
}