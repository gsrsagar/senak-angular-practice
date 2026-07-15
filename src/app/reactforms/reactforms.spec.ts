import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Reactforms } from './reactforms';

describe('Reactforms', () => {
  let component: Reactforms;
  let fixture: ComponentFixture<Reactforms>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Reactforms],
    }).compileComponents();

    fixture = TestBed.createComponent(Reactforms);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
