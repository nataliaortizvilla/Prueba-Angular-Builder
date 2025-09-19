import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TransaccionesService } from '@core/interfaces/recpaq/transacciones/transacciones.interface';
import { catchError, map } from 'rxjs/operators';
import { UserProfileService } from '@core/services/user-profile.service';
import { TransaccionRecargaPrepago } from '@core/interfaces/recpaq/recarga-prepago/transaccion.interface';
import { throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { SESION } from 'src/app/config/constants/almacenamiento.constant';


@Injectable({
  providedIn: 'root'
})
export class RecpaqTransaccionesService implements TransaccionesService{

  constructor(private http: HttpClient, private userProfileService: UserProfileService) { }

  registrarTransaccion(datos: TransaccionRecargaPrepago){
    return this.http.post<any>(`${environment.apiJWTIncubaRest}api/recarga/`, datos, {
      headers: {
        Authorization : SESION.BEARER + ` ${this.userProfileService.getToken()}`
      }
    }).pipe(
      map( (response: any) =>{
        return response;
      }),
      catchError(error => {
        return throwError(error);
      })
    );
  }

}
