import { useAuth } from "../hooks/useAuth";
import { useState, useMemo, useEffect } from "react";
import Button from "../components/Button";
import DataTable from "../components/DataTable";
import SearchBar from "../components/SearchBar";
import StatusBadge from "../components/StatusBadge";
import Modal from "../components/Modal";
import MatriculaForm from "../components/MatriculaForm";

import { useMatriculas } from "../hooks/useMatriculas";
import { useAlumnos } from "../hooks/useAlumnos";
import { useAsignaturas } from "../hooks/useAsignaturas";

import type {
    Matricula,
    DatosMatricula
} from "../types/Matricula";

const normalizar = (texto: string) =>
    texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();

export default function Matriculas() {
    const { usuario } = useAuth();
    const puedeEditar = usuario?.rol === "admin";

    const [busqueda, setBusqueda] = useState("");
    const [modalAbierto, setModalAbierto] = useState(false);
    const [mensaje, setMensaje] = useState<{ texto: string } | null>(null);

    const [matriculaSeleccionada, setMatriculaSeleccionada] =
        useState<Matricula | null>(null);

    const {
        matriculas,
        agregarMatricula,
        editarMatricula,
        borrarMatricula,
        loading,
        error,
        recargarMatriculas
    } = useMatriculas();

    const {
        alumnos,
        loading: cargandoAlumnos,
        error: errorAlumnos,
        recargarAlumnos
    } = useAlumnos();

    const {
        asignaturas,
        loading: cargandoAsignaturas,
        error: errorAsignaturas,
        recargarAsignaturas
    } = useAsignaturas();

    useEffect(() => {
        recargarMatriculas();
        recargarAsignaturas();
    }, [recargarMatriculas, recargarAsignaturas]);

    useEffect(() => {
        if (!mensaje) return;

        const temporizador = setTimeout(() => {
            setMensaje(null);
        }, 4000);

        return () => clearTimeout(temporizador);
    }, [mensaje]);

    const cerrarModal = () => {
        setModalAbierto(false);
        setMatriculaSeleccionada(null);
    };

    const guardarMatricula = async (datos: DatosMatricula) => {
        if (matriculaSeleccionada) {
            await editarMatricula(matriculaSeleccionada.id, datos);

            setMensaje({
                texto: "Matrícula actualizada correctamente."
            });
        } else {
            await agregarMatricula(datos);

            setMensaje({
                texto: "Matrícula registrada correctamente."
            });
        }

        setBusqueda("");
        cerrarModal();
    };

    const abrirEdicion = (matricula: Matricula) => {
        setMatriculaSeleccionada(matricula);
        setModalAbierto(true);
    };

    const confirmarEliminacion = async (id: number) => {
        if (!window.confirm("¿Deseas eliminar esta matrícula?")) return;

        setMensaje(null);

        try {
            await borrarMatricula(id);

            setMensaje({
                texto: "Matrícula eliminada correctamente."
            });
        } catch (error) {
            window.alert(
                error instanceof Error
                    ? error.message
                    : "Error al eliminar la matrícula."
            );
        }
    };

    const matriculasFiltradas = useMemo(() => {
        const termino = normalizar(busqueda.trim());

        return matriculas.filter((matricula) =>
            normalizar(
                `${matricula.alumno_nombre} ${matricula.asignatura_nombre}
                ${matricula.asignatura_codigo} ${matricula.fecha}
                ${matricula.estado}`
            ).includes(termino)
        );
    }, [matriculas, busqueda]);

    const formularioDisponible =
        !loading &&
        !error &&
        !cargandoAlumnos &&
        !cargandoAsignaturas &&
        !errorAlumnos &&
        !errorAsignaturas &&
        alumnos.length > 0 &&
        asignaturas.length > 0;

    return (
        <>
            <h2 className="text-2xl font-bold text-white mb-4">
                {puedeEditar ? "Gestión de matrículas" : "Mis matrículas"}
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
                            setMatriculaSeleccionada(null);
                            setModalAbierto(true);
                        }}
                    >
                        Nueva matrícula
                    </Button>
                </div>)}

                {puedeEditar && !cargandoAlumnos &&
                    !cargandoAsignaturas &&
                    !errorAlumnos &&
                    !errorAsignaturas &&
                    (alumnos.length === 0 || asignaturas.length === 0) && (
                        <p className="text-amber-700 mb-4">
                            Debes registrar al menos un alumno y una asignatura.
                        </p>
                    )}

                <SearchBar
                    value={busqueda}
                    onChange={setBusqueda}
                    placeholder="Buscar matrícula..."
                />
            </div>

            {loading && (
                <p className="text-white">Cargando matrículas...</p>
            )}

            {error && (
                <div role="alert" className="bg-red-100 text-red-700 p-4 rounded-lg mb-4">
                    <p>{error}</p>
                    <Button onClick={recargarMatriculas}>
                        Reintentar
                    </Button>
                </div>
            )}

            {errorAlumnos && (
                <div role="alert" className="bg-red-100 text-red-700 p-4 rounded-lg mb-4">
                    <p>{errorAlumnos}</p>
                    <Button onClick={recargarAlumnos}>
                        Reintentar alumnos
                    </Button>
                </div>
            )}

            {errorAsignaturas && (
                <div role="alert" className="bg-red-100 text-red-700 p-4 rounded-lg mb-4">
                    <p>{errorAsignaturas}</p>
                    <Button onClick={recargarAsignaturas}>
                        Reintentar asignaturas
                    </Button>
                </div>
            )}

            {!loading && !error && (
                <DataTable<Matricula>
                    data={matriculasFiltradas}
                    columns={[
                        {
                            header: "ID",
                            render: (matricula) => matricula.id
                        },
                        {
                            header: "Alumno",
                            render: (matricula) => matricula.alumno_nombre
                        },
                        {
                            header: "Asignatura",
                            render: (matricula) => matricula.asignatura_nombre
                        },
                        {
                            header: "Fecha",
                            render: (matricula) =>
                                matricula.fecha.split("-").reverse().join("/")
                        },
                        {
                            header: "Estado",
                            render: (matricula) => (
                                <StatusBadge status={matricula.estado} />
                            )
                        },
                        ...(puedeEditar ? [{
                            header: "Acciones",
                            render: (matricula: Matricula) => (
                                <div className="flex gap-2">
                                    <Button
                                        disabled={!formularioDisponible}
                                        onClick={() => abrirEdicion(matricula)}
                                    >
                                        Editar
                                    </Button>

                                    <Button
                                        variant="danger"
                                        onClick={() => confirmarEliminacion(matricula.id)}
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
                    matriculaSeleccionada
                        ? "Editar matrícula"
                        : "Registrar matrícula"
                }
                onClose={cerrarModal}
            >
                {puedeEditar && modalAbierto && (
                    <MatriculaForm
                        matricula={matriculaSeleccionada ?? undefined}
                        alumnos={alumnos}
                        asignaturas={asignaturas}
                        onSave={guardarMatricula}
                        onCancel={cerrarModal}
                    />
                )}
            </Modal>
        </>
    );
}