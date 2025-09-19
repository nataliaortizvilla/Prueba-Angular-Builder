import { InfoUsuario } from './info-usuario.interface';

export interface RecargaPrepago {
    identificacion: string;
    infoUsuario: InfoUsuario;
    nombreCompleto: string;
    valor?: number;
    valorConfirmacion?: number;
}
