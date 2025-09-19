import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecargaPrepagoPageComponent } from './recarga-prepago-page.component';

describe('RecargaPrepagoPageComponent', () => {
  let component: RecargaPrepagoPageComponent;
  let fixture: ComponentFixture<RecargaPrepagoPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RecargaPrepagoPageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RecargaPrepagoPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
