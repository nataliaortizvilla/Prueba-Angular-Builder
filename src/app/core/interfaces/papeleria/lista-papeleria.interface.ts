import { DetallePapeleria } from "./detalle-papeleria.interface";


export interface ListaPapeleria {
    numeroPagina: number;
    registros: DetallePapeleria[];
    totalPaginas: number;
}


