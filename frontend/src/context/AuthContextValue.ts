import { createContext } from "react";
import type {
    Usuario,
    DatosLogin,
    DatosRegistro
} from "../types/Usuario";

export interface AuthContextType {
    usuario: Usuario | null;
    loading: boolean;
    error: string | null;

    login: (datos: DatosLogin) => Promise<void>;
    registro: (datos: DatosRegistro) => Promise<void>;
    logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(
    undefined
);