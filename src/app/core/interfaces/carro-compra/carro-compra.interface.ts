export interface CarroCompra {
    lista: ListaCompra[];
    estado: number;
}

export interface TerceroCarroCompra {
    id?: string | number;
    identificacion?: string;
    nombre?: string;
}

export interface ListaCompra {
    id?: number;
    api?: string;
    state?: string;
    descripcionProducto?: string;
    descripcionSubproducto?: string;
    descripcion?: string;
    valor?: number;
    valorIva?: number;
    obj?: ObjCompra;
    subproducto?: SubproductoCompra;
    valorAjustado?: number;
    estado?: number;
    serie1?: any;
    serie2?: any;
    mensaje?: string;
    puedeEditar?: boolean;
    pinter?: boolean;
    template?: string;
    imprime?: boolean;
    mensajeNoImpresion?: string;
    tipoPapel?: string;
    transaction?: ListaCompra;
}

export interface ObjCompra {
    operador: number;
    numero: string;
    servicio: string;
    validar: boolean;
    valor: number;
    valorIva: number;
    version: string;
    numeroTransaccionCliente: string;
    codigoMedioPago: string;
    parametroMaximoTransaccionesCarro?: string;
    terceroId?: string;
    terceroIdentificacion?: string;
    mensaje?: string;
    bonoRegalo?: BonoRegalo;
}

export interface BonoRegalo {
    id: string;
    codigoSeguridad: string;
    valorTotalTransacciones: string;
    listaProductos?: ListaproductoRedencionBonoRegalo[];
}

export interface ListaproductoRedencionBonoRegalo {
    id: number;
    producto: ProductoBonoRegalo;
    subProducto: SubProductoBonoRegalo;
    minimoCompra: number;
    valorTransaccion: number | null;
}

export interface ProductoBonoRegalo {
    id: number;
    idProducto: number | null;
    codigo: string | null;
    nombre: string | null;
    descripcion: string | null;
}

export interface SubProductoBonoRegalo {
    id: number;
    codigo: string | null;
    nombre: string | null;
    descripcion: string | null;
    producto: ProductoBonoRegalo;
    proveedorId: string | null;
    nitProveedor: string | null;
    codigoServicio: string | null;
}

export interface SubproductoCompra {
    operador: number;
    nombre: string;
    servicio: string;
    mascara: string;
    valorMinimo: number;
    valorMaximo: number;
    iva: number;
}

export interface ShopCarroCompra {
    estado: number | null;
    lista: ListaCompra[] | null;
    total: number | null;
    impuesto: number | null;
    subtotal: number | null;
    valorAjustado: number | null;
    valorDevuelta: number | null;
    valorRecibido: number | null;
    totalExitosas?: number | null;
    impuestoExitosas?: number | null;
    subtotalExitosas?: number | null;
    valorBono?: number;
}

export interface RespTransaccion {
    asesorPrepago?: boolean;
    imprime: boolean;
    mensajeNoImpresion: string;
    mensaje: string;
    saldoPrepago?: number;
    serie1: string;
    serie2: string;
    template: string;
}
