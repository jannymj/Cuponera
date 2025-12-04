import { TestBed } from '@angular/core/testing';

import { CuponesService } from './cupones.service';

describe('Cupones', () => {
  let service: CuponesService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CuponesService]
    });
    service = TestBed.inject(CuponesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
