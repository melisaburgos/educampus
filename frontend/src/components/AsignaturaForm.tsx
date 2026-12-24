import { useState } from "react";
import type { Asignatura, DatosAsignatura } from "../types/Asignatura";
import type { Profesor } from "../types/Profesor";
import Input from "./Input";
import Button from "./Button";

interface AsignaturaFormProps {
    asignatura?: Asignatura;
    profesores: Profesor[];
    onSave: (datos: DatosAsignatura) => Promise<void>;
    onCancel: () => void;
}

export default function AsignaturaForm({
    asignatura,
    profesores,
    onSave,
    onCancel
}: AsignaturaFormProps) {

    const [nombre, setNombre] = useState(asignatura?.nombre ?? "");
    const [codigo, setCodigo] = useState(asignatura?.codigo ?? "");
    const [estudios, setEstudios] = useState<Asignatura["estudios"]>(
        asignatura?.estudios ?? "DAM"
    );
    const [profesorId, setProfesorId] = useState(
        asignatura?.profesor_id?.toString() ?? ""
    );

    const [error, setError] = useState("");
    const [guardando, setGuardando] = useState(false);

    const guardar = async () => {
        if (guardando) return;

        setError("");

        if (!nombre.trim() || !codigo.trim()) {
            setError("Completa los campos obligatorios.");
            return;
        }

        setGuardando(true);

        try {
            await onSave({
                nombre: nombre.trim(),
                codigo: codigo.trim().toUpperCase(),
                estudios,
                profesor_id: profesorId ? Number(profesorId) : null
            });
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "No se pudo guardar la asignatura."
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
                <p className="text-red-600">{error}</p>
            )}

            <Input
                name="nombre"
                label="Nombre de la asignatura"
                value={nombre}
                onChange={setNombre}
                required
            />

            <Input
                name="codigo"
                label="Código"
                value={codigo}
                onChange={setCodigo}
                required
            />

            <div>
                <label htmlFor="estudios" className="block mb-2">
                    Estudios
                </label>

                <select
                    id="estudios"
                    value={estudios}
                    onChange={(e) =>
                        setEstudios(e.target.value as Asignatura["estudios"])
                    }
                    className="w-full border rounded-lg p-3"
                >
                    <option value="DAM">DAM</option>
                    <option value="DAW">DAW</option>
                </select>
            </div>

            <div>
                <label htmlFor="profesor" className="block mb-2">
                    Profesor
                </label>

                <select
                    id="profesor"
                    value={profesorId}
                    onChange={(e) => setProfesorId(e.target.value)}
                    className="w-full border rounded-lg p-3"
                >
                    <option value="">Sin asignar</option>

                    {profesores.map((profesor) => (
                        <option key={profesor.id} value={profesor.id}>
                            {profesor.nombre} {profesor.apellidos}
                        </option>
                    ))}
                </select>
            </div>

            <div className="flex justify-end gap-3">
                <Button
                    type="button"
                    variant="secondary"
                    onClick={onCancel}
                    disabled={guardando}
                >
                    Cancelar
                </Button>

                <Button type="submit" disabled={guardando}>
                    {guardando ? "Guardando..." : "Guardar asignatura"}
                </Button>
            </div>
        </form>
    );
}