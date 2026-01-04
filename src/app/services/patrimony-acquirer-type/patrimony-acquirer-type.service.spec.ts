import { TestBed } from '@angular/core/testing';

import { PatrimonyAcquirerTypeService } from './patrimony-acquirer-type.service';

describe('PatrimonyAcquirerTypeService', () => {
  let service: PatrimonyAcquirerTypeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PatrimonyAcquirerTypeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
