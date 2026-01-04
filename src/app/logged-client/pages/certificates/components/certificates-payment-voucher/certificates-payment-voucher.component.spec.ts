import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CertificatesPaymentVoucherComponent } from './certificates-payment-voucher.component';

describe('CertificatesPaymentVoucherComponent', () => {
  let component: CertificatesPaymentVoucherComponent;
  let fixture: ComponentFixture<CertificatesPaymentVoucherComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CertificatesPaymentVoucherComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CertificatesPaymentVoucherComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
