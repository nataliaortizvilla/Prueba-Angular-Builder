import { environment } from './../../../../../environments/environment';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { UserProfileService } from './../../user-profile.service';
import { InfoUsuario } from '../../../interfaces/recpaq/recarga-prepago/info-usuario.interface';
import { Parametros } from '../../../interfaces/recpaq/recarga-prepago/parametros.interface';
import { TransaccionesService } from '@core/interfaces/recpaq/transacciones/transacciones.interface';
import { catchError, map } from 'rxjs/operators';
import { TransaccionRecargaPrepago } from '@core/interfaces/recpaq/recarga-prepago/transaccion.interface';
import { SESION } from 'src/app/config/constants/almacenamiento.constant';


@Injectable({
    providedIn: 'root'
})
export class RecargaPrepagoService implements TransaccionesService {

    apiUrl = 'api/v1/recarga-prepago';
    constructor(private http: HttpClient, private userProfileService: UserProfileService) {
    }

    /**
     * Método para obtener los parametros iniciales de recarga
     *
     * @return Observable<any>
     */
    obtenerParametros(): Observable<Parametros> {
        return this.http.get<Parametros>(`${environment.apiJWTIncubaRest}${this.apiUrl}/parametros`, {
            headers: {
                Authorization: SESION.BEARER + ` ${this.userProfileService.getToken()}`
            }
        });
    }

    /**
     * Método para obtener los municipios segun el departamento
     *
     * @param identificacion string
     * @return Observable<any>
     */
    consultarUsuarioPrepago(identificacion: string): Observable<InfoUsuario> {
        return this.http.get<InfoUsuario>(`${environment.apiJWTIncubaRest}${this.apiUrl}/consultar-usuario/${identificacion}`, {
            headers: {
                Authorization: SESION.BEARER + ` ${this.userProfileService.getToken()}`
            }
        });
    }

    registrarTransaccion(datos: TransaccionRecargaPrepago): Observable<any> {
        return this.http.post<any>(`${environment.apiJWTIncubaRest}${this.apiUrl}`, datos, {
            headers: {
                Authorization: SESION.BEARER + ` ${this.userProfileService.getToken()}`
            }
        }).pipe(
            map((response: any) => {
                return response;
            }),
            catchError(error => {
                return throwError(error);
            })
        );
    }
}
