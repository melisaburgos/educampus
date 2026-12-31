export type TipoInvitacion = "alumno" | "profesor";

export interface DatosInvitacion {
    tipo: TipoInvitacion;
    fichaId: number;
    email?: string;
    enviarCorreo?: boolean;
}

export interface Invitacion {
    id: number;
    email: string;
    token: string;
    expira_en: string;
    correoEnviado?: boolean | null;
}