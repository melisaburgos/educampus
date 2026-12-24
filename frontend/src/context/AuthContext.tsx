import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { AuthContext } from "./AuthContextValue";

import type {
    Usuario,
    DatosLogin,
    DatosRegistro
} from "../types/Usuario";

import {
    iniciarSesion,
    registrarUsuario,
    obtenerSesion,
    cerrarSesion
} from "../api/client";

export function AuthProvider({ children }: { children: ReactNode }) {
    const [usuario, setUsuario] = useState<Usuario | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let activo = true;

        async function comprobarSesion() {
            try {
                const usuarioActual = await obtenerSesion();

                if (activo) {
                    setUsuario(usuarioActual);
                }

            } catch {
                if (activo) {
                    setError("No se pudo comprobar la sesión");
                }

            } finally {
                if (activo) {
                    setLoading(false);
                }
            }
        }

        comprobarSesion();

        return () => {
            activo = false;
        };
    }, []);

    async function login(datos: DatosLogin) {
        const usuarioActual = await iniciarSesion(datos);

        setUsuario(usuarioActual);
        setError(null);
    }

    async function registro(datos: DatosRegistro) {
        await registrarUsuario(datos);
    }

    async function logout() {
        await cerrarSesion();

        setUsuario(null);
        setError(null);
    }

    return (
        <AuthContext.Provider
            value={{
                usuario,
                loading,
                error,
                login,
                registro,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}