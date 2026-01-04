import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RealtorRegisterPageComponent } from './realtor-register-page.component';

describe('RealtorRegisterPageComponent', () => {
  let component: RealtorRegisterPageComponent;
  let fixture: ComponentFixture<RealtorRegisterPageComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RealtorRegisterPageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RealtorRegisterPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
