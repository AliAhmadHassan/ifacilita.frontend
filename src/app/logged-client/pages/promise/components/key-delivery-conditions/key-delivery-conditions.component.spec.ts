import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { KeyDeliveryConditionsComponent } from './key-delivery-conditions.component';

describe('KeyDeliveryConditionsComponent', () => {
  let component: KeyDeliveryConditionsComponent;
  let fixture: ComponentFixture<KeyDeliveryConditionsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ KeyDeliveryConditionsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(KeyDeliveryConditionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
