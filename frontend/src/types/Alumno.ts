export interface Alumno {
    id: number
    nombre: string
    apellidos: string
    email?: string | null
    estudios: string
    estado: 'alta' | 'baja'
    cuenta_vinculada?: boolean;
}
