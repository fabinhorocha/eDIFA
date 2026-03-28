import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ChartUDComponent } from './chartUD.component';

describe('ChartUDComponent', () => {
  let component: ChartUDComponent;
  let fixture: ComponentFixture<ChartUDComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ChartUDComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ChartUDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
