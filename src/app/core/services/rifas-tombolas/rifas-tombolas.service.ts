import { environment } from './../../../../environments/environment';
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import { AbstractControl } from '@angular/forms';
import { Observable, throwError, of } from 'rxjs';
import { CookieService } from 'ngx-cookie';

import { RifasTombolasRespuesta } from '@core/interfaces/rifas-tombolas/rifas-tombolas.interface';
import { CabeceraDetalle } from '@core/interfaces/tablas/cabeceraDetalle.interface';

import { UserProfileService } from './../user-profile.service';
import { SESION } from '../../../config/constants/almacenamiento.constant';

@Injectable({
    providedIn: 'root'
})
export class RifasTombolasService {

    constructor(
        private http: HttpClient,
        private cookieService: CookieService,
        private userProfileService: UserProfileService
    ) { }


    /**
     * Método para obtener los parametros iniciales de rifas y tombolas que previamente
     * se mostraran en la grid
     */
    parametrosRifas(): Observable<RifasTombolasRespuesta> {
        return this.http.get<RifasTombolasRespuesta>(`${environment.apiRifasTombolas}api/v1/rifas_tombolas/parametros_venta_rifas`, {
            params: { indicadorPuntoVenta: true },
            headers: this.obtenerHeader()
        });
    }

    private obtenerHeader(): HttpHeaders {
        return new HttpHeaders({
            Authorization: `Bearer ${this.cookieService.get('token')}`,
        });
    }


    /**
     *
     * Método para realizar la agrupacion de las apuestas
     * @param venta any
     * @return  Observable<any>
     */
    agruparVenta(venta): Observable<any> {
        return this.http.post(`${environment.apiRifasTombolas}api/v1/rifas_tombolas/agrupar`, venta, {
            headers: this.obtenerHeader()
        }).pipe(
            catchError(error => {
                return throwError(error);
            })
        );
    }

    /**
     *
     * Método para consultar los premios disponibles
     * @param listaTransaccionRifa any
     * @return  Observable<any>
     */
    parametrosDisponible(listaTransaccionRifa): Observable<any> {
        const consultarConfiguracionRequest = {
            listaTransaccionRifas: listaTransaccionRifa.parametrosBase.listaRifasTombolasDisponibles
        };
        return this.http.post(`${environment.apiRifasTombolas}api/v1/rifas_tombolas/consultar_config`, consultarConfiguracionRequest, {
            headers: this.obtenerHeader()
        });
    }


    /**
     *
     * Método para consultar los números disponibles de la reserva
     * @param rifaSeleccionada any
     * @param estado any
     * @param rangoIni any
     * @param rangoFin any
     * @param consulta any
     * @return Observable<any>
     */
    consultarNumerosDisponibles(rifaSeleccionada, estado, rangoIni, rangoFin, consulta): Observable<any> {
        const producto = {
            id: null
        };
        const subProducto = {
            producto,
            id: null
        };
        const numeroRifa = {
            estado: null,
            rangoInicial: null,
            rangoFinal: null
        };
        const rifa = {
            subProducto,
            numeroRifa,
            rifaId: null
        };



        rifa.subProducto.producto.id = rifaSeleccionada.subProducto.producto.id;
        rifa.subProducto.id = rifaSeleccionada.subProducto.id;
        rifa.rifaId = rifaSeleccionada.rifaId;
        rifa.numeroRifa.estado = estado;
        rifa.numeroRifa.rangoInicial = rangoIni;
        rifa.numeroRifa.rangoFinal = rangoFin;

        return this.http.post(`${environment.apiRifasTombolas}api/v1/rifas_tombolas/consultar_num_disponibles`, {
            rifa,
            numeroPagina: consulta.pagina,
            registroPorPagina: consulta.numeroRegistros
        }, {
            headers: this.obtenerHeader()
        });
    }

    /**
     *
     * @param rifa any
     * @return Observable<any>
     */
    reservarNumeros(rifa): Observable<any> {

        return this.http.post(`${environment.apiRifasTombolas}api/v1/rifas_tombolas/reserva_numeros`, {
            rifa
        }, {
            headers: this.obtenerHeader()
        });
    }

    /**
     *
     * Método que consulta los parametros de la venta realizada
     * @param esPuntoVenta any
     * @param numeroPagina any
     * @param registroPorPagina any
     * @return Observable<any>
     */
    ventaRealizada(esPuntoVenta, numeroPagina, registroPorPagina): Observable<any> {
        const rifa = {
            esPuntoVenta
        };
        const VentaRifaMinimaRequest = {
            rifa,
            numeroPagina,
            registroPorPagina
        };
        return this.http.post(`${environment.apiRifasTombolas}api/v1/rifas_tombolas/venta_minima`, VentaRifaMinimaRequest, {
            headers: this.obtenerHeader()
        });
    }

    /**
     *
     * Método que consulta los parametros de la venta realizada
     * @param request any
     * @return  Observable<any>
     */
    consultarIncentivo(request): Observable<any> {

        return this.http.post(`${environment.apiRifasTombolas}api/v1/rifas_tombolas/consultar_incentivo`, request, {
            headers: this.obtenerHeader()
        });
    }

    /**
     *
     * @param request any
     * @return  Observable<any>
     */
    validarIdentificadorRaspa(request): Observable<any> {
        return this.http.post(`${environment.apiRifasTombolas}api/v1/rifas_tombolas/validar_identificador_raspa`, request, {
            headers: this.obtenerHeader()
        });
    }


