import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UnitStatViewer } from './unit-stat-viewer';

describe('UnitStatViewer', () => {
  let component: UnitStatViewer;
  let fixture: ComponentFixture<UnitStatViewer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnitStatViewer],
    }).compileComponents();

    fixture = TestBed.createComponent(UnitStatViewer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
