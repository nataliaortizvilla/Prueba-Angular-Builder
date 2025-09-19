import { environment } from './../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CabeceraDetalle } from '@core/interfaces/tablas/cabeceraDetalle.interface';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { UserProfileService } from '../user-profile.service';
import { RespuestaNumeros } from '@core/interfaces/consultas/respuesta.numeros.interface';
import { CookieService } from 'ngx-cookie';
import { RespuestaLoterias } from '@core/interfaces/consultas/respuesta-loterias.interface';
import { RespuestaResultados } from '@core/interfaces/consultas/respuesta-resultados.interface';
import { CarouselProductoVenta } from '@core/interfaces/carousel-producto-venta/carousel-producto-venta.interface';

@Injectable({
    providedIn: 'root',
})
export class ApuestasService {
    decodedJWT = JSON.parse(window.atob(this.cookieService.get('token').split('.')[1]));
    servicios: string[] = this.decodedJWT.auth.split(';');
    constructor(private http: HttpClient, private userProfileService: UserProfileService, private cookieService: CookieService) { }

    obtenerLoterias(tipoConsulta: string): Observable<RespuestaLoterias> {
        return this.http
            .get<RespuestaLoterias>(`${environment.apiJWTIncubaRest}/api/v1/consulta/${tipoConsulta}/parametros`, {
                headers: {
                    Authorization: `Bearer ${this.userProfileService.getToken()}`,
                },
            })
            .pipe(
                map(
                    (response) => this.asignarDescripcionLargaLoteria(response),
                    (error) => error
                )
            );
    }

    obtenerCabecerasDetalle(): Observable<CabeceraDetalle[]> {
        const CABECERADETALLE = [
            { field: 'codigo', header: 'Código', width: '' },
            { field: 'nombre', header: 'Loteria', width: '' },
            { field: 'numero', header: 'Número', width: '' },
        ];
        return of(CABECERADETALLE);
    }

    consultarNumeros(informacion): Observable<RespuestaNumeros> {
        return this.http
            .get<RespuestaNumeros>(`${environment.apiJWTIncubaRest}/api/v1/consulta/numeros-quedados/lista`, {
                headers: {
                    Authorization: `Bearer ${this.userProfileService.getToken()}`,
                },
                params: {
                    loteriaId: informacion.loteriaId,
                    numeroPagina: informacion.numeroPagina,
                    registroPorPagina: informacion.registroPorPagina,
                },
            })
            .pipe(
                map(
                    (response) => response,
                    (error) => error
                )
            );
    }

    asignarDescripcionLargaLoteria(lista: RespuestaLoterias): RespuestaLoterias {
        lista.loterias.forEach((item) => {
            item.descripcion = item.codigo + ' - ' + item.nombre;
        });
        return lista;
    }

    obtenerCabecerasResultadosDetalle(): Observable<CabeceraDetalle[]> {
        const CABECERADETALLE = [
            { field: 'fechaSorteo', header: 'Fecha Sorteo', width: '' },
            { field: 'loteriaNombre', header: 'Loteria', width: '' },
            { field: 'numeroGanador', header: 'Número Ganador', width: '' },
            { field: 'serie', header: 'Serie', width: '' },
        ];
        return of(CABECERADETALLE);
    }

    consultarResultados(filtros): Observable<RespuestaResultados> {
        return this.http
            .get<RespuestaResultados>(`${environment.apiJWTIncubaRest}/api/v1/consulta/resultados/lista`, {
                headers: {
                    Authorization: `Bearer ${this.userProfileService.getToken()}`,
                },
                params: filtros,
            })
            .pipe(
                map(
                    (response) => response,
                    (error) => error
                )
            );
    }

    imprimirResultados(filtros): any {
        return this.http
            .get(`${environment.apiJWTIncubaRest}api/v1/consulta/resultados/imprimir`, {
                headers: {
                    Authorization: `Bearer ${this.userProfileService.getToken()}`,
                },
                params: filtros,
            })
            .pipe(
                map(
                    (response) => response,
                    (error) => error
                )
            );
    }

    obtenerListaProductos(): CarouselProductoVenta[] {
        let listaProductosNew = [];
        let listaProductosTmp = [];

        listaProductosTmp.push({ nombre: 'Chance', id: '30', descripcion: 'chance' },
            { nombre: 'Astro', id: '20', descripcion: 'astro' },
            { nombre: 'Loteria', id: '19', descripcion: 'loteria' },
            { nombre: 'Chance Millonario', id: '51', descripcion: 'chancemillonario' },
            { nombre: 'Baloto', id: '41', descripcion: 'baloto' },
            { nombre: '2X3', id: '3034', descripcion: 'dosportres' },
            { nombre: 'Rifas Tómbolas', id: '3202', descripcion: 'rifastombolas' },
            { nombre: 'MultiPlay', id: '3001', descripcion: 'multiplay' },
            { nombre: 'Raspa Físico', id: '2743', descripcion: 'raspafisico' });

        for (var i = 0, len = listaProductosTmp.length; i < len; i++) {
            if (this.servicios.indexOf(listaProductosTmp[i].id) !== -1) {
                listaProductosNew.push(listaProductosTmp[i]);
            }

        }

        return listaProductosNew;

    }

    obtenerHeaders(): any {
        return [
            { descripcion: 'Actividad' },
            { descripcion: 'Atajo' }
        ];
    }

    obtenerAtajosTeclado(opcion: string): any {
        switch (opcion) {
            case 'Apuestas': return [
                { descripcion: 'Entrar a la página de realizar apuestas', atajo: 'Alt+A' },
                { descripcion: 'Moverse en el carrusel a la izquierda', atajo: 'Ctrl+←' },
                { descripcion: 'Moverse en el carrusel a la derecha', atajo: 'Ctrl+→' },
                { descripcion: 'Agregar línea', atajo: 'Ctrl+↓' },
                { descripcion: 'Eliminar línea', atajo: 'Ctrl+↑' },
                { descripcion: 'Seleccionar producto en el carrusel', atajo: 'Ctrl+Enter' },
                { descripcion: 'Generar número aleatorio de 3 cifras', atajo: 'Ctrl+3' },
                { descripcion: 'Generar número aleatorio de 4 cifras', atajo: 'Ctrl+4' },
                { descripcion: 'Ir al buscador principal', atajo: 'Ctrl+F' },
                { descripcion: 'Seleccionar todas las loterías y juegos autorizados', atajo: 'Ctrl+E' },
                { descripcion: 'Borrar subproducto', atajo: 'Ctrl+G' },
                { descripcion: 'Duplicar apuesta', atajo: 'Ctrl+V' }
            ];

            case 'Recargas': return [

            ];

            case 'General': return [
            ];

            case 'Recargas': return [
            ];
        }
    }

}
