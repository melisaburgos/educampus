import { useState, useEffect, useCallback } from "react";
import type { ReactNode } from "react";
import type {
    Matricula,
    DatosMatricula
} from "../types/Matricula";

import { MatriculaContext } from "./MatriculaContextValue";

import {
    obtenerMatriculas,
    crearMatricula,
    actualizarMatricula,
    eliminarMatricula
} from "../api/client";

interface MatriculaProviderProps {
    children: ReactNode;
}

export default function MatriculaProvider({
    children
}: MatriculaProviderProps) {

    const [matriculas, setMatriculas] = useState<Matricula[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [intento, setIntento] = useState(0);

    useEffect(() => {
        let activo = true;

        obtenerMatriculas()
            .then((datos) => {
                if (activo) setMatriculas(datos);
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

    const recargarMatriculas = useCallback(() => {
        setLoading(true);
        setError("");
        setIntento((anterior) => anterior + 1);
    }, []);

    const agregarMatricula = useCallback(
        async (datos: DatosMatricula) => {
            const nueva = await crearMatricula(datos);

            setMatriculas((anteriores) => [
                ...anteriores,
                nueva
            ]);
        }, []
    );

    const editarMatricula = useCallback(
        async (id: number, datos: DatosMatricula) => {
            const actualizada = await actualizarMatricula(id, datos);

            setMatriculas((anteriores) =>
                anteriores.map((matricula) =>
                    matricula.id === id
                        ? actualizada
                        : matricula
                )
            );
        }, []
    );

    const borrarMatricula = useCallback(
        async (id: number) => {
            await eliminarMatricula(id);

            setMatriculas((anteriores) =>
                anteriores.filter((matricula) =>
                    matricula.id !== id
                )
            );
        }, []
    );

    return (
        <MatriculaContext.Provider
            value={{
                matriculas,
                loading,
                error,
                recargarMatriculas,
                agregarMatricula,
                editarMatricula,
                borrarMatricula
            }}
        >
            {children}
        </MatriculaContext.Provider>
    );
}