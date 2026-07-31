import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StepRemettant } from './step-remettant';

describe('StepRemettant', () => {
  let component: StepRemettant;
  let fixture: ComponentFixture<StepRemettant>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StepRemettant]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StepRemettant);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
