import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Rxjsoperators } from './rxjsoperators';

describe('Rxjsoperators', () => {
  let component: Rxjsoperators;
  let fixture: ComponentFixture<Rxjsoperators>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Rxjsoperators],
    }).compileComponents();

    fixture = TestBed.createComponent(Rxjsoperators);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
