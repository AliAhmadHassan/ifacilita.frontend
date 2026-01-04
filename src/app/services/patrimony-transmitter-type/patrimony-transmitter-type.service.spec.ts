import { TestBed } from '@angular/core/testing';

import { PatrimonyTransmitterTypeService } from './patrimony-transmitter-type.service';

describe('PatrimonyTransmitterTypeService', () => {
  let service: PatrimonyTransmitterTypeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PatrimonyTransmitterTypeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
