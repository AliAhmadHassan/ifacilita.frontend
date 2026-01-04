import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentVoucherItbiSpComponent } from './payment-voucher-itbi-sp.component';

describe('PaymentVoucherItbiSpComponent', () => {
  let component: PaymentVoucherItbiSpComponent;
  let fixture: ComponentFixture<PaymentVoucherItbiSpComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaymentVoucherItbiSpComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentVoucherItbiSpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
