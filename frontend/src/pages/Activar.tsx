import { useState } from "react";
import type { FormEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { activarCuenta } from "../api/client";
import Input from "../components/Input";
import Button from "../components/Button";
import type { Usuario } from "../types/Usuario";
import { useAuth } from "../hooks/useAuth";

export default function Activar() {

    const location = useLocation();
    const navigate = useNavigate();
    const { usuario: usuarioActual, logout } = useAuth();

    const token = new URLSearchParams(
        location.hash.slice(1)
    ).get("token") ?? "";

    const [password, setPassword] = useState("");
    const [confirmarPassword, setConfirmarPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [cuentaActivada, setCuentaActivada] =
        useState<Usuario | null>(null);

    const tokenValido = /^[a-f0-9]{64}$/.test(token);

    const handleSubmit = async (event: FormEvent) => {
        event.preventDefault();

        if (loading) return;

        setError("");

        if (!tokenValido) {
            setError("El enlace de activación no es válido.");
            return;
        }

        if (password.length < 15 || password.length > 128) {
            setError("La contraseña debe tener entre 15 y 128 caracteres.");
            return;
        }

        if (password !== confirmarPassword) {
            setError("Las contraseñas no coinciden.");
            return;
        }

        setLoading(true);

        try {
            const usuario = await activarCuenta(token, password);

            setCuentaActivada(usuario);
            setPassword("");
            setConfirmarPassword("");

            navigate("/activar", { replace: true });

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "No se pudo activar la cuenta."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-900 p-6">

            <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">

                <h1 className="text-3xl font-bold text-blue-700 text-center mb-3">
                    EduCampus
                </h1>

                <h2 className="text-xl font-semibold text-slate-900 text-center mb-6">
                    Activar cuenta
                </h2>

                {cuentaActivada ? (
                    <div className="space-y-4">

                        <p className="text-green-700 font-semibold">
                            Cuenta activada correctamente.
                        </p>

                        <p className="text-slate-700">
                            Bienvenido/a, {cuentaActivada.nombre}.
                            Ya puedes acceder a tu espacio académico.
                        </p>

                       {error && (
    <p role="alert" className="text-red-600">
        {error}
    </p>
)}

<Button
    disabled={loading}
    onClick={async () => {
        if (loading) return;

        setLoading(true);
        setError("");

        try {
            if (usuarioActual) {
                await logout();
            }

            navigate(
                `/login?rol=${cuentaActivada.rol}`,
                { replace: true }
            );
        } catch {
            setError("No se pudo cerrar la sesión anterior.");
        } finally {
            setLoading(false);
        }
    }}
>
    {loading
        ? "Preparando acceso..."
        : usuarioActual
            ? "Cerrar sesión anterior e iniciar sesión"
            : "Iniciar sesión"}
</Button>

                    </div>
                ) : !tokenValido ? (

                    <p className="text-red-600">
                        El enlace de activación no es válido.
                        Solicita una nueva invitación al administrador.
                    </p>

                ) : (

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <p className="text-slate-600">
                            Establece tu contraseña para acceder
                            a tu espacio académico.
                        </p>

                        {error && (
                            <p role="alert" className="text-red-600">
                                {error}
                            </p>
                        )}

                        <Input
                            name="password"
                            label="Nueva contraseña"
                            type="password"
                            value={password}
                            onChange={setPassword}
                            disabled={loading}
                            required
                        />

                        <Input
                            name="confirmarPassword"
                            label="Confirmar contraseña"
                            type="password"
                            value={confirmarPassword}
                            onChange={setConfirmarPassword}
                            disabled={loading}
                            required
                        />

                        <p className="text-sm text-slate-500">
                            La contraseña debe tener entre
                            15 y 128 caracteres.
                        </p>

                        <Button type="submit" disabled={loading}>
                            {loading
                                ? "Activando cuenta..."
                                : "Activar cuenta"}
                        </Button>

                    </form>
                )}

            </div>
        </div>
    );
}