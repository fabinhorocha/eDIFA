import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { InterruptionsDetailsComponent } from './interruptions-details.component';

describe('InterruptionsDetailsComponent', () => {
  let component: InterruptionsDetailsComponent;
  let fixture: ComponentFixture<InterruptionsDetailsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ InterruptionsDetailsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(InterruptionsDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
