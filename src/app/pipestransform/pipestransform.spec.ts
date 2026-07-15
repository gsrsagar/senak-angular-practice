import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pipestransform } from './pipestransform';

describe('Pipestransform', () => {
  let component: Pipestransform;
  let fixture: ComponentFixture<Pipestransform>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Pipestransform],
    }).compileComponents();

    fixture = TestBed.createComponent(Pipestransform);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
