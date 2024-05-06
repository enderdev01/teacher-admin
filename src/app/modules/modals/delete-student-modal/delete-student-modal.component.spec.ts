import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteStudentModalComponent } from './delete-student-modal.component';

describe('DeleteStudentModalComponent', () => {
  let component: DeleteStudentModalComponent;
  let fixture: ComponentFixture<DeleteStudentModalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DeleteStudentModalComponent]
    });
    fixture = TestBed.createComponent(DeleteStudentModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
