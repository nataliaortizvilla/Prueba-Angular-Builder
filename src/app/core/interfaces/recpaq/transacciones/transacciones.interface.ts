
import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';

export interface RespuestaTransaccion {
    nitColaborador: string;
    usuario: string;
    puntoVenta: string;
    equipoId: string;
    proveedor: string;
    servicio: string;
    producto: string;
    referencia: string;
    valor: string;
    clienteId: string;
    cadenaImpresion: string;
}

export interface TransaccionesService {
    registrarTransaccion(datos: any): Observable<any>;
}

export const TRANSACCIONES_SERVICE = new InjectionToken<TransaccionesService[]>('logica para realizar transacciones');
