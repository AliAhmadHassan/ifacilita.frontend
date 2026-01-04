import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalCertidaoEnviadaComponent } from './modal-certidao-enviada.component';

describe('ModalCertidaoEnviadaComponent', () => {
  let component: ModalCertidaoEnviadaComponent;
  let fixture: ComponentFixture<ModalCertidaoEnviadaComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModalCertidaoEnviadaComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalCertidaoEnviadaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
