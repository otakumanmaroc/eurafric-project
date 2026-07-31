import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StepProduit } from './step-produit';

describe('StepProduit', () => {
  let component: StepProduit;
  let fixture: ComponentFixture<StepProduit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StepProduit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StepProduit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
