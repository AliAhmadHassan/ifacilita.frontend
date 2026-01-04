import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalOficioComponent } from './modal-oficio.component';

describe('ModalOficioComponent', () => {
  let component: ModalOficioComponent;
  let fixture: ComponentFixture<ModalOficioComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModalOficioComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalOficioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
