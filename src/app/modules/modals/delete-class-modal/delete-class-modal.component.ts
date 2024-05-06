import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ApiService } from 'src/app/service/api.service';

@Component({
  selector: 'app-delete-class-modal',
  templateUrl: './delete-class-modal.component.html',
  styleUrls: ['./delete-class-modal.component.scss']
})
export class DeleteClassModalComponent {
  constructor(
    public dialogRef: MatDialogRef<DeleteClassModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { classId: string },
    private apiService: ApiService
  ) {}

  confirmDelete(): void {
    const payload = {
      id_class: this.data.classId
    };
    this.apiService.deleteClasses(payload).subscribe({
      next: (response) => {
        console.log('Class deleted successfully', response.message);
        this.dialogRef.close(true);
      },
      error: (err) => {
        console.error('There was an error deleting the class', err);
        this.dialogRef.close(false);
      },
    });
  }

  closeDialog(): void {
    this.dialogRef.close(false);
  }
}
