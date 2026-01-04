import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalDocuSignComponent } from './modal-docu-sign.component';

describe('ModalDocuSignComponent', () => {
  let component: ModalDocuSignComponent;
  let fixture: ComponentFixture<ModalDocuSignComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModalDocuSignComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalDocuSignComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
