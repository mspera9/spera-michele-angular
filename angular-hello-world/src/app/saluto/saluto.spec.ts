import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Saluto } from './saluto';

describe('Saluto', () => {
  let component: Saluto;
  let fixture: ComponentFixture<Saluto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Saluto],
    }).compileComponents();

    fixture = TestBed.createComponent(Saluto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
