import { DetalleNumeros } from './detalle-numeros.interface';

export interface RespuestaNumeros {
    numeroPagina: number;
    registros: DetalleNumeros[];
    totalPaginas: number;
}
