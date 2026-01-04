import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalServiceLegalContactComponent } from './modal-service-legal-contact.component';

describe('ModalServiceLegalContactComponent', () => {
  let component: ModalServiceLegalContactComponent;
  let fixture: ComponentFixture<ModalServiceLegalContactComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModalServiceLegalContactComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalServiceLegalContactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
