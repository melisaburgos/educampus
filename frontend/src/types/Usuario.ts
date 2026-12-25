export type RolUsuario = "administrador" | "profesor" | "alumno";

export interface Usuario {
    id: number;
    nombre: string;
    email: string;
    rol: RolUsuario;
}

export interface DatosRegistro {
    nombre: string;
    email: string;
    password: string;
}

export interface DatosLogin {
    email: string;
    password: string;
}
