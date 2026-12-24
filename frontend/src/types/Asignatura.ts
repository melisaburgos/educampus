export type Asignatura = {
    id: number;
    nombre: string;
    codigo: string;
    estudios: "DAM" | "DAW";
    profesor_id: number | null;
    profesor_nombre: string | null;
};

export type DatosAsignatura = Omit<
Asignatura,
"id" | "profesor_nombre"
>;