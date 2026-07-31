import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateConvention } from './create-convention';

describe('CreateConvention', () => {
  let component: CreateConvention;
  let fixture: ComponentFixture<CreateConvention>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreateConvention]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateConvention);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
