/* eslint-disable @typescript-eslint/no-unused-vars */

import { TestBed, async, inject } from '@angular/core/testing';
import { CarroComprasService } from './carro-compras.service';

describe('Service: CarroCompras', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CarroComprasService]
    });
  });

  it('should ...', inject([CarroComprasService], (service: CarroComprasService) => {
    expect(service).toBeTruthy();
  }));
});
