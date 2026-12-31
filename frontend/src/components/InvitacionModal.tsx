import { useState } from "react";
import type { FormEvent } from "react";
import Modal from "./Modal";
import Button from "./Button";
import Input from "./Input";
import { crearInvitacion } from "../api/client";
import type { TipoInvitacion, Invitacion } from "../types/Invitacion";

interface InvitacionModalProps {
    tipo: TipoInvitacion;
    fichaId: number;
    nombre: string;
    email?: string;
    onClose: () => void;
}

export default function InvitacionModal({
    tipo,
    fichaId,
    nombre,
    email = "",
    onClose
}: InvitacionModalProps) {

    const [correo, setCorreo] = useState(email);
    const [enviarCorreo, setEnviarCorreo] = useState(false);
    const [invitacion, setInvitacion] = useState<Invitacion | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");

    const enlace = invitacion
        ? `${window.location.origin}/activar#token=${encodeURIComponent(invitacion.token)}`
        : "";

    const generarInvitacion = async (event: FormEvent) => {
        event.preventDefault();

        if (loading) return;

        setLoading(true);
        setError("");
        setMensaje("");

        try {
            const resultado = await crearInvitacion({
                tipo,
                fichaId,
                enviarCorreo,
                ...(tipo === "alumno"
                    ? { email: correo.trim() }
                    : {})
            });

            setInvitacion(resultado);

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "No se pudo generar la invitación."
            );
        } finally {
            setLoading(false);
        }
    };

    const copiarEnlace = async () => {
        try {
            await navigator.clipboard.writeText(enlace);
            setMensaje("Enlace copiado correctamente.");
        } catch {
            setMensaje("No se pudo copiar. Copia el enlace manualmente.");
        }
    };

    return (
        <Modal
            isOpen={true}
            title="Generar invitación"
            onClose={() => {
                if (!loading) onClose();
            }}
        >
            <div className="space-y-4">

                <p className="text-slate-700">
                    Invitación para <strong>{nombre}</strong>
                </p>

                {error && (
                    <p role="alert" className="text-red-600">
                        {error}
                    </p>
                )}

                {!invitacion ? (
                    <form
                        onSubmit={generarInvitacion}
                        className="space-y-4"
                    >
                        <Input
                            name="emailInvitacion"
                            label="Correo electrónico"
                            type="email"
                            value={correo}
                            onChange={setCorreo}
                            disabled={tipo === "profesor" || Boolean(email.trim()) || loading}
                            required
                        />

                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={enviarCorreo}
                                onChange={(event) =>
                                    setEnviarCorreo(event.target.checked)
                                }
                                disabled={loading}
                                className="h-4 w-4 accent-blue-600"
                            />

                            <span className="text-sm text-slate-700">
                                Enviar invitación por correo electrónico
                            </span>
                        </label>

                        <p className="text-xs text-slate-500">
                            Marca esta opción únicamente si el correo
                            electrónico es real.
                        </p>

                        <p className="text-sm text-slate-600">
                            El enlace será válido durante 24 horas
                            y solo podrá utilizarse una vez.
                        </p>

                        <Button type="submit" disabled={loading}>
                            {loading
                                ? "Generando..."
                                : "Generar invitación"}
                        </Button>
                    </form>
                ) : (
                    <div className="space-y-4">

                        <p role="status" className="text-green-700">
                            Invitación generada correctamente.
                        </p>

                        {invitacion.correoEnviado === true && (
                            <p
                                role="status"
                                className="rounded-lg bg-green-50 p-3 text-green-700"
                            >
                                Correo de activación enviado correctamente
                                a {invitacion.email}.
                            </p>
                        )}

                        {invitacion.correoEnviado === false && (
                            <p
                                role="alert"
                                className="rounded-lg bg-amber-50 p-3 text-amber-800"
                            >
                                No se pudo enviar el correo electrónico.
                                Puedes compartir el enlace manualmente.
                            </p>
                        )}

                        <input
                            aria-label="Enlace de activación"
                            value={enlace}
                            readOnly
                            onClick={(event) =>
                                event.currentTarget.select()
                            }
                            className="w-full border rounded-lg p-2"
                        />

                        <p className="text-sm text-slate-600">
                            Caduca:{" "}
                            {new Date(
                                invitacion.expira_en
                            ).toLocaleString("es-ES")}
                        </p>

                        <Button onClick={copiarEnlace}>
                            Copiar enlace
                        </Button>

                        {mensaje && (
                            <p role="status">{mensaje}</p>
                        )}

                    </div>
                )}
            </div>
        </Modal>
    );
}