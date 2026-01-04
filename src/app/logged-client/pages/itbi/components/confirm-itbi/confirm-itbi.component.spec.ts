import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmItbiComponent } from './confirm-itbi.component';

describe('ConfirmItbiComponent', () => {
  let component: ConfirmItbiComponent;
  let fixture: ComponentFixture<ConfirmItbiComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConfirmItbiComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfirmItbiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
