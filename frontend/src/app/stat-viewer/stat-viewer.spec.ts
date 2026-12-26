import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StatViewer } from './stat-viewer';

describe('StatViewer', () => {
  let component: StatViewer;
  let fixture: ComponentFixture<StatViewer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatViewer],
    }).compileComponents();

    fixture = TestBed.createComponent(StatViewer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
