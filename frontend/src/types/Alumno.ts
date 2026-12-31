export interface Alumno {
    id: number
    nombre: string
    apellidos: string
    estudios: string
    estado: 'alta' | 'baja'
    cuenta_vinculada?: boolean;
}
