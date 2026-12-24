import { useState } from "react";
import type { Matricula, DatosMatricula } from "../types/Matricula";
import type { Alumno } from "../types/Alumno";
import type { Asignatura } from "../types/Asignatura";
import Input from "./Input";
import Button from "./Button";

interface MatriculaFormProps {
    matricula?: Matricula;
    alumnos: Alumno[];
    asignaturas: Asignatura[];
    onSave: (datos: DatosMatricula) => Promise<void>;
    onCancel: () => void;
}

function fechaActual(): string {
    const hoy = new Date();
    const anio = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, "0");
    const dia = String(hoy.getDate()).padStart(2, "0");

    return `${anio}-${mes}-${dia}`;
}

export default function MatriculaForm({
    matricula,
    alumnos,
    asignaturas,
    onSave,
    onCancel
}: MatriculaFormProps) {

    const [alumnoId, setAlumnoId] = useState(
        matricula?.alumno_id.toString() ?? ""
    );

    const [asignaturaId, setAsignaturaId] = useState(
        matricula?.asignatura_id.toString() ?? ""
    );

    const [fecha, setFecha] = useState(
        matricula?.fecha ?? fechaActual()
    );

    const [estado, setEstado] = useState<Matricula["estado"]>(
        matricula?.estado ?? "activa"
    );

    const [error, setError] = useState("");
    const [guardando, setGuardando] = useState(false);

    const guardar = async () => {
        if (guardando) return;

        setError("");

        if (!alumnoId || !asignaturaId || !fecha) {
            setError("Completa todos los campos obligatorios.");
            return;
        }

        setGuardando(true);

        try {
            await onSave({
                alumno_id: Number(alumnoId),
                asignatura_id: Number(asignaturaId),
                fecha,
                estado
            });
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "No se pudo guardar la matrícula."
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

            <div>
                <label htmlFor="alumno" className="block mb-2">
                    Alumno
                </label>

                <select
                    id="alumno"
                    value={alumnoId}
                    onChange={(e) => setAlumnoId(e.target.value)}
                    className="w-full border rounded-lg p-3"
                    required
                >
                    <option value="">Selecciona un alumno</option>

                    {alumnos.map((alumno) => (
                        <option key={alumno.id} value={alumno.id}>
                            {alumno.nombre} {alumno.apellidos}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label htmlFor="asignatura" className="block mb-2">
                    Asignatura
                </label>

                <select
                    id="asignatura"
                    value={asignaturaId}
                    onChange={(e) => setAsignaturaId(e.target.value)}
                    className="w-full border rounded-lg p-3"
                    required
                >
                    <option value="">Selecciona una asignatura</option>

                    {asignaturas.map((asignatura) => (
                        <option key={asignatura.id} value={asignatura.id}>
                            {asignatura.nombre} ({asignatura.codigo})
                        </option>
                    ))}
                </select>
            </div>

            <Input
                name="fecha"
                label="Fecha de matrícula"
                type="date"
                value={fecha}
                onChange={setFecha}
                required
            />

            <div>
                <label htmlFor="estado" className="block mb-2">
                    Estado
                </label>

                <select
                    id="estado"
                    value={estado}
                    onChange={(e) =>
                        setEstado(e.target.value as Matricula["estado"])
                    }
                    className="w-full border rounded-lg p-3"
                >
                    <option value="activa">Activa</option>
                    <option value="pendiente">Pendiente</option>
                    <option value="cancelada">Cancelada</option>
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
                    {guardando ? "Guardando..." : "Guardar matrícula"}
                </Button>
            </div>
        </form>
    );
}