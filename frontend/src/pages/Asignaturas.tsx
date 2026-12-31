import { useAuth } from "../hooks/useAuth";
import { useState, useMemo, useEffect } from "react";
import Button from "../components/Button";
import DataTable from "../components/DataTable";
import SearchBar from "../components/SearchBar";
import Modal from "../components/Modal";
import AsignaturaForm from "../components/AsignaturaForm";

import { useAsignaturas } from "../hooks/useAsignaturas";
import { useProfesores } from "../hooks/useProfesores";

import type {
    Asignatura,
    DatosAsignatura
} from "../types/Asignatura";

const normalizar = (texto: string) =>
    texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();

export default function Asignaturas() {
    const { usuario } = useAuth();
    const puedeEditar = usuario?.rol === "admin";

    const [busqueda, setBusqueda] = useState("");
    const [modalAbierto, setModalAbierto] = useState(false);
    const [mensaje, setMensaje] = useState<{ texto: string } | null>(null);

    const [asignaturaSeleccionada, setAsignaturaSeleccionada] =
        useState<Asignatura | null>(null);

    const {
        asignaturas,
        agregarAsignatura,
        editarAsignatura,
        borrarAsignatura,
        loading,
        error,
        recargarAsignaturas
    } = useAsignaturas();

    const {
        profesores,
        loading: cargandoProfesores,
        error: errorProfesores,
        recargarProfesores
    } = useProfesores();

    useEffect(() => {
        recargarAsignaturas();
    }, [recargarAsignaturas]);

    useEffect(() => {
        if (!mensaje) return;

        const temporizador = setTimeout(() => {
            setMensaje(null);
        }, 4000);

        return () => clearTimeout(temporizador);
    }, [mensaje]);

    const cerrarModal = () => {
        setModalAbierto(false);
        setAsignaturaSeleccionada(null);
    };

    const guardarAsignatura = async (datos: DatosAsignatura) => {
        if (asignaturaSeleccionada) {
            await editarAsignatura(asignaturaSeleccionada.id, datos);

            setMensaje({
                texto: "Asignatura actualizada correctamente."
            });
        } else {
            await agregarAsignatura(datos);

            setMensaje({
                texto: "Asignatura registrada correctamente."
            });
        }

        setBusqueda("");
        cerrarModal();
    };

    const abrirEdicion = (asignatura: Asignatura) => {
        setAsignaturaSeleccionada(asignatura);
        setModalAbierto(true);
    };

    const confirmarEliminacion = async (id: number) => {
        if (!window.confirm("¿Deseas eliminar esta asignatura?")) return;

        setMensaje(null);

        try {
            await borrarAsignatura(id);

            setMensaje({
                texto: "Asignatura eliminada correctamente."
            });
        } catch (error) {
            window.alert(
                error instanceof Error
                    ? error.message
                    : "Error al eliminar la asignatura."
            );
        }
    };

    const asignaturasFiltradas = useMemo(() => {
        const termino = normalizar(busqueda.trim());

        return asignaturas.filter((asignatura) =>
            normalizar(
                `${asignatura.nombre} ${asignatura.codigo}
                ${asignatura.estudios} ${asignatura.profesor_nombre ?? ""}`
            ).includes(termino)
        );
    }, [asignaturas, busqueda]);

    const formularioDisponible =
        !loading && !error && !cargandoProfesores && !errorProfesores;

    return (
        <>
            <h2 className="text-2xl font-bold text-white mb-4">
                {puedeEditar ? "Gestión de asignaturas" : "Mis asignaturas"}
            </h2>

            {mensaje && (
                <p role="status" className="bg-green-100 text-green-700 p-3 rounded-lg mb-4">
                    {mensaje.texto}
                </p>
            )}

            <div className="bg-white rounded-lg p-4 mb-4">
                {puedeEditar && (<div className="mb-4">
                    <Button
                        disabled={!formularioDisponible}
                        onClick={() => {
                            setAsignaturaSeleccionada(null);
                            setModalAbierto(true);
                        }}
                    >
                        Nueva asignatura
                    </Button>
                </div>)}

                <SearchBar
                    value={busqueda}
                    onChange={setBusqueda}
                    placeholder="Buscar asignatura..."
                />
            </div>

            {loading && (
                <p className="text-white">Cargando asignaturas...</p>
            )}

            {error && (
                <div role="alert" className="bg-red-100 text-red-700 p-4 rounded-lg mb-4">
                    <p>{error}</p>
                    <Button onClick={recargarAsignaturas}>
                        Reintentar
                    </Button>
                </div>
            )}

            {errorProfesores && (
                <div role="alert" className="bg-red-100 text-red-700 p-4 rounded-lg mb-4">
                    <p>{errorProfesores}</p>
                    <Button onClick={recargarProfesores}>
                        Reintentar profesores
                    </Button>
                </div>
            )}

            {!loading && !error && (
                <DataTable<Asignatura>
                    data={asignaturasFiltradas}
                    columns={[
                        {
                            header: "ID",
                            render: (asignatura) => asignatura.id
                        },
                        {
                            header: "Nombre",
                            render: (asignatura) => asignatura.nombre
                        },
                        {
                            header: "Código",
                            render: (asignatura) => asignatura.codigo
                        },
                        {
                            header: "Estudios",
                            render: (asignatura) => asignatura.estudios
                        },
                        {
                            header: "Profesor",
                            render: (asignatura) =>
                                asignatura.profesor_nombre ?? "Sin asignar"
                        },
                        ...(puedeEditar ? [{
                            header: "Acciones",
                            render: (asignatura: Asignatura) => (
                                <div className="flex gap-2">
                                    <Button
                                        disabled={!formularioDisponible}
                                        onClick={() => abrirEdicion(asignatura)}
                                    >
                                        Editar
                                    </Button>

                                    <Button
                                        variant="danger"
                                        onClick={() => confirmarEliminacion(asignatura.id)}
                                    >
                                        Eliminar
                                    </Button>
                                </div>
                            )
                        }] : [])
                    ]}
                />
            )}

            <Modal
                isOpen={puedeEditar && modalAbierto}
                title={
                    asignaturaSeleccionada
                        ? "Editar asignatura"
                        : "Registrar asignatura"
                }
                onClose={cerrarModal}
            >
                {puedeEditar && modalAbierto && (
                    <AsignaturaForm
                        asignatura={asignaturaSeleccionada ?? undefined}
                        profesores={profesores}
                        onSave={guardarAsignatura}
                        onCancel={cerrarModal}
                    />
                )}
            </Modal>
        </>
    );
}