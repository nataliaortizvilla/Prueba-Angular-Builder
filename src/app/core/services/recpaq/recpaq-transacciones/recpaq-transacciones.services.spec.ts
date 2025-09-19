/* eslint-disable @typescript-eslint/no-unused-vars */

import { TestBed, async, inject } from '@angular/core/testing';
import { RecpaqTransaccionesService } from './recpaq-transacciones.service';

describe('Service: RecpaqTransacciones.services', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [RecpaqTransaccionesService]
    });
  });

  it('should ...', inject([RecpaqTransaccionesService], (service: RecpaqTransaccionesService) => {
    expect(service).toBeTruthy();
  }));
});
