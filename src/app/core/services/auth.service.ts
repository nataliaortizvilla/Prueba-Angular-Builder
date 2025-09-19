import { RespuestaAutenticacion } from './../interfaces/login/user.interface';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie';
import { of, Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { environment } from 'src/environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {

    logged = false;

    constructor(
        private http: HttpClient,
        private cookieService: CookieService
    ) { }

    isAuthenticated(): Observable<boolean> {
        return this.http.get(environment.apiUsuario + 'autenticacion/validarToken', {
                responseType: 'text',
                observe: 'response',
                headers: {
                    Authorization : `Bearer ${this.cookieService.get('token')}`
                }})
            .pipe(
                map(response => {

                    if (response.ok) {
                        this.logged = JSON.parse(response.body);
                        return this.logged
                    } else {
                        this.logged = false
                        return this.logged
                    }
                }),
                catchError(_ => of(false))

            )
    }

    isLoggedIn(): boolean {
        return this.logged;
    }


    validateNavigation() {

        this.http.get<any>(environment.apiUsuario + 'autenticacion/validarToken', {
            observe: 'response',
            headers: {
                Authorization : `Bearer ${this.cookieService.get('token')}`
            }})
            .toPromise()
            .then(response => {
                if (response.ok) {
                    this.logged = true;
                } else {
                    this.logged = false;
                }
            })
            .catch((err: HttpErrorResponse) => {
                this.logged = false;
            });

        return this.logged;
    }

    tokenRenewal() {
        this.http.get<any>(environment.apiUsuario + 'autenticacion/renovarToken', {
                observe: 'response',
                headers: {
                    Authorization : `Bearer ${this.cookieService.get('token')}`
                }})
            .toPromise()
            .then(response => {
                if (response.ok) {
					this.logged = true;
                    localStorage.setItem('dt',JSON.stringify(response.body["jwtFechaVencimiento"]));
                    this.cookieService.remove('token');
                    this.cookieService.put('token', response.body.jwt);
                } else {
                    this.logged = false;
                }
            })
            .catch((err: HttpErrorResponse) => {
                this.logged = false;
            });

        return this.logged;
	}

    isAboutToExpire(): boolean{
		const dateExpire = new Date(JSON.parse(localStorage.getItem('dt')))
		const milsegInterval = dateExpire.getTime() - this.getDateUtc().getTime()
        return milsegInterval < environment.applicationTimeout
	}

    logOff(returnUrl?): void {
        this.logged = false;
        this.authLogOff();
    }

    getDateUtc(): Date {
        return new Date(new Date().getTime() + new Date().getTimezoneOffset() * 60000);
    }

    public getToken(): string {
        return this.cookieService.get('token');
    }

    authLogOff(): void {
        this.http.post<any>(environment.apiUsuario + 'autenticacion/salir', null, {
            headers: {
                Authorization : `Bearer ${this.cookieService.get('token')}`
            }
        }).subscribe(
            respuesta => {
                this.cookieService.removeAll();
                localStorage.clear();
                window.open(environment.webHome + "/login", '_self');
            },
            error => {
                this.cookieService.removeAll();
            }
        );
    }

    validarSession(usuario){
        return this.http.post<RespuestaAutenticacion>(environment.apiUsuario + 'autenticacion/validar', usuario,
        { observe: 'response' });
    }

}
