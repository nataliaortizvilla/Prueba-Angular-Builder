import { InfoUsuario } from './info-usuario.interface';

export interface ListaRecargaPrepago {
    id: number | null;
    api: string;
    state: string;
    descripcionProducto: string;
    descripcionSubproducto: string;
    descripcion: string;
    valor: number;
    valorIva: number;
    obj: TransaccionRecargaPrepago;
    infoUsuario: InfoUsuario;
    estado?: number;
}

export interface TransaccionRecargaPrepago {
    id: number;
    identificacion: string;
    primerNombre: string;
    segundoNombre: string;
    primerApellido: string;
    segundoApellido: string;
    valor: number;
    validar?: boolean;
    valorIva?: number;
    version?: string;
    numeroTransaccionCliente?: string;
    codigoMedioPago?: string;
}
