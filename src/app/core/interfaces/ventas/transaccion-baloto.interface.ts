import { FilaApuesta } from './fila-apuesta.interface';

export interface TransaccionBaloto {
    listaApuestas?: FilaApuesta[];
    obj: any;
    valor?: number;
    valorIva?: number;
    id?: number;
}
