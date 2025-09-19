import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { CookieService } from "ngx-cookie";
import { Observable, throwError } from "rxjs";
import { catchError, map } from "rxjs/operators";
import { environment } from "src/environments/environment";
import { CryptoService } from "./util/crypto.service";

@Injectable({
    providedIn: "root",
})
export class TrayIconService {

    constructor(
        private http: HttpClient,
        private crypto: CryptoService,
        private cookieService: CookieService
    ) { }

    obtenerMacs(): Observable<string[]> {
        return this.http.get<string[]>(environment.trayIconUrl + '/mac').pipe(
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

    imprimir(data: any): Observable<any> {

        return this.http.get<any>(environment.trayIconUrl + '/impresion', {
            params: {
                template: data.template,
					reImpresion: data.reimpresion,
                    impresoras: this.crypto.decrypt(this.cookieService.get('impresoras'), false)
            }
        }).pipe(
            map(
                resp => {
                    return resp;
                }
            ),
            catchError(e => {
                console.log(e);
                return throwError(e);
            })
        );
    }

}
