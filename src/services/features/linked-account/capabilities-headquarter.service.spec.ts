import { TestBed } from '@angular/core/testing';

import { CapabilitiesHeadquarterService } from './capabilities-headquarter.service';

describe('CapabilitiesHeadquarterService', () => {
  let service: CapabilitiesHeadquarterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CapabilitiesHeadquarterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
