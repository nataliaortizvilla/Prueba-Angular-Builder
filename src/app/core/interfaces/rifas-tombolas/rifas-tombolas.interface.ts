export interface RifasTombolasRespuesta {
    iva:                           number;
    listaProductos:                ListaProducto[];
    listaSubproductos:             ListaSubproducto[];
    listaRifasTombolasDisponibles: ListaRifasTombolasDisponible[];
    numeroFilas:                   number;
}

export interface ListaProducto {
    id:          number;
    idProducto:  null;
    codigo:      null | string;
    nombre:      null | string;
    descripcion: null;
}

export interface ListaRifasTombolasDisponible {
    rifaId:               number;
    valor:                number;
    subProducto:          ListaSubproducto;
    nombreRifa:           string;
    numeroRifa:           null;
    listaNumerosRifa:     null;
    esPuntoVenta:         boolean;
    nombreCorto:          string;
    cifras:               number;
    cantidadMinNum:       number;
    obligatorioAleatorio: boolean;
    listaPlanPremioRifa:  null;
    fechaSorteo:          string;
    incentivoPromocional: null;
    accionReserva:        null;
    listaJerarquiaMinVta: null;
}

export interface ListaSubproducto {
    id:             number;
    codigo:         string;
    nombre:         string;
    descripcion:    null;
    producto:       ListaProducto;
    proveedorId:    null;
    nitProveedor:   null;
    codigoServicio: null;
}

export interface AgruparVentaRespuesta {
    listaTransaccionRifas: ListaTransaccionRifa[];
}

export interface ListaTransaccionRifa {
    rifaId:               number;
    valor:                null;
    subProducto:          null;
    nombreRifa:           null;
    numeroRifa:           null;
    listaNumerosRifa:     ListaNumerosRifa[];
    esPuntoVenta:         boolean;
    nombreCorto:          null;
    cifras:               null;
    cantidadMinNum:       null;
    obligatorioAleatorio: null;
    listaPlanPremioRifa:  null;
    fechaSorteo:          null;
    incentivoPromocional: IncentivoPromocional;
    accionReserva:        null;
    listaJerarquiaMinVta: null;
}

export interface ListaNumerosRifa {
    selected:          boolean;
    id:                null;
    rifaId:            null;
    numero:            string;
    series:            null;
    estado:            null;
    descripcionEstado: null;
    cantidad:          null;
    rangoInicial:      null;
    rangoFinal:        null;
}

export interface IncentivoPromocional {
    transaccionId: number;
}

export interface InfoModalDisponibles {
    parametrosBase: RifasTombolasRespuesta;
}
