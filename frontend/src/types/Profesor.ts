export type Profesor = {
    id: number;
    nombre: string;
    apellidos: string;
    email: string;
    especialidad: string;
    estado: "alta" | "baja";
    cuenta_vinculada?: boolean;
};