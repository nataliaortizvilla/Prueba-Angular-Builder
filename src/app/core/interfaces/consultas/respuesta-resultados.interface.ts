import { DetalleResultados } from './detalle-resultados.interface';

export interface RespuestaResultados {
    numeroPagina: number;
    registros: DetalleResultados[];
    totalPaginas: number;
}
