import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentItbiVoucherComponent } from './payment-itbi-voucher.component';

describe('PaymentVoucherComponent', () => {
  let component: PaymentItbiVoucherComponent;
  let fixture: ComponentFixture<PaymentItbiVoucherComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaymentItbiVoucherComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentItbiVoucherComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
