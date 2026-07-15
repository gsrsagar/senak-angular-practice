import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Tempforms } from './tempforms';

describe('Tempforms', () => {
  let component: Tempforms;
  let fixture: ComponentFixture<Tempforms>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Tempforms],
    }).compileComponents();

    fixture = TestBed.createComponent(Tempforms);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
