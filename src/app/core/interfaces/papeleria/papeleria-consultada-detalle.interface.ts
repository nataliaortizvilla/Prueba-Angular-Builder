import { MotivoSolicitud } from "./motivo-solicitud.interface";


export interface PapeleriaConsultadaDetalle{
    cantidad: number;
    estado: string;
    fechaSolicitud: string;
    mensaje: string;
    motivo: MotivoSolicitud;
    serieAlfanumerica: string;
    serieNumericaFinal: string;
    serieNumericaInicial: string;
    valor: number;
}
