export type RolUsuario = "admin" | "profesor" | "alumno";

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
    rol?: RolUsuario;
}

export interface DatosLogin {
    email: string;
    password: string;
    rol?: RolUsuario;
}
