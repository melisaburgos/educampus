import { useState, useMemo, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import timeGridPlugin from "@fullcalendar/react/timegrid";
import themePlugin from "@fullcalendar/react/themes/monarch";
import esLocale from "@fullcalendar/react/locales/es";

import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/monarch/theme.css";
import "@fullcalendar/react/themes/monarch/palettes/blue.css";

import { useCalendario } from "../hooks/useCalendario";
import Button from "../components/Button";
import Modal from "../components/Modal";
import EventoCalendarioForm from "../components/EventoCalendarioForm";
import type { EventoCalendario } from "../types/EventoCalendario";

const plugins = [
    themePlugin,
    dayGridPlugin,
    timeGridPlugin
];

type ModalCalendario =
    | { tipo: "nuevo" }
    | { tipo: "detalle"; evento: EventoCalendario }
    | { tipo: "editar"; evento: EventoCalendario }
    | null;

export default function Calendario() {

    const [modal, setModal] = useState<ModalCalendario>(null);
    const [mensaje, setMensaje] = useState<{ texto: string } | null>(null);
    const [guardando, setGuardando] = useState(false);
    const [errorOperacion, setErrorOperacion] = useState("");

    const {
        eventos,
        loading,
        error,
        recargarEventos,
        agregarEvento,
        editarEvento,
        borrarEvento
    } = useCalendario();

    useEffect(() => {
        if (!mensaje) return;

        const temporizador = setTimeout(() => {
            setMensaje(null);
        }, 4000);

        return () => clearTimeout(temporizador);
    }, [mensaje]);

    const eventosCalendario = useMemo(() =>
        eventos.map(evento => ({
            id: String(evento.id),
            title: evento.titulo,
            start: evento.fecha_inicio,
            end: evento.fecha_fin,
            extendedProps: {
                descripcion: evento.descripcion
            }
        })),
        [eventos]
    );

    const guardarEvento = async (
        datos: Omit<EventoCalendario, "id">
    ) => {

        if (!modal || modal.tipo === "detalle" || guardando) return;

        setGuardando(true);

        try {
            if (modal.tipo === "editar") {

                await editarEvento(modal.evento.id, datos);

                setMensaje({
                    texto: "Evento actualizado correctamente."
                });

            } else {

                await agregarEvento(datos);

                setMensaje({
                    texto: "Evento creado correctamente."
                });
            }

            setModal(null);

        } finally {
            setGuardando(false);
        }
    };

    const eliminarEvento = async () => {

        if (modal?.tipo !== "detalle" || guardando) return;

        if (!window.confirm("¿Seguro que deseas eliminar este evento?")) {
            return;
        }

        setGuardando(true);
        setErrorOperacion("");

        try {
            await borrarEvento(modal.evento.id);

            setModal(null);

            setMensaje({
                texto: "Evento eliminado correctamente."
            });

        } catch (error) {
            setErrorOperacion(
                error instanceof Error
                    ? error.message
                    : "No se pudo eliminar el evento."
            );
        } finally {
            setGuardando(false);
        }
    };

    const cerrarModal = () => {
        if (!guardando) setModal(null);
    };

    return (
        <div className="space-y-4">

            <div className="flex justify-between items-center">

                <h1 className="text-2xl font-bold text-white">
                    Calendario académico
                </h1>

                <Button
                    disabled={loading || !!error || guardando}
                    onClick={() => setModal({ tipo: "nuevo" })}
                >
                    Nuevo evento
                </Button>

            </div>

            {mensaje && (
                <p
                    className="bg-green-100 text-green-700 p-3 rounded-lg"
                    role="status"
                >
                    {mensaje.texto}
                </p>
            )}

            {loading && (
                <p>Cargando eventos...</p>
            )}

            {error && (
                <div className="bg-red-100 text-red-700 p-4 rounded-lg">
                    <p>{error}</p>

                    <Button onClick={recargarEventos}>
                        Reintentar
                    </Button>
                </div>
            )}

            {!loading && !error && (
                <div className="bg-white text-slate-900 rounded-xl p-4 shadow">

                    <FullCalendar
                        plugins={plugins}
                        initialView="dayGridMonth"
                        locale={esLocale}
                        firstDay={1}
                        events={eventosCalendario}
                        height={650}
                        headerToolbar={{
                            left: "prev,next today",
                            center: "title",
                            right: "dayGridMonth,timeGridWeek,timeGridDay"
                        }}
                        eventClick={(info) => {

                            const evento = eventos.find(
                                e => e.id === Number(info.event.id)
                            );

                            if (evento) {
                                setErrorOperacion("");
                                setModal({
                                    tipo: "detalle",
                                    evento
                                });
                            }
                        }}
                    />

                </div>
            )}

            {modal && (
                <Modal
                    isOpen={true}
                    title={
                        modal.tipo === "nuevo"
                            ? "Registrar evento"
                            : modal.tipo === "editar"
                                ? "Editar evento"
                                : "Detalle del evento"
                    }
                    onClose={cerrarModal}
                >

                    {modal.tipo === "detalle" ? (

                        <div className="space-y-4">

                            <h2 className="text-xl font-bold">
                                {modal.evento.titulo}
                            </h2>

                            <p>
                                {modal.evento.descripcion || "Sin descripción"}
                            </p>

                            <p>
                                <strong>Inicio: </strong>
                                {new Date(modal.evento.fecha_inicio)
                                    .toLocaleString("es-ES")}
                            </p>

                            <p>
                                <strong>Fin: </strong>
                                {new Date(modal.evento.fecha_fin)
                                    .toLocaleString("es-ES")}
                            </p>

                            {errorOperacion && (
                                <p className="text-red-600" role="alert">
                                    {errorOperacion}
                                </p>
                            )}

                            <div className="flex justify-end gap-2">

                                <Button
                                    variant="secondary"
                                    disabled={guardando}
                                    onClick={cerrarModal}
                                >
                                    Cerrar
                                </Button>

                                <Button
                                    disabled={guardando}
                                    onClick={() => setModal({
                                        tipo: "editar",
                                        evento: modal.evento
                                    })}
                                >
                                    Editar
                                </Button>

                                <Button
                                    variant="danger"
                                    disabled={guardando}
                                    onClick={eliminarEvento}
                                >
                                    Eliminar
                                </Button>

                            </div>
                        </div>

                    ) : (

                        <EventoCalendarioForm
                            evento={
                                modal.tipo === "editar"
                                    ? modal.evento
                                    : undefined
                            }
                            onSave={guardarEvento}
                            onCancel={cerrarModal}
                        />

                    )}

                </Modal>
            )}

        </div>
    );
}