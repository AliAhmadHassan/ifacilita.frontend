import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentItbiVoucherPageComponent } from './payment-itbi-voucher-page.component';

describe('PaymentVoucherPageComponent', () => {
  let component: PaymentItbiVoucherPageComponent;
  let fixture: ComponentFixture<PaymentItbiVoucherPageComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PaymentItbiVoucherPageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentItbiVoucherPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
