import { useAuth } from "../hooks/useAuth";
import { useState, useMemo, useEffect } from "react";
import Button from "../components/Button";
import DataTable from "../components/DataTable";
import SearchBar from "../components/SearchBar";
import StatusBadge from "../components/StatusBadge";
import Modal from "../components/Modal";
import ProfesorForm from "../components/ProfesorForm";
import { useProfesores } from "../hooks/useProfesores";
import type { Profesor } from "../types/Profesor";
import InvitacionModal from "../components/InvitacionModal";
const normalizar = (texto: string) =>
    texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();

export default function Profesores() {
    const { usuario } = useAuth();
    const puedeEditar = usuario?.rol === "admin";
    const [busqueda, setBusqueda] = useState("");
    const [modalAbierto, setModalAbierto] = useState(false);
    const [mensaje, setMensaje] = useState<{ texto: string } | null>(null);
   const [profesorSeleccionado, setProfesorSeleccionado] =
    useState<Profesor | null>(null);

const [profesorInvitado, setProfesorInvitado] =
    useState<Profesor | null>(null);
    const {
        profesores,
        agregarProfesor,
        editarProfesor,
        borrarProfesor,
        loading,
        error,
        recargarProfesores
    } = useProfesores();

    useEffect(() => {
        if (!mensaje) return;

        const temporizador = setTimeout(() => {
            setMensaje(null);
        }, 4000);

        return () => clearTimeout(temporizador);
    }, [mensaje]);

    const cerrarModal = () => {
        setModalAbierto(false);
        setProfesorSeleccionado(null);
    };

    const registrarProfesor = async (
        datos: Omit<Profesor, "id">
    ) => {
        if (profesorSeleccionado) {
            await editarProfesor(profesorSeleccionado.id, datos);
            setMensaje({ texto: "Profesor actualizado correctamente." });
        } else {
            await agregarProfesor(datos);
            setMensaje({ texto: "Profesor registrado correctamente." });
        }

        setBusqueda("");
        cerrarModal();
    };

    const abrirEdicion = (profesor: Profesor) => {
        setProfesorSeleccionado(profesor);
        setModalAbierto(true);
    };

    const confirmarEliminacion = async (id: number) => {
        if (!window.confirm("¿Deseas eliminar este profesor?")) return;

        setMensaje(null);

        try {
            await borrarProfesor(id);
            setMensaje({ texto: "Profesor eliminado correctamente." });
        } catch (error) {
            window.alert(
                error instanceof Error
                    ? error.message
                    : "Error al eliminar profesor."
            );
        }
    };

    const profesoresFiltrados = useMemo(() => {
        const termino = normalizar(busqueda.trim());

        return profesores.filter((profesor) =>
            normalizar(
                `${profesor.nombre} ${profesor.apellidos} ${profesor.email} ${profesor.especialidad} ${profesor.estado}`
            ).includes(termino)
        );
    }, [profesores, busqueda]);

    return (
        <>
            <h2 className="text-2xl font-bold text-white mb-4">
                {usuario?.rol === "profesor" ? "Mi perfil" : usuario?.rol === "alumno" ? "Mis profesores" : "Gestión de profesores"}
            </h2>

            {mensaje && (
                <p
                    role="status"
                    className="bg-green-100 text-green-700 p-3 rounded-lg mb-4"
                >
                    {mensaje.texto}
                </p>
            )}

            <div className="bg-white rounded-lg p-4 mb-4">
                {puedeEditar && (<div className="mb-4">
                    <Button onClick={() => setModalAbierto(true)}>
                        Nuevo profesor
                    </Button>
                </div>)}

                <SearchBar
                    value={busqueda}
                    onChange={setBusqueda}
                    placeholder="Buscar profesor..."
                />
            </div>

            {loading && (
                <p role="status" className="text-white">
                    Cargando profesores...
                </p>
            )}

            {error && (
                <div
                    role="alert"
                    className="bg-red-100 text-red-700 p-4 rounded-lg mb-4"
                >
                    <p>{error}</p>
                    <Button onClick={recargarProfesores}>
                        Reintentar
                    </Button>
                </div>
            )}

            {!loading && !error && (
                <DataTable<Profesor>
                    data={profesoresFiltrados}
                    columns={[
                        {
                            header: "ID",
                            render: (profesor) => profesor.id
                        },
                        {
                            header: "Nombre",
                            render: (profesor) => profesor.nombre
                        },
                        {
                            header: "Apellidos",
                            render: (profesor) => profesor.apellidos
                        },
                        {
                            header: "Email",
                            render: (profesor) => profesor.email
                        },
                        {
                            header: "Especialidad",
                            render: (profesor) => profesor.especialidad
                        },
                        {
                            header: "Estado",
                            render: (profesor) => (
                                <StatusBadge status={profesor.estado} />
                            )
                        },
                        ...(puedeEditar ? [{
                            header: "Acciones",
                            render: (profesor: Profesor) => (
                                <div className="flex gap-2">
                                    <Button
                                        onClick={() => abrirEdicion(profesor)}
                                    >
                                        Editar
                                    </Button>

                                    <Button
                                        variant="danger"
                                        onClick={() =>
                                            confirmarEliminacion(profesor.id)
                                        }
                                    >
                                        Eliminar
                                    </Button>
                                  {profesor.estado === "alta" &&
    profesor.cuenta_vinculada === false && (
        <Button
            variant="secondary"
            onClick={() => setProfesorInvitado(profesor)}
        >
            Generar invitación
        </Button>
)}

{profesor.cuenta_vinculada === true && (
    <span className="text-green-700 text-sm font-medium">
        ✓ Cuenta activada
    </span>
)}
                                </div>
                            )
                        }] : [])
                    ]}
                />
            )}

            <Modal
                isOpen={puedeEditar && modalAbierto}
                title={
                    profesorSeleccionado
                        ? "Editar profesor"
                        : "Registrar profesor"
                }
                onClose={cerrarModal}
            >
                {puedeEditar && modalAbierto && (
                    <ProfesorForm
                        profesor={profesorSeleccionado ?? undefined}
                        onSave={registrarProfesor}
                        onCancel={cerrarModal}
                    />
                )}
            </Modal>
            {puedeEditar && profesorInvitado && (
    <InvitacionModal
        tipo="profesor"
        fichaId={profesorInvitado.id}
        nombre={`${profesorInvitado.nombre} ${profesorInvitado.apellidos}`}
        email={profesorInvitado.email}
        onClose={() => setProfesorInvitado(null)}
    />
)}
        </>
    );
}