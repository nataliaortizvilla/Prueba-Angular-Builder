
export interface User {
    usuario: string;
    contrasena?: string;
    macs?: string[];
    sistema?: string;
    id?: number;
    password?: string;
}

export interface RespuestaAutenticacion {
    jwt: string;
    cambiaClave?: boolean;
    impresoras: string;
    mensajeServicio: string;
    direccionMac?: string;
    asesorPrepago: boolean;
    saldoPrepago: number;
    listaVersionesPermitidas?: string[];
    versionIncuba?: string;
    habilitaSeguroEnVenta: boolean;
    versionGiros: string;
    colorGiros?: string;
    nombreDepartamento?: string;
    equipoId?: string;
    usuarioId?: number;
    turnoDiaId: null;
    validaInactividadIncuba?: string;
}
