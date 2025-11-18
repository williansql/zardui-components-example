import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormSheetDemo } from './form-sheet-demo';

describe('FormSheetDemo', () => {
  let component: FormSheetDemo;
  let fixture: ComponentFixture<FormSheetDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormSheetDemo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormSheetDemo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
