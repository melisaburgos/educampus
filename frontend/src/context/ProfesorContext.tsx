import { useState, useEffect, useCallback } from "react";
import type { ReactNode } from "react";
import type { Profesor } from "../types/Profesor";
import { ProfesorContext } from "./ProfesorContextValue";

import {
    obtenerProfesores,
    crearProfesor,
    actualizarProfesor,
    eliminarProfesor
} from "../api/client";

interface ProfesorProviderProps {
    children: ReactNode;
}

export default function ProfesorProvider({
    children
}: ProfesorProviderProps) {

    const [profesores, setProfesores] = useState<Profesor[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [intento, setIntento] = useState(0);

    useEffect(() => {
        let activo = true;

        obtenerProfesores()
            .then(datos => {
                if (activo) setProfesores(datos);
            })
            .catch(error => {
                if (activo) setError(error.message);
            })
            .finally(() => {
                if (activo) setLoading(false);
            });

        return () => {
            activo = false;
        };
    }, [intento]);

    const recargarProfesores = useCallback(() => {
        setLoading(true);
        setError("");
        setIntento(anterior => anterior + 1);
    }, []);

    const agregarProfesor = useCallback(
        async (datos: Omit<Profesor, "id">) => {
            const profesor = await crearProfesor(datos);

            setProfesores(anteriores => [...anteriores, profesor]);
        }, []
    );

    const editarProfesor = useCallback(
        async (id: number, datos: Omit<Profesor, "id">) => {
            const actualizado = await actualizarProfesor(id, datos);

            setProfesores(anteriores =>
                anteriores.map(profesor =>
                    profesor.id === id ? actualizado : profesor
                )
            );
        }, []
    );

    const borrarProfesor = useCallback(async (id: number) => {
        await eliminarProfesor(id);

        setProfesores(anteriores =>
            anteriores.filter(profesor => profesor.id !== id)
        );
    }, []);

    return (
        <ProfesorContext.Provider
            value={{
                profesores,
                loading,
                error,
                recargarProfesores,
                agregarProfesor,
                editarProfesor,
                borrarProfesor
            }}
        >
            {children}
        </ProfesorContext.Provider>
    );
}