import { FilaApuesta } from './fila-apuesta.interface';
import { VentaBaloto } from './venta-baloto.interface';

export interface AgregarVenta {
    id?: number;
    api?: string;
    state?: string;
    descripcionProducto?: string;
    descripcionSubproducto?: string;
    descripcion?: string;
    valor?: number;
    valorIva?: number;
    obj?: VentaBaloto;
    listaApuestas?: FilaApuesta[];
    estado?: number;
    valorAjustado?: number;
}
