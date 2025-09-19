import { environment } from './../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CabeceraDetalle } from '@core/interfaces/tablas/cabeceraDetalle.interface';
import { AgregarVenta } from '@core/interfaces/ventas/agregar-venta.interface';
import { RespuestaBaloto } from '@core/interfaces/ventas/respuesta-baloto.interface';
import { VentaBaloto } from '@core/interfaces/ventas/venta-baloto.interface';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';

import { UserProfileService } from '../user-profile.service';

@Injectable({
    providedIn: 'root'
})
export class BalotoService {

    constructor(
        private http: HttpClient,
        private userProfileService: UserProfileService
    ) { }

    obtenerParametros(): Observable<RespuestaBaloto> {
        return this.http.get<RespuestaBaloto>(`${environment.apiJWTIncubaRest}api/v1/baloto/parametros`,
            {
                headers: {
                    Authorization: `Bearer ${this.userProfileService.getToken()}`
                }
            }).pipe(
                map(response => response, error => error)
            );
    }

    validarVenta(venta: VentaBaloto): any {
        return this.http.post<VentaBaloto>(`${environment.apiJWTIncubaRest}api/v1/baloto/validar-venta`, venta,
            {
                headers: {
                    Authorization: `Bearer ${this.userProfileService.getToken()}`
                }
            }).pipe(
                map(response => response, error => error)
            );
    }

    consultarAcumulado(): any {
        return this.http.get(`${environment.apiJWTIncubaRest}api/v1/baloto/acumulado`,
            {
                headers: {
                    Authorization: `Bearer ${this.userProfileService.getToken()}`
                },
                params: {
                    codigoTipoReporte: '004'
                }
            }).pipe(
                map(response => response, error => error)
            );
    }

    obtenerCabecerasDetalleSorteo(): Observable<CabeceraDetalle[]> {
        const CABECERADETALLE = [
            { field: 'sorteo', header: 'BALOTO.headerSorteo', width: '' },
            { field: 'baloto', header: 'BALOTO.headerBaloto', width: '' },
            { field: 'ravancha', header: 'BALOTO.headerRevancha', width: '' }
        ];
        return of(CABECERADETALLE);
    }

    consultarUltimoSorteo(): any {
        return this.http.get(`${environment.apiJWTIncubaRest}api/v1/baloto/consultar/sorteo`,
            {
                headers: {
                    Authorization: `Bearer ${this.userProfileService.getToken()}`
                },
                params: {
                    codigoTipoReporte: '001'
                }
            }).pipe(
                map(response => response, error => error)
            );
    }

    obtenerCabecerasDetalleReportes(): Observable<CabeceraDetalle[]> {
        const CABECERADETALLE = [
            { field: 'div', header: 'Div', width: '' },
            { field: 'ganadores', header: 'Ganadores', width: '' },
            { field: 'cantidad', header: 'Cantidad', width: '' }
        ];
        return of(CABECERADETALLE);
    }

    consultarReportes(codTipoReporte: string): any {
        return this.http.get(`${environment.apiJWTIncubaRest}api/v1/baloto/consultar/reportes`,
            {
                headers: {
                    Authorization: `Bearer ${this.userProfileService.getToken()}`
                },
                params: {
                    codigoTipoReporte: codTipoReporte
                }
            }).pipe(
                map(response => response, error => error)
            );
    }

    ventaDirecta(venta: AgregarVenta): any {
        return this.http.post(`${environment.apiJWTIncubaRest}api/v1/baloto`, venta,
            {
                headers: {
                    Authorization: `Bearer ${this.userProfileService.getToken()}`
                }
            }).pipe(
                map(response => response, error => error)
            );
    }

}
