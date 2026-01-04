import { TestBed } from '@angular/core/testing';

import { SendInviteTextTypeService } from './send-invite-text-type.service';

describe('SendInviteTextTypeService', () => {
  let service: SendInviteTextTypeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SendInviteTextTypeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
