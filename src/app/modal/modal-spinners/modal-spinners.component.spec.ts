import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalSpinnersComponent } from './modal-spinners.component';

describe('ModalSpinnersComponent', () => {
  let component: ModalSpinnersComponent;
  let fixture: ComponentFixture<ModalSpinnersComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ModalSpinnersComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalSpinnersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
