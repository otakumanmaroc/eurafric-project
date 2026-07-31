import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StepCompte } from './step-compte';

describe('StepCompte', () => {
  let component: StepCompte;
  let fixture: ComponentFixture<StepCompte>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StepCompte]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StepCompte);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
