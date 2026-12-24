import { useState, useEffect, useCallback } from "react";
import type { ReactNode } from "react";
import type {
    Asignatura,
    DatosAsignatura
} from "../types/Asignatura";

import { AsignaturaContext } from "./AsignaturaContextValue";

import {
    obtenerAsignaturas,
    crearAsignatura,
    actualizarAsignatura,
    eliminarAsignatura
} from "../api/client";

interface AsignaturaProviderProps {
    children: ReactNode;
}

export default function AsignaturaProvider({
    children
}: AsignaturaProviderProps) {

    const [asignaturas, setAsignaturas] = useState<Asignatura[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [intento, setIntento] = useState(0);

    useEffect(() => {
        let activo = true;

        obtenerAsignaturas()
            .then((datos) => {
                if (activo) setAsignaturas(datos);
            })
            .catch((error) => {
                if (activo) setError(error.message);
            })
            .finally(() => {
                if (activo) setLoading(false);
            });

        return () => {
            activo = false;
        };
    }, [intento]);

    const recargarAsignaturas = useCallback(() => {
        setLoading(true);
        setError("");
        setIntento((anterior) => anterior + 1);
    }, []);

    const agregarAsignatura = useCallback(
        async (datos: DatosAsignatura) => {
            const nueva = await crearAsignatura(datos);

            setAsignaturas((anteriores) => [
                ...anteriores,
                nueva
            ]);
        }, []
    );

    const editarAsignatura = useCallback(
        async (id: number, datos: DatosAsignatura) => {
            const actualizada = await actualizarAsignatura(id, datos);

            setAsignaturas((anteriores) =>
                anteriores.map((asignatura) =>
                    asignatura.id === id
                        ? actualizada
                        : asignatura
                )
            );
        }, []
    );

    const borrarAsignatura = useCallback(
        async (id: number) => {
            await eliminarAsignatura(id);

            setAsignaturas((anteriores) =>
                anteriores.filter((asignatura) =>
                    asignatura.id !== id
                )
            );
        }, []
    );

    return (
        <AsignaturaContext.Provider
            value={{
                asignaturas,
                loading,
                error,
                recargarAsignaturas,
                agregarAsignatura,
                editarAsignatura,
                borrarAsignatura
            }}
        >
            {children}
        </AsignaturaContext.Provider>
    );
}