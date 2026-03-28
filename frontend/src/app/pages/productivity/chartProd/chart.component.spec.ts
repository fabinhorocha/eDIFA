import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ChartComponentPrd } from './chart.component';

describe('ChartComponentPrd', () => {
  let component: ChartComponentPrd;
  let fixture: ComponentFixture<ChartComponentPrd>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ChartComponentPrd ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ChartComponentPrd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
