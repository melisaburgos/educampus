import { useState } from "react";
import type { EventoCalendario } from "../types/EventoCalendario";
import Button from "./Button";

interface EventoCalendarioFormProps {
    evento?: EventoCalendario;
    onSave: (datos: Omit<EventoCalendario, "id">) => Promise<void>;
    onCancel: () => void;
}

function fechaLocal(fecha?: string): string {
    if (!fecha) return "";

    const date = new Date(fecha);
    const offset = date.getTimezoneOffset() * 60000;

    return new Date(date.getTime() - offset)
        .toISOString()
        .slice(0, 16);
}

export default function EventoCalendarioForm({
    evento,
    onSave,
    onCancel
}: EventoCalendarioFormProps) {

    const [titulo, setTitulo] = useState(evento?.titulo ?? "");
    const [descripcion, setDescripcion] = useState(evento?.descripcion ?? "");

    const [fechaInicio, setFechaInicio] = useState(
        fechaLocal(evento?.fecha_inicio)
    );

    const [fechaFin, setFechaFin] = useState(
        fechaLocal(evento?.fecha_fin)
    );

    const [error, setError] = useState("");
    const [guardando, setGuardando] = useState(false);

    const guardar = async () => {
        if (guardando) return;

        setError("");

        if (!titulo.trim() || !fechaInicio || !fechaFin) {
            setError("Completa los campos obligatorios.");
            return;
        }

        const inicio = new Date(fechaInicio);
        const fin = new Date(fechaFin);

        if (fin < inicio) {
            setError("La fecha de fin no puede ser anterior a la de inicio.");
            return;
        }

        setGuardando(true);

        try {
            await onSave({
                titulo: titulo.trim(),
                descripcion: descripcion.trim() || null,
                fecha_inicio: inicio.toISOString(),
                fecha_fin: fin.toISOString()
            });
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "No se pudo guardar el evento."
            );
        } finally {
            setGuardando(false);
        }
    };

    return (
        <form
            className="space-y-4"
            onSubmit={(event) => {
                event.preventDefault();
                void guardar();
            }}
        >
            {error && (
                <p className="text-red-600" role="alert">
                    {error}
                </p>
            )}

            <label className="block">
                Título
                <input
                    type="text"
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                    className="w-full border rounded-lg p-2 mt-1"
                    required
                />
            </label>

            <label className="block">
                Descripción
                <textarea
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                    className="w-full border rounded-lg p-2 mt-1"
                    rows={3}
                />
            </label>

            <label className="block">
                Fecha y hora de inicio
                <input
                    type="datetime-local"
                    value={fechaInicio}
                    onChange={(e) => setFechaInicio(e.target.value)}
                    className="w-full border rounded-lg p-2 mt-1"
                    required
                />
            </label>

            <label className="block">
                Fecha y hora de fin
                <input
                    type="datetime-local"
                    value={fechaFin}
                    onChange={(e) => setFechaFin(e.target.value)}
                    className="w-full border rounded-lg p-2 mt-1"
                    required
                />
            </label>

            <div className="flex justify-end gap-2">
                <Button
                    variant="secondary"
                    onClick={onCancel}
                    disabled={guardando}
                >
                    Cancelar
                </Button>

                <Button
                    type="submit"
                    disabled={guardando}
                >
                    {guardando ? "Guardando..." : "Guardar evento"}
                </Button>
            </div>
        </form>
    );
}