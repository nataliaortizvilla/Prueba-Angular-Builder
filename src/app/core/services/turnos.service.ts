import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie';
import { Observable, of, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { TurnosRespuesta } from '@core/interfaces/login/turnos-respuesta.interface';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TurnosService {

  constructor(
    private http: HttpClient,
    private cookieService: CookieService,
  ) { }

  ObtenerTurnos(macs): Observable<TurnosRespuesta>{
    const peticion = {
      macs : macs
    }
    return this.http.post<TurnosRespuesta>(environment.apiCore + 'turnos/consultarTurnos', peticion);
  }

  registrarTurno(info){
    return this.http.post(environment.apiCore + 'turnos/registrar-turno', info,{
      headers: {
        Authorization : `Bearer ${this.cookieService.get('token')}`
      }
    }).pipe(
        map(
          resp => {
            return resp;
          }
        ),
        catchError(e => {
          return throwError(e);
        })
      );
  }

  registrarFinTurno(){
    return this.http.post(environment.apiCore + 'turnos/finalizar-turno', null,{
      headers: {
        Authorization : `Bearer ${this.cookieService.get('token')}`
      }
    }).pipe(
      map(resp => {
        return resp;
      }),
      catchError(
        e => {
          return throwError(e.error);
        }
      )
    );
  }

  validarTurnoUsuario(datos): Observable < any >{
    return this.http.post(environment.apiCore + 'turnos/validar-turno-usuario', datos).pipe(
         map(
           resp => {
             console.log('map => ', resp);
             return resp;
           }
         ),
         catchError(e => {
           return throwError(e);
         })
       );
  }

}
