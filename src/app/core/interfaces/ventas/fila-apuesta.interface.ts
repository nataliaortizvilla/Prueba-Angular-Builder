import { NumeroApuesta } from './numero-apuesta.interface';

export interface FilaApuesta {
    panelId?: number;
    revancha?: boolean;
    automatico?: boolean;
    listaNumeros?: NumeroApuesta[];
    valorTotal?: number;
    imgSrc?: string;
}
