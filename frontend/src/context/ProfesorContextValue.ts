import { createContext } from "react";
import type { Profesor } from "../types/Profesor";

interface ProfesorContextType {
    profesores: Profesor[];
    loading: boolean;
    error: string;
    recargarProfesores: () => void;
    agregarProfesor: (datos: Omit<Profesor, "id">) => Promise<void>;
    editarProfesor: (
        id: number,
        datos: Omit<Profesor, "id">
    ) => Promise<void>
    borrarProfesor: (id: number) => Promise<void>;
}
export const ProfesorContext =
    createContext<ProfesorContextType | null>(null);