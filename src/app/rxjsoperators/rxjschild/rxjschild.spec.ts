import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Rxjschild } from './rxjschild';

describe('Rxjschild', () => {
  let component: Rxjschild;
  let fixture: ComponentFixture<Rxjschild>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Rxjschild],
    }).compileComponents();

    fixture = TestBed.createComponent(Rxjschild);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
