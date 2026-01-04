import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmItbiSpComponent } from './confirm-itbi-sp.component';

describe('ConfirmItbiSpComponent', () => {
  let component: ConfirmItbiSpComponent;
  let fixture: ComponentFixture<ConfirmItbiSpComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConfirmItbiSpComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfirmItbiSpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
