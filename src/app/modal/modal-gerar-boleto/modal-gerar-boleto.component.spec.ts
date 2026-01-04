import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalGerarBoletoComponent } from './modal-gerar-boleto.component';

describe('ModalGerarBoletoComponent', () => {
  let component: ModalGerarBoletoComponent;
  let fixture: ComponentFixture<ModalGerarBoletoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModalGerarBoletoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalGerarBoletoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
