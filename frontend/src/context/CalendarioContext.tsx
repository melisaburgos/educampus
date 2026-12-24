import { useState, useEffect, useCallback } from "react";
import type { ReactNode } from "react";
import type { EventoCalendario } from "../types/EventoCalendario";
import { CalendarioContext } from "./CalendarioContextValue";

import {
    obtenerEventos,
    crearEvento,
    actualizarEvento,
    eliminarEvento
} from "../api/client";

interface CalendarioProviderProps {
    children: ReactNode;
}

export default function CalendarioProvider({
    children
}: CalendarioProviderProps) {

    const [eventos, setEventos] = useState<EventoCalendario[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [intento, setIntento] = useState(0);

    useEffect(() => {
        let activo = true;

        obtenerEventos()
            .then(datos => {
                if (activo) setEventos(datos);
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

    const recargarEventos = useCallback(() => {
        setLoading(true);
        setError("");
        setIntento(anterior => anterior + 1);
    }, []);

    const agregarEvento = useCallback(
        async (datos: Omit<EventoCalendario, "id">) => {

            const nuevo = await crearEvento(datos);

            setEventos(anteriores => [...anteriores, nuevo]);
        },
        []
    );

    const editarEvento = useCallback(
        async (
            id: number,
            datos: Omit<EventoCalendario, "id">
        ) => {

            const actualizado = await actualizarEvento(id, datos);

            setEventos(anteriores =>
                anteriores.map(evento =>
                    evento.id === id ? actualizado : evento
                )
            );
        },
        []
    );

    const borrarEvento = useCallback(async (id: number) => {
        await eliminarEvento(id);

        setEventos(anteriores =>
            anteriores.filter(evento => evento.id !== id)
        );
    }, []);

    return (
        <CalendarioContext.Provider
            value={{
                eventos,
                loading,
                error,
                recargarEventos,
                agregarEvento,
                editarEvento,
                borrarEvento
            }}
        >
            {children}
        </CalendarioContext.Provider>
    );
}