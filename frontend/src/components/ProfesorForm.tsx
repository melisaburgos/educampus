import { useState } from "react";
import type { SubmitEvent } from "react";
import type { Profesor } from "../types/Profesor";
import Input from "./Input";
import Button from "./Button";

interface ProfesorFormProps {
    profesor?: Profesor;
    onSave: (profesor: Omit<Profesor, "id">) => Promise<void>;
    onCancel: () => void;
}

export default function ProfesorForm({
    profesor,
    onSave,
    onCancel
}: ProfesorFormProps) {

    const [nombre, setNombre] = useState(profesor?.nombre ?? "");
    const [apellidos, setApellidos] = useState(profesor?.apellidos ?? "");
    const [email, setEmail] = useState(profesor?.email ?? "");
    const [especialidad, setEspecialidad] = useState(profesor?.especialidad ?? "");
    const [estado, setEstado] = useState<Profesor["estado"]>(
        profesor?.estado ?? "alta"
    );

    const [error, setError] = useState("");
    const [guardando, setGuardando] = useState(false);

    const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (guardando) return;

        if (
            !nombre.trim() ||
            !apellidos.trim() ||
            !email.trim() ||
            !especialidad.trim()
        ) {
            setError("Debes completar todos los campos.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setError("Introduce un correo electrónico válido.");
            return;
        }

        setError("");
        setGuardando(true);

        try {
            await onSave({
                nombre: nombre.trim(),
                apellidos: apellidos.trim(),
                email: email.trim().toLowerCase(),
                especialidad: especialidad.trim(),
                estado
            });
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Error al guardar profesor."
            );
        } finally {
            setGuardando(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>

            {error && (
                <p role="alert" className="text-sm text-red-600">
                    {error}
                </p>
            )}

            <Input
                name="nombre"
                label="Nombre"
                value={nombre}
                onChange={setNombre}
                required
            />

            <Input
                name="apellidos"
                label="Apellidos"
                value={apellidos}
                onChange={setApellidos}
                required
            />

            <Input
                name="email"
                label="Correo electrónico"
                type="email"
                value={email}
                onChange={setEmail}
                required
            />

            <Input
                name="especialidad"
                label="Especialidad"
                value={especialidad}
                onChange={setEspecialidad}
                required
            />

            <div>
                <label htmlFor="estado" className="block text-sm font-medium mb-2">
                    Estado
                </label>

                <select
                    id="estado"
                    value={estado}
                    onChange={(e) =>
                        setEstado(e.target.value as Profesor["estado"])
                    }
                    className="w-full rounded-lg border border-slate-300 p-2"
                >
                    <option value="alta">Alta</option>
                    <option value="baja">Baja</option>
                </select>
            </div>

            <div className="flex justify-end gap-3">
                <Button
                    variant="secondary"
                    onClick={onCancel}
                    disabled={guardando}
                >
                    Cancelar
                </Button>

                <Button type="submit" disabled={guardando}>
                    {guardando ? "Guardando..." : "Guardar profesor"}
                </Button>
            </div>

        </form>
    );
}