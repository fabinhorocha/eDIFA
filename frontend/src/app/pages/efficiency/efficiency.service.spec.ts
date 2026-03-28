/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { EfficiencyService } from './efficiency.service';

describe('Service: Efficiency', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [EfficiencyService]
    });
  });

  it('should ...', inject([EfficiencyService], (service: EfficiencyService) => {
    expect(service).toBeTruthy();
  }));
});
