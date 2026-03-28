import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ChartRendComponent } from './chartRend.component';

describe('ChartRendComponent', () => {
  let component: ChartRendComponent;
  let fixture: ComponentFixture<ChartRendComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ChartRendComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ChartRendComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
