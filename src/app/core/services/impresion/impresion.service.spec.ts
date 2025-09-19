/* eslint-disable @typescript-eslint/no-unused-vars */

import { TestBed, async, inject } from '@angular/core/testing';
import { ImpresionWebSocketService } from './impresion.service';

describe('Service: RecpaqImpresion', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ImpresionWebSocketService]
    });
  });

  it('should ...', inject([ImpresionWebSocketService], (service: ImpresionWebSocketService) => {
    expect(service).toBeTruthy();
  }));
});
