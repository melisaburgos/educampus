import { createContext } from "react";
import type {
    Asignatura,
    DatosAsignatura
} from "../types/Asignatura";

interface AsignaturaContextType {
    asignaturas: Asignatura[];
    loading: boolean;
    error: string;

    recargarAsignaturas: () => void;

    agregarAsignatura: (
        datos: DatosAsignatura
    ) => Promise<void>;

    editarAsignatura: (
        id: number,
        datos: DatosAsignatura
    ) => Promise<void>;

    borrarAsignatura: (id: number) => Promise<void>;
}

export const AsignaturaContext =
    createContext<AsignaturaContextType | null>(null);