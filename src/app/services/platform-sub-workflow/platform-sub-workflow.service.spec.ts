import { TestBed } from '@angular/core/testing';

import { PlatformSubWorkflowService } from './platform-sub-workflow.service';

describe('PlatformSubWorkflowService', () => {
  let service: PlatformSubWorkflowService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlatformSubWorkflowService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
