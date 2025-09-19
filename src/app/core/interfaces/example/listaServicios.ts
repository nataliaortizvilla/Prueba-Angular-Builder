import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';

export interface ListaServicios {
    id: number;
    name: string;
}

export interface ListaServiciosService {
    obtenerListaServicios(): Observable <ListaServicios[]>;
}

export const LISTA_SERVICIOS_SERVICE  = new InjectionToken<ListaServiciosService[]>('logica para obtener lista de servicios');
