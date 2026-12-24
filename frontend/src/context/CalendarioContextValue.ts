import { createContext } from "react";
import type { EventoCalendario } from "../types/EventoCalendario";

interface CalendarioContextType {
    eventos: EventoCalendario[];
    loading: boolean;
    error: string;

    recargarEventos: () => void;

    agregarEvento: (
        datos: Omit<EventoCalendario, "id">
    ) => Promise<void>;

    editarEvento: (
        id: number,
        datos: Omit<EventoCalendario, "id">
    ) => Promise<void>;

    borrarEvento: (id: number) => Promise<void>;
}

export const CalendarioContext =
    createContext<CalendarioContextType | null>(null);