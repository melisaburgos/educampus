export type Matricula = {
    id: number;
    alumno_id: number;
    asignatura_id: number;
    fecha: string;
    estado: "activa" | "pendiente" | "cancelada";
    alumno_nombre: string;
    asignatura_nombre: string;
    asignatura_codigo: string;
};
export type DatosMatricula = Omit<
Matricula,
"id" | "alumno_nombre" |
"asignatura_nombre" | "asignatura_codigo"
>;