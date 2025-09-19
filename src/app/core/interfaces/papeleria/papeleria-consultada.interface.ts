import { PapeleriaConsultadaDetalle } from "./papeleria-consultada-detalle.interface";


export interface PapeleriaConsultada {
    lista: PapeleriaConsultadaDetalle[];
    numeroPagina: number;
    registros: any;
    totalPaginas: number;
}