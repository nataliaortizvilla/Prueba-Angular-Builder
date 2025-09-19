import { Tercero } from './tercero.interface';
import { Cliente } from '../cliente/cliente.interface';
export interface TerceroConsultarRespuesta {
    tercero: Tercero;
    cliente: Cliente;
    mensaje?: string;
}



