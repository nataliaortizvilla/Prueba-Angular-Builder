
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, of } from "rxjs";
import { map } from "rxjs/operators";

import { UtilsService } from "../util/utils.service";
import { TranslateService } from '@ngx-translate/core';
import { PermisosSeleccion } from "@core/interfaces/papeleria/permisos-seleccion.interface";
import { CabeceraDetalle } from '@core/interfaces/tablas/cabeceraDetalle.interface';
import { RespuestaSelPapeleria } from '@core/interfaces/papeleria/respuesta-sel-papeleria.interface';
import { ListaPapeleria } from '@core/interfaces/papeleria/lista-papeleria.interface';
import { environment } from "src/environments/environment";

@Injectable({
	providedIn: "root",
})
export class PapeleriaService {
	enSeleccionPapeleria = new BehaviorSubject<boolean>(false);

	constructor(private http: HttpClient,
		private utilsService: UtilsService,
        private translate: TranslateService
        ) {}

	obtenerPermisosSeleccion(): any {
		let jwt = this.utilsService.obtenerJwt();

		return this.http
			.get<PermisosSeleccion>(`${environment.apiPapeleria}papeleria/seleccion/parametro`, {
				headers: {
					Authorization: `Bearer ${jwt}`,
				},
			})
			.pipe(
				map(
					(response) => response,
					(error) => error
				)
			);
	}

	obtenerCabecerasDetalle(): Observable<CabeceraDetalle[]> {
        const tipoPapeleriaNombre = this.translate.instant('PAPELERIA.tipoPapeleriaNombre');
        const serieAlfanumerica = this.translate.instant('PAPELERIA.serieAlfanumerica');
        const serieNumericaInicial = this.translate.instant('PAPELERIA.serieNumericaInicial');
        const serieNumericaFinal = this.translate.instant('PAPELERIA.serieNumericaFinal');
        const serieNumericaActual = this.translate.instant('PAPELERIA.serieNumericaActual');
        const estado = this.translate.instant('PAPELERIA.estado');
        const seleccionar = this.translate.instant('PAPELERIA.seleccionar');

		const CABECERADETALLE = [
			{ field: "tipoPapeleriaNombre", header: tipoPapeleriaNombre, width: "4%" },
			{ field: "serieAlfanumerica", header: serieAlfanumerica, width: "4%" },
			{ field: "serieNumericaInicial", header: serieNumericaInicial, width: "4%" },
			{ field: "serieNumericaFinal", header: serieNumericaFinal, width: "4%" },
			{ field: "serieNumericaActual", header: serieNumericaActual, width: "4%" },
			{ field: "estado", header: estado, width: "4%" },
			{ field: "seleccionar", header: seleccionar, width: "4%" },
		];
		return of(CABECERADETALLE);
	}

	listarPapeleria(numeroPagina: number, registroPorPagina: number, tipoConsulta: string): any {
    let jwt = this.utilsService.obtenerJwt();

		return this.http
			.get<ListaPapeleria[]>(`${environment.apiPapeleria}papeleria/${tipoConsulta}/lista`, {
				headers: {
					Authorization: `Bearer ${jwt}`,
				},
				params: {
					numeroPagina: numeroPagina.toString(),
					registroPorPagina: registroPorPagina.toString(),
				},
			})
			.pipe(
				map(
					(response) => response,
					(error) => error
				)
			);
	}

	seleccionarPapeleria(idPapeleria: any): any {

		let jwt = this.utilsService.obtenerJwt();

		return this.http
			.post<RespuestaSelPapeleria>(`${environment.apiPapeleria}papeleria/seleccion`, idPapeleria, {
				headers: {
					Authorization: `Bearer ${jwt}`,
				},
			})
			.pipe(
				map(
					(response) => response,
					(error) => error
				)
			);
	}

	validarSeleccionPapeleria() {
		return this.enSeleccionPapeleria;
	}
}
