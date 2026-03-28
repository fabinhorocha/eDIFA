import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogQualityComponent } from './dialog-quality.component';

describe('DialogComponent', () => {
  let component: DialogQualityComponent;
  let fixture: ComponentFixture<DialogQualityComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DialogQualityComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DialogQualityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
