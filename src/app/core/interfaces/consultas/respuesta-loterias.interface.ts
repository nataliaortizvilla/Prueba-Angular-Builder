import { ListaLoterias } from './lista-loterias.interface';

export interface RespuestaLoterias {
    loterias: ListaLoterias[];
    diasConsulta?: number;
    imprime?: boolean;
}
