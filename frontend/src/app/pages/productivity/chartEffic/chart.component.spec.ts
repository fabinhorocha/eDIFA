import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ChartComponentEff } from './chart.component';

describe('ChartComponentEff', () => {
  let component: ChartComponentEff;
  let fixture: ComponentFixture<ChartComponentEff>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ChartComponentEff ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ChartComponentEff);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
