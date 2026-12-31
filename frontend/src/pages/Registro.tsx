import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { useSearchParams } from "react-router-dom";
import type { RolUsuario } from "../types/Usuario";
import { useAuth } from "../hooks/useAuth";
import PasswordInput from "../components/PasswordInput";

export default function Registro() {
    const { registro } = useAuth();
    const navigate = useNavigate();
    const [params] = useSearchParams();
    const valor = params.get("rol");
    const rol: RolUsuario | undefined = valor === "admin" || valor === "profesor" || valor === "alumno" ? valor : undefined;
    const titulo = rol === "admin" ? "Administrador" : rol === "profesor" ? "Profesor" : rol === "alumno" ? "Alumno" : "";

    const [nombre, setNombre] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmarPassword, setConfirmarPassword] = useState("");
    const [error, setError] = useState("");
    const [guardando, setGuardando] = useState(false);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (guardando) return;

        setError("");

        if (password !== confirmarPassword) {
            setError("Las contraseñas no coinciden");
            return;
        }

        setGuardando(true);

        try {
            await registro({ nombre, email, password, rol });

            navigate("/login" + (rol ? "?rol=" + rol : ""), {
                replace: true,
                state: { registrado: true }
            });

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "No se pudo registrar el usuario"
            );

        } finally {
            setGuardando(false);
        }
    }
   if (rol !== "admin") {
    return <Navigate to={rol ? `/login?rol=${rol}` : "/"} replace />;
}

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6">

            <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-8">

                <h1 className="text-3xl font-bold text-blue-700 text-center mb-2">
                    EduCampus
                </h1>

                <h2 className="text-xl font-semibold text-slate-800 text-center mb-6">
                    Crear cuenta {titulo && "· " + titulo}
                </h2>

                {error && (
                    <p role="alert" className="text-red-600 mb-4">
                        {error}
                    </p>
                )}

                <Link to="/" className="block text-center text-blue-600 mb-4">← Elegir perfil</Link>
                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label htmlFor="nombre" className="block font-medium mb-1">
                            Nombre
                        </label>

                        <input
                            id="nombre"
                            type="text"
                            value={nombre}
                            onChange={e => setNombre(e.target.value)}
                            autoComplete="name"
                            maxLength={100}
                            required
                            className="w-full border rounded-lg p-3"
                            placeholder="Introduce tu nombre"
                        />
                    </div>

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
                       autoComplete="new-password"
                       minLength={15}
                       placeholder="Mínimo 15 caracteres"
                      />  
                    </div>

                    <div>
                        <label htmlFor="confirmarPassword" className="block font-medium mb-1">
                            Confirmar contraseña
                        </label>

                       <PasswordInput
                        id="confirmarPassword"
                         value={confirmarPassword}
                         onChange={setConfirmarPassword}
                         autoComplete="new-password"
                          minLength={15}
                          placeholder="Repite tu contraseña"
                         /> 
                    </div>

                    <button
                        type="submit"
                        disabled={guardando}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg p-3 font-semibold disabled:opacity-50"
                    >
                        {guardando ? "Registrando..." : "Registrarse"}
                    </button>

                </form>

                <p className="text-center text-slate-600 mt-6">
                    ¿Ya tienes cuenta?{" "}
                    <Link
                        to={"/login" + (rol ? "?rol=" + rol : "")}
                        className="text-blue-600 font-semibold hover:underline"
                    >
                        Iniciar sesión
                    </Link>
                </p>

            </div>

        </div>
    );
}