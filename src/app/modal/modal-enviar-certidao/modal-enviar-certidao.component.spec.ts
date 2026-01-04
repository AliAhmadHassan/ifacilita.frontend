import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalEnviarCertidaoComponent } from './modal-enviar-certidao.component';

describe('ModalEnviarCertidaoComponent', () => {
  let component: ModalEnviarCertidaoComponent;
  let fixture: ComponentFixture<ModalEnviarCertidaoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModalEnviarCertidaoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalEnviarCertidaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
