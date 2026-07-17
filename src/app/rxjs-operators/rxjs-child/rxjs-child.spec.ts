import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RxjsChild } from './rxjs-child';

describe('RxjsChild', () => {
  let component: RxjsChild;
  let fixture: ComponentFixture<RxjsChild>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RxjsChild],
    }).compileComponents();

    fixture = TestBed.createComponent(RxjsChild);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
