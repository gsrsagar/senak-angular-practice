import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgrxStoreExample } from './ngrx-store-example';

describe('NgrxStoreExample', () => {
  let component: NgrxStoreExample;
  let fixture: ComponentFixture<NgrxStoreExample>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NgrxStoreExample],
    }).compileComponents();

    fixture = TestBed.createComponent(NgrxStoreExample);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
