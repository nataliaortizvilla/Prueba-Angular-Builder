/* eslint-disable @typescript-eslint/no-unused-vars */

import { TestBed, async, inject } from '@angular/core/testing';
import { ListaMenuServiciosService } from './listaServicios.service';

describe('Service: ListaServicios', () => {
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [ListaMenuServiciosService]
        });
    });

    it('should ...', inject([ListaMenuServiciosService], (service: ListaMenuServiciosService) => {
        expect(service).toBeTruthy();
    }));
});
