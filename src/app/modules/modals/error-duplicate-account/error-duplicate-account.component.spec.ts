import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErrorDuplicateAccountComponent } from './error-duplicate-account.component';

describe('ErrorDuplicateAccountComponent', () => {
  let component: ErrorDuplicateAccountComponent;
  let fixture: ComponentFixture<ErrorDuplicateAccountComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ErrorDuplicateAccountComponent]
    });
    fixture = TestBed.createComponent(ErrorDuplicateAccountComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
