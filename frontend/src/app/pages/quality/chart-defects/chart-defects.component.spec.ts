import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ChartDefectsComponent } from './chart-defects.component';

describe('ChartDefectsComponent', () => {
  let component: ChartDefectsComponent;
  let fixture: ComponentFixture<ChartDefectsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ChartDefectsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ChartDefectsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
