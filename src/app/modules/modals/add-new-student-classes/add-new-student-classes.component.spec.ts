import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddNewStudentClassesComponent } from './add-new-student-classes.component';

describe('AddNewStudentClassesComponent', () => {
  let component: AddNewStudentClassesComponent;
  let fixture: ComponentFixture<AddNewStudentClassesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddNewStudentClassesComponent]
    });
    fixture = TestBed.createComponent(AddNewStudentClassesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
