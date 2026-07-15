import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CultureDetails } from './culture-details';

describe('CultureDetails', () => {
  let component: CultureDetails;
  let fixture: ComponentFixture<CultureDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CultureDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(CultureDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
