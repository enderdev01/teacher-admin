import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ApiService } from 'src/app/service/api.service';

@Component({
  selector: 'app-delete-student-modal',
  templateUrl: './delete-student-modal.component.html',
  styleUrls: ['./delete-student-modal.component.scss']
})
export class DeleteStudentModalComponent {
  constructor(
    public dialogRef: MatDialogRef<DeleteStudentModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { studentId: string, classId: string },
    private apiService: ApiService
  ) {}

  confirmDelete(): void {
    const payload = {
      class_id: this.data.classId,
      student_id: [this.data.studentId] // Assure that backend expects an array here
    };
    this.apiService.deleteStudentsClass(payload).subscribe({
      next: () => {
        console.log('Deleted student successfully');
        this.dialogRef.close(true);
      },
      error: (err) => {
        console.error('There was an error deleting the student', err);
        this.dialogRef.close(false);
      },
    });
  }

  closeDialog(): void {
    this.dialogRef.close(false);
  }
}