import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ListaServicios, ListaServiciosService } from '@core/interfaces/example/listaServicios';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class ListaMenuServiciosService implements ListaServiciosService {

    constructor(private http: HttpClient) { }

    obtenerListaServicios(): Observable<any> {
        return this.http.get<ListaServicios[]>(`${environment.sfPosWebBase}/assets/lista-servicios.json`);
    }

}
