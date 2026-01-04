import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RgiRegisterComponent } from './rgi-register.component';

describe('RgiRegisterComponent', () => {
  let component: RgiRegisterComponent;
  let fixture: ComponentFixture<RgiRegisterComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RgiRegisterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RgiRegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
