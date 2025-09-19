import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
export interface AccesoNativo {
    imprimir(datos): Observable<any>;
    capturarHuella(datos): Observable<any>;
    obtenerHuella(datos): Observable<any>;
}

export  const ACCESO_NATIVO  = new InjectionToken<AccesoNativo[]>('logica para acceso nativo');

