import { createContext } from "react";
import type {
    Matricula,
    DatosMatricula
} from "../types/Matricula";

interface MatriculaContextType {
    matriculas: Matricula[];
    loading: boolean;
    error: string;

    recargarMatriculas: () => void;

    agregarMatricula: (
        datos: DatosMatricula
    ) => Promise<void>;

    editarMatricula: (
        id: number,
        datos: DatosMatricula
    ) => Promise<void>;

    borrarMatricula: (id: number) => Promise<void>;
}

export const MatriculaContext =
    createContext<MatriculaContextType | null>(null);