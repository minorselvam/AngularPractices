import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignalsRectangle } from './signals-rectangle';

describe('SignalsRectangle', () => {
  let component: SignalsRectangle;
  let fixture: ComponentFixture<SignalsRectangle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalsRectangle]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignalsRectangle);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
