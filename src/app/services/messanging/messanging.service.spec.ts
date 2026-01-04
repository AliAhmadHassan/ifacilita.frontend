import { TestBed } from '@angular/core/testing';

import { MessangingService } from './messanging.service';

describe('MessangingService', () => {
  let service: MessangingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MessangingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
