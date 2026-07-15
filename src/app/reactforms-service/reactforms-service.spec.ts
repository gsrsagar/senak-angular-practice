import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReactformsService } from './reactforms-service';

describe('ReactformsService', () => {
  let component: ReactformsService;
  let fixture: ComponentFixture<ReactformsService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReactformsService],
    }).compileComponents();

    fixture = TestBed.createComponent(ReactformsService);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
