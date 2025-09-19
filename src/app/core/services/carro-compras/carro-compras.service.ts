import { CabeceraDetalleTablaCompra } from './../../interfaces/carro-compra/detalle-carro-compra.interface';
import { Injectable } from '@angular/core';
import { of, Observable, Subject } from 'rxjs';
import {
    CARRO_ESTADO,
    CARRO_TRANS_ESTADO,
} from '../../../config/constants/estado-carro-compras.constant';
import { HttpClient } from '@angular/common/http';
import { UserProfileService } from '../user-profile.service';
import { AlertService } from '../util/alert.service';
import { COOKIES } from '../../../config/constants/almacenamiento.constant';
import {
    ListaCompra,
    CarroCompra,
    BonoRegalo,
} from '../../interfaces/carro-compra/carro-compra.interface';
import { CookieService } from 'ngx-cookie';
import { TranslateService } from '@ngx-translate/core';
import { LibWebCarroCompraService } from '@superflex/lib-web-carro-compra';
import { MedioPago } from '@core/interfaces/carro-compra/medio-pago.interface';
import { takeUntil } from 'rxjs/operators';
import { CryptoService } from '../util/crypto.service';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root',
})
export class CarroComprasService {
    totalSaldoPrepago: number;
    unsubscribe$ = new Subject<void>();
    apiBase = '';
    constructor(
        private http: HttpClient,
        private userProfileService: UserProfileService,
        private alertService: AlertService,
        private cookieService: CookieService,
        private crypto: CryptoService,
        private translate: TranslateService,
        private libCarroCompraService: LibWebCarroCompraService
    ) {
        //this.actualizarCarroComprasTopBar();
    }

    obtenerCabecerasDetalle(): Observable<CabeceraDetalleTablaCompra[]> {
        const cabecerasDetalle = [
            {
                field: 'descripcion',
                header: 'CARRO_COMPRAS.tablaDetalle.descripcion',
                width: '30%',
            },
            {
                field: 'valorIva',
                header: 'CARRO_COMPRAS.tablaDetalle.valorIva',
                width: '15%',
            },
            {
                field: 'valor',
                header: 'CARRO_COMPRAS.tablaDetalle.valor',
                width: '15%',
            },
            {
                field: 'ajuste',
                header: 'CARRO_COMPRAS.tablaDetalle.ajuste',
                width: '15%',
            },
            {
                field: 'acciones',
                header: 'CARRO_COMPRAS.tablaDetalle.acciones',
                width: '20%',
            },
        ];
        return of(cabecerasDetalle);
    }

    armarPeticion(transaction: ListaCompra, opciones): Promise<any> {
        if (environment.incubaRest === "S") {
            this.apiBase = environment.apiJWTIncubaRest;
        } else {
            this.apiBase = '';
        }
        return new Promise((resolve) => {
            transaction.transaction = { ...transaction };
            transaction.obj.terceroId = opciones.tercero.id;
            transaction.obj.terceroIdentificacion = opciones.tercero.identificacion;

            const promesaCarroCompras = this.http
                .post<any>(
                    `${this.apiBase + transaction.api}`,
                    transaction.obj,
                    {
                        headers: {
                            Authorization: `Bearer ${this.userProfileService.getToken()}`,
                        },
                    }
                )
                .toPromise();
            return promesaCarroCompras
                .then((resp: any) => {
                    transaction.imprime = resp.imprime;
                    transaction.mensajeNoImpresion = resp.mensajeNoImpresion;
                    transaction.template = resp.template;
                    transaction.serie1 = resp.serie1;
                    transaction.serie2 = resp.serie2;
                    transaction.tipoPapel = resp.tipoPapel;
                    transaction.mensaje = this.translate.instant(
                        'CARRO_COMPRAS.transaccion.exito'
                    );

                    /* Se extrae la información del usuario prepago */
                    // sessionStorage.asesorPrepago = resp.asesorPrepago;
                    // sessionStorage.saldoPrepago = resp.saldoPrepago;

                    if (
                        this.saldoPrepago &&
                        this.saldoPrepago >= transaction.valor
                    ) {
                        this.totalSaldoPrepago =
                            this.saldoPrepago - transaction.valor;
                        sessionStorage.setItem(
                            'saldoPrepago',
                            this.totalSaldoPrepago.toString()
                        );
                        this.cookieService.put(
                            'saldoPrepago',
                            this.totalSaldoPrepago.toString()
                        );
                    }
                    if (transaction.imprime && transaction.template !== '') {
                        transaction.estado = CARRO_TRANS_ESTADO.EXITOSA;
                    } else {
                        transaction.mensaje = transaction.mensajeNoImpresion;
                        transaction.estado = CARRO_TRANS_ESTADO.SIN_TEMPLATE;
                    }

                    //GUARDAR TODO EL CARRO CON EL NUEVO ESTADO
                    resolve(0);
                })
                .catch((resp: any) => {
                    /**********************************************
                Si la transacción debe validar
                ************************************************/
                    if (resp.status === 409) {
                        transaction.estado = CARRO_TRANS_ESTADO.VALIDAR;
                    } else {
                        transaction.estado = CARRO_TRANS_ESTADO.ERROR;
                    }
                    transaction.mensaje = resp.error.mensaje;

                    //GUARDAR TODO EL CARRO CON EL NUEVO ESTADO
                    resolve(0);
                });
        });
    }

