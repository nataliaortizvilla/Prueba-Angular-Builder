import { InjectionToken } from "@angular/core";

export interface ImpresionService {
    conexionWebSocket();
    accionConectar();
    enviarPeticion(servicio, parametros, solicitudVersion?);
    iniciarConexion();
    accionCerrar?();
    accionCapturaFoto?();
    accionCapturaDatos?(opcion: boolean);
    accionCapturaDatosPagoPremio?(nombreManagedBeanEnviaPetcion);
    accionValidaHuella?();
    accionCentral?(calidad, isoHuella);
    accionEnrola?(calidadImagen, rutaImagenes, nombreArchivo);
    accionEnrolaCRM?();
    accionRetorneIso?();
    accionCapturarCodigoBarra1D?();
    accionVersion?();
    validarConexionWebSocketMS(paginaVisible);
    verificarWebsocket();
    asignarImprimir?(servicio);
}

export interface ConfiguracionImpresion {
    PORTZUUL: number,
    PROTOCOLOZUUL: string,
    IPPORTWEBSOCKET: string,
    EXPIRED: number,
    BNETRECAUDOS: string,
    SECUENCIA: string,
    TIMEOUTLOGIN: number,
    lOGIN: string,
    GENERALINFO: GeneralInfo
}

export interface GeneralInfo {
    EMPRESA: string,
    COPYRIGHT: string,
    DIRECCION: string,
    UBICACION: string,
    TELEFONO: string
}

export  const IMPRESION_SERVICE  = new InjectionToken<ImpresionService[]>('logica para imprimir');
