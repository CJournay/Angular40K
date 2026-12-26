import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ArmyLists } from './army-lists';

describe('ArmyLists', () => {
  let component: ArmyLists;
  let fixture: ComponentFixture<ArmyLists>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArmyLists],
    }).compileComponents();

    fixture = TestBed.createComponent(ArmyLists);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