    /**
     * Función que valida si el carro de compras se encuntra valido para salir del el
     * @param boolean isLimpiar
     * @return boolean
     */
    esValidoParaSalir(isLimpiar: boolean): boolean {
        const carroCompras = this.obtenerCarroCompras;
        isLimpiar = isLimpiar || false;

        if (!carroCompras) {
            return false;
        }
        if (carroCompras.estado === CARRO_ESTADO.CHECKOUT) {
            if (!isLimpiar && !carroCompras.lista) {
                return false;
            }

            for (const lista of carroCompras.lista) {
                if (
                    lista.estado === CARRO_TRANS_ESTADO.VALIDAR ||
                    lista.estado === CARRO_TRANS_ESTADO.EXITOSA ||
                    lista.estado === CARRO_TRANS_ESTADO.ERROR_IMPRESION
                ) {
                    return false;
                }
            }

            if (!isLimpiar && carroCompras.lista.length !== 0) {
                return false;
            }
        }
        return false;
    }

    /**
     * Función para eliminar una transaction del carro de compras
     * @params id number
     */

    removerTransaction(index: number): Observable<any> {
        return this.libCarroCompraService.removerTransaccion(index);
    }

    /**
     * Función para eliminar una transaction del carro de compras
     * @param request objeto
     * @return Observable<any>
     */
    ajustarValor(request): Promise<any> {
        return this.http
            .post<any>(
                `${environment.apiJWTIncubaRest}api/v1/consultar-parametros/ajustarValor`,
                request,
                {
                    headers: {
                        Authorization: `Bearer ${this.userProfileService.getToken()}`,
                    },
                }
            )
            .toPromise();
    }

    /**
     * Función para obtener el cart
     * @return CarroCompras
     */
    get obtenerCarroCompras(): CarroCompra {
        return this.libCarroCompraService.obtenerCarroComprasMicroFrontEndCarro();
    }

    /**
     * *  Metodos para validar  con la nueva libreria del carro de compras
     * Por el momento se pondran null (this.libCarroCompraService.obtenerCarroCompras().lista)
     *
     */
    obtenerLista(): ListaCompra[] {
        return this.libCarroCompraService.obtenerListadoCarroComprasMicroFrontEndCarro();
    }

    get saldoPrepago(): number {
        return parseFloat(this.crypto.decrypt(this.cookieService.get('saldoPrepago'), true));
    }

    /**
     * Función para calcular el valor total
     * @return number
     */
    obtenerTotal(): number {
        return this.obtenerSumaPropiedad('valorAjustado');
    }

    /**
     * Función para calcular el valor total de las transacciones exitosas
     * @return number
     */
    obtenerTotalExitosas(): number {
        return this.obtenerSumaPropiedad(
            'valorAjustado',
            CARRO_TRANS_ESTADO.EXITOSA
        );
    }

    /**
     * Función para calcular los impuestos
     * @return number
     */
    obtenerImpuesto(): number {
        return this.obtenerSumaPropiedad('valorIva');
    }

    /**
     * Función para calcular los impuestos
     * @return number
     */
    obtenerImpuestoExitosas(): number {
        return this.obtenerSumaPropiedad(
            'valorIva',
            CARRO_TRANS_ESTADO.EXITOSA
        );
    }

