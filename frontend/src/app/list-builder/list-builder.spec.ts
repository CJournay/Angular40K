import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListBuilder } from './list-builder';

describe('ListBuilder', () => {
  let component: ListBuilder;
  let fixture: ComponentFixture<ListBuilder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListBuilder],
    }).compileComponents();

    fixture = TestBed.createComponent(ListBuilder);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
