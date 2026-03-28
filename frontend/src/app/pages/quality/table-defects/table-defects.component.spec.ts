import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TableReworkComponent } from './table-rework.component';

describe('TableDefectsComponent', () => {
  let component: TableReworkComponent;
  let fixture: ComponentFixture<TableReworkComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TableReworkComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TableReworkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