    /**
     * Función para enviar datos al servidor REST
     * @param  opciones objeto
     * @return void
     */
    enviar(opciones): Promise<any> {
        opciones.validarTransaccionId = opciones.validarTransaccionId || false;

        /***********************************************
        Se validan que existan transacciones en el carro
        ***********************************************/
        if (this.libCarroCompraService.obtenerCantidadItemsCarro <= 0) {
            //this.obtenerLista().length <= 0) {
            throw new Error(
                this.translate.instant(
                    'CARRO_COMPRAS.transaccion.validarCantidad'
                )
            );
        }

        this.obtenerCarroCompras.estado = 2;
        let ListaCarro = [...this.obtenerLista()];
        let bonoRegalo: BonoRegalo = this.obtenerBonoRegalo().obj;

        return ListaCarro.reduce(async (previousPromise, transaction) => {
            await previousPromise;

            if (
                transaction.estado !== CARRO_TRANS_ESTADO.CREADA &&
                transaction.estado !== CARRO_TRANS_ESTADO.VALIDAR
            ) {
                return Promise.resolve();
            }

            bonoRegalo.listaProductos.forEach(productoLista => {
                if(bonoRegalo != null){
                    if(productoLista.producto.nombre === transaction.descripcionSubproducto.toUpperCase()) {
                        transaction.obj.bonoRegalo = {
                            id: bonoRegalo.id,
                            codigoSeguridad: bonoRegalo.codigoSeguridad,
                            valorTotalTransacciones: bonoRegalo.valorTotalTransacciones
                        }
                        bonoRegalo = null;
                    }
                }
            });

            if (opciones.validarTransaccionId) {
                if (transaction.id === opciones.validarTransaccionId) {
                    transaction.obj.validar = true;
                    return this.armarPeticion(transaction, opciones);
                }
            } else {
                return this.armarPeticion(transaction, opciones);
            }
        }, Promise.resolve());
    }

    /**
     * Metodo auxiliar que retorna la suma de la propiedad en la lista
     * @param string propiedad objeto lista
     * @return number
     */
    obtenerSumaPropiedad(propiedad: string, estado?: number): number {
        let total = 0;
        let totalExitosa = 0;
        const lista = this.obtenerLista();
        for (const llave in lista) {
            if (Object.prototype.hasOwnProperty.call(lista, llave)) {
                const transaction = lista[llave];
                if (transaction.estado === estado) {
                    totalExitosa += parseFloat(transaction[propiedad]);
                }
                total += parseFloat(transaction[propiedad]);
            }
        }
        return estado ? totalExitosa : total;
    }

    obtenerBonoRegalo(): any {
        const lista = this.obtenerLista();
        const bonoRegalo = lista.filter(
            (item) => item.descripcion === 'Bono Regalo'
        );
        return bonoRegalo[0];
    }

    editarProducto(producto: any): Observable<any> {
        return this.libCarroCompraService.guardarItem(
            producto,
            COOKIES.TRANSACCION_COMPRAS
        );
    }

    actualizarCarroComprasTopBar(): void {
        this.libCarroCompraService.actualizarCarroObservable
            .pipe(takeUntil(this.unsubscribe$))
            .subscribe(
                (actualizar) => {
                    if (actualizar) {
                        //this.estaCarroActualizado = actualizar;
                        //this.carroCompras = this.libCarroCompraService.obtenerCarroCompras();
                        /* this.iniciarCarro(); */
                        //this.actualizarCarroSubject.next(true);
                    }
                },
                (error) => {
                    this.alertService.exception(error);
                }
            );
    }
    limpiar(): Observable<any> {
        return this.libCarroCompraService.limpiarCarroCompras();
    }

    get actualizarCarroObservable(): Observable<boolean> {
        return this.libCarroCompraService.actualizarCarroObservable;
    }

    obtenerMediosPago(): Observable<MedioPago[]> {
        const medioPagoDetalle = [
            {
                nombre: this.translate.instant('CARRO_COMPRAS.efectivo'),
                codigo: 'EFEC',
            },
            {
                nombre: this.translate.instant('CARRO_COMPRAS.prepago'),
                codigo: 'PREP',
            },
        ];
        return of(medioPagoDetalle);
    }

    /**
     * Metodo auxiliar que retorna la suma de la propiedad en la lista
     * @param string propiedad objeto lista
     * @return number
     */
    obtenerSumaPropiedadExitosa(
        propiedad: string,
        lista: ListaCompra[],
        estado?: number
    ): number {
        let total = 0;
        let totalExitosa = 0;

        for (const llave in lista) {
            if (Object.prototype.hasOwnProperty.call(lista, llave)) {
                const transaction = lista[llave];
                if (
                    transaction.estado === CARRO_TRANS_ESTADO.EXITOSA ||
                    transaction.estado === CARRO_TRANS_ESTADO.SIN_TEMPLATE ||
                    transaction.estado === CARRO_TRANS_ESTADO.IMPRESA ||
                    transaction.estado === CARRO_TRANS_ESTADO.ERROR_IMPRESION
                ) {
                    totalExitosa += parseFloat(transaction[propiedad]);
                }
                total += parseFloat(transaction[propiedad]);
            }
        }
        return estado ? totalExitosa : total;
    }

    ngOnDestroy() {
        this.unsubscribe$.next();
        this.unsubscribe$.complete();
    }

    guardarListaCarro(
        listaResultadosTransacciones: ListaCompra[]
    ): Observable<any> {
        return this.libCarroCompraService.guardarListaCarroCompras(
            listaResultadosTransacciones
        );
    }
}
