import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalServiceLegalComponent } from './modal-service-legal.component';

describe('ModalServiceLegalComponent', () => {
  let component: ModalServiceLegalComponent;
  let fixture: ComponentFixture<ModalServiceLegalComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModalServiceLegalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalServiceLegalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
