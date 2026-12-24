import { useContext } from "react";
import { ProfesorContext } from "../context/ProfesorContextValue";

export function useProfesores() {
    const contexto = useContext(ProfesorContext);

    if (!contexto) {
        throw new Error("ProfesorContext no disponible");
    }

    return contexto;
}