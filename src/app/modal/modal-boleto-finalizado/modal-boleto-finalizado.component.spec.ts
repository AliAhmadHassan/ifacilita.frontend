import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalBoletoFinalizadoComponent } from './modal-boleto-finalizado.component';

describe('ModalBoletoFinalizadoComponent', () => {
  let component: ModalBoletoFinalizadoComponent;
  let fixture: ComponentFixture<ModalBoletoFinalizadoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModalBoletoFinalizadoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalBoletoFinalizadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
