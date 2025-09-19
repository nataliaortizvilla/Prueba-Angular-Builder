import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import {
    setConfig, connectWebSocket, actionConectar, actionClose, sendPeticion,
    iniciarConexion, validarConexionWebSocketMS, veryfyWebsocket, respSocket,
    actionCapturarMac, actionConsultarHuella
} from '@core/utils/impresion-web-socket';
import { ImpresionService } from '@core/interfaces/impresion/impresion.interface';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})

export class ImpresionWebSocketService implements ImpresionService {

    configuracion = '';

    constructor() {
        this.cargarConfiguracionImpresion();
    }

    cargarConfiguracionImpresion(): void {
        this.configuracion = environment.ipPortWebsocket;
        setConfig(this.configuracion);
        this.iniciarConexion();
    }

    conexionWebSocket(): void {
        connectWebSocket();
    }

    accionConectar(): void {
        actionConectar();
    }

    accionCerrar(): void {
        actionClose();
    }

    enviarPeticion(servicio, parametros, solicitudVersion?): void {
        sendPeticion(servicio, parametros, solicitudVersion);
    }

    iniciarConexion(): void {
        iniciarConexion();
    }

    validarConexionWebSocketMS(paginaVisible): void {
        validarConexionWebSocketMS(paginaVisible);
    }

    verificarWebsocket(): boolean {
        return veryfyWebsocket();
    }

    public asignarImprimir(uri: string): void {
        this.enviarPeticion('IMPRESION', uri);
    }

    public obtenerImprimir(): string {
        return respSocket;
    }

    public getMac(): void {
        if (veryfyWebsocket() === true) {
            actionCapturarMac();
        }
    }

    public getHuella(consulta?: boolean): Observable<any> {
        if (veryfyWebsocket() === false) {
            const obj = actionConsultarHuella(consulta);
            return of(obj);
        } else {
            return null;
        }
    }

}
