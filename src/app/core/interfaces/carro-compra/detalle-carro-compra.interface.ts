import { ListaCompra } from './carro-compra.interface';
export interface DetalleCarroCompra {
    cabecera: CabeceraDetalleTablaCompra;
    lista: ListaCompra;
}

export interface CabeceraDetalleTablaCompra {
    field: string;
    header: string;
    width?: string;
}