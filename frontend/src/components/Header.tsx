import { useState } from "react";
import { useAuth } from "../hooks/useAuth";

interface HeaderProps {
    title: string;
    userName: string;
}

export default function Header({ title, userName }: HeaderProps) {
    const { usuario, logout } = useAuth();
    const [cerrando, setCerrando] = useState(false);

    async function handleLogout() {
        if (cerrando) return;

        setCerrando(true);

        try {
            await logout();

        } catch (error) {
            alert(
                error instanceof Error
                    ? error.message
                    : "No se pudo cerrar sesión"
            );

        } finally {
            setCerrando(false);
        }
    }

    return (
        <header className="bg-blue-950 text-white p-6 flex flex-wrap items-center justify-between gap-4">

            <div>
                <h1 className="text-2xl font-bold">{title}</h1>
                <p className="text-blue-200">Gestión académica</p>
            </div>

            <div className="flex items-center gap-4">

                <div className="bg-blue-700 rounded-full w-10 h-10 flex items-center justify-center font-bold">
                    {userName.charAt(0).toUpperCase()}
                </div>

                <div>
                    <p className="font-semibold">{userName}</p>
                    <p className="text-sm text-blue-200 capitalize">
    {usuario?.rol === "admin"
        ? "Administrador"
        : usuario?.rol === "profesor"
            ? "Profesor"
            : usuario?.rol === "alumno"
                ? "Alumno"
                : "Rol no disponible"}
                </p>
                        Mi espacio académico

                </div>

                <button
                    onClick={handleLogout}
                    disabled={cerrando}
                    className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg disabled:opacity-50"
                >
                    {cerrando ? "Cerrando..." : "Cerrar sesión"}
                </button>

            </div>

        </header>
    );
}
