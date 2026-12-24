import { useContext } from "react";
import { MatriculaContext } from "../context/MatriculaContextValue";

export function useMatriculas() {
    const contexto = useContext(MatriculaContext);

    if (!contexto) {
        throw new Error(
            "useMatriculas debe utilizarse dentro de MatriculasProvider"
        );
    }
    return contexto;
}