import { TestBed } from '@angular/core/testing';

import { LiaisonsService } from './liaisons.service';

describe('LiaisonsService', () => {
  let service: LiaisonsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LiaisonsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
