import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentVoucherPageComponent } from './payment-voucher-page.component';

describe('PaymentVoucherPageComponent', () => {
  let component: PaymentVoucherPageComponent;
  let fixture: ComponentFixture<PaymentVoucherPageComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaymentVoucherPageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentVoucherPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
