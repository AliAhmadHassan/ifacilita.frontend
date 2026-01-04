import { TestBed } from '@angular/core/testing';

import { TransactionPaymentFormService } from './transaction-payment-form.service';

describe('TransactionPaymentFormService', () => {
  let service: TransactionPaymentFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TransactionPaymentFormService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
