import { ListaApuestaBalotoDetalle } from './lista-apuesta-baloto-detalle.interface';
import { ListaSorteo } from './lista-sorteos.interface';


export interface ApuestaBaloto {
    cantidadPaneles: number;
    cantidadSorteos: number;
    listaApuestaBalotoDetalle: ListaApuestaBalotoDetalle[];
    listaSorteo: ListaSorteo[];
    valorApuesta: number;
}
