import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UnitLists } from './unit-lists';

describe('UnitLists', () => {
  let component: UnitLists;
  let fixture: ComponentFixture<UnitLists>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnitLists],
    }).compileComponents();

    fixture = TestBed.createComponent(UnitLists);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
