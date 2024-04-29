import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChangeTeacherPasswordComponent } from './change-teacher-password.component';

describe('ChangeTeacherPasswordComponent', () => {
  let component: ChangeTeacherPasswordComponent;
  let fixture: ComponentFixture<ChangeTeacherPasswordComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ChangeTeacherPasswordComponent]
    });
    fixture = TestBed.createComponent(ChangeTeacherPasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