    /**
     *
     * Método que consulta los registros de la venta realizada
     * @param radioSeleccionado any
     * @return Observable<any>
     */
    ventaRealizadaConsultaNumerosAleatorios(radioSeleccionado): Observable<any> {

        const producto = {
            id: radioSeleccionado.subProducto.producto.id
        };
        const subProducto = {
            id: radioSeleccionado.subProducto.id,
            producto
        };
        const rifa = {
            subProducto,
            rifaId: radioSeleccionado.rifaId
        };
        const ConsultaNumerosAleatoriosRequest = {
            rifa
        };

        return this.http.post(`${environment.apiRifasTombolas}api/v1/rifas_tombolas/numeros_aleatorios`, ConsultaNumerosAleatoriosRequest, {
            headers: this.obtenerHeader()
        });
    }

    /**
     *
     * @param rifasTombolas object
     * @return object
     */
    crearObjetoValidacion(rifasTombolas: AbstractControl[]): object {

        const objValidacion = {
            listaNumeroRifas: []
        };

        let indice = 0;
        for (const apuestaInfo of rifasTombolas) {
            if (apuestaInfo.get('valorTotal').value !== null) {
                const apuesta = {
                    id: indice,
                    rifaId: apuestaInfo.get('tipo').value.rifaId,
                    numero: apuestaInfo.get('numero').value
                };

                objValidacion.listaNumeroRifas.push(apuesta);

            }

            indice++;
        }

        return objValidacion;
    }

    /*****************************************************************************
    * Se crean los id´s para las apuestas y se setea la informacion validada del
    * servidor a cada una de las transacciones.
    *****************************************************************************/
    crearObjetoVenta(rifasTombolas: AbstractControl[], response, PARAMETROSX, responseIncGlobal): any[] {

        const listaTransacciones = [];
        for (const transaccionRifa of response.listaTransaccionRifas) {
            let rifa = transaccionRifa;


            const incentivoPromocionalll = {
                id: null,
                transaccionId: rifa.incentivoPromocional.transaccionId
            };


            rifa = {
                rifaId: rifa.rifaId,
                listaNumerosRifa: rifa.listaNumerosRifa,
                incentivoPromocional: incentivoPromocionalll
            };

            const VentaRifaRequest = {
                rifa,
                valor: 0,
                valorIva: 0
            };



            for (const apuestaInfo of rifasTombolas) {
                if (apuestaInfo.get('tipo').value.rifaId === rifa.rifaId) {
                    VentaRifaRequest.valor = apuestaInfo.get('tipo').value.valor * VentaRifaRequest.rifa.listaNumerosRifa.length;
                    VentaRifaRequest.valorIva = VentaRifaRequest.valorIva + ((VentaRifaRequest.valor * PARAMETROSX.iva) / 100);
                    break;
                }
            }

            listaTransacciones.push(VentaRifaRequest);
        }

        if (responseIncGlobal.listaTransaccionRifas !== null) {
            for (const transaccion of listaTransacciones) {
                const request = transaccion;
                const rifa = transaccion.rifa;
                for (const transaccionRifa of responseIncGlobal.listaTransaccionRifas) {
                    const inc = transaccionRifa;
                    if (rifa.incentivoPromocional.transaccionId === inc.incentivoPromocional.transaccionId) {
                        rifa.incentivoPromocional.id = inc.incentivoPromocional.id;
                        request.valor = request.valor + inc.incentivoPromocional.valor;
                        request.valorIva = request.valorIva + ((request.valor * PARAMETROSX.iva) / 100);
                    }

                }
            }
        }
        return listaTransacciones;
    }

    registrarTransaccion(datos: any, urlApi?: string): Observable<any> {
        return this.http.post<any>(`${environment.apiRifasTombolas}${urlApi}/api/v1/rifas_tombolas`, datos, {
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

    /**
     * Método que devuelve los header de las columas de la
     * tabla de rifas y tombolas disponibles
     * @returns Observable<CabeceraDetalle
     */
    obtenerCabecerasDetalleDisponibles(): Observable<CabeceraDetalle[]> {
        const CABECERADETALLE = [
            { field: 'valor', header: 'RIFAS_TOMBOLAS.headerValor', width: '75px' },
            { field: 'loteria', header: 'RIFAS_TOMBOLAS.headerLoteria', width: '' },
            { field: 'fechaSorteo', header: 'RIFAS_TOMBOLAS.headerfechaSorteo', width: '' },
            { field: 'tipoPremio', header: 'RIFAS_TOMBOLAS.headerTipoPremio', width: '' },
            { field: 'premio', header: 'RIFAS_TOMBOLAS.headerPremio', width: '' }
        ];
        return of(CABECERADETALLE);
    }

    /**
     * Método que devuelve los header de las columas de la
     * tabla de ventas realizadas
     * @returns Observable<CabeceraDetalle
     */
    obtenerCabecerasDetalleVentas(): Observable<CabeceraDetalle[]> {
        const CABECERADETALLE = [
            { field: 'producto', header: 'RIFAS_TOMBOLAS.headerProducto', width: '' },
            { field: 'subproducto', header: 'RIFAS_TOMBOLAS.headerSubProducto', width: '' },
            { field: 'nombre', header: 'RIFAS_TOMBOLAS.headerNombre', width: '' },
            { field: 'fechaSorteo', header: 'RIFAS_TOMBOLAS.headerfechaSorteo', width: '' },
            { field: 'valor', header: 'RIFAS_TOMBOLAS.headerValor', width: '' },
            { field: 'cantidadmin', header: 'RIFAS_TOMBOLAS.headerCantidadMin', width: '' },
            { field: 'cantidadven', header: 'RIFAS_TOMBOLAS.headerCantidadVend', width: '' }
        ];
        return of(CABECERADETALLE);
    }

}
