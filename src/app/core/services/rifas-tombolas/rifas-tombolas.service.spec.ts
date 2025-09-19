import { TestBed } from '@angular/core/testing';

import { RifasTombolasService } from './rifas-tombolas.service';

describe('RifasTombolasService', () => {
  let service: RifasTombolasService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RifasTombolasService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
