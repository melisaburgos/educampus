import { useContext } from "react";
import { AsignaturaContext } from "../context/AsignaturaContextValue";

export function useAsignaturas() {
    const contexto = useContext(AsignaturaContext);

    if (!contexto) {
        throw new Error(
            "useAsignaturas debe utilizarse dentro de AsignaturaProvider"
        );
    }
    return contexto;
}