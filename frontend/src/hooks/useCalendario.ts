import { useContext } from "react";
import { CalendarioContext } from "../context/CalendarioContextValue";

export function useCalendario() {
    const context = useContext(CalendarioContext);

    if (!context) {
        throw new Error(
            "useCalendario debe utilizarse dentro de CalendarioProvider"
        );
    }

    return context;
}