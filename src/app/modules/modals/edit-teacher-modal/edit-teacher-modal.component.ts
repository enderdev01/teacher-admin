import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ApiService } from 'src/app/service/api.service';

@Component({
  selector: 'app-edit-teacher-modal',
  templateUrl: './edit-teacher-modal.component.html',
  styleUrls: ['./edit-teacher-modal.component.scss'],
})
export class EditTeacherModalComponent implements OnInit {
  teacherData: any; // Asegúrate de definir el tipo adecuado si es necesario

  constructor(
    private apiService: ApiService,
    public dialogRef: MatDialogRef<EditTeacherModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    console.log('Received data in modal:', data);
    this.teacherData = { ...data };
  }

  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

  saveChanges() {
    this.editTeacher();
  }

  editTeacher() {
    const updateData = {
      teacherID: this.teacherData.id,
      teacherName: this.teacherData.name, // Asegúrate de que 'teacherName' es el campo correcto
      teacherLastName: this.teacherData.lastname, // Asegúrate de que 'teacherLastName' es el campo correcto
    };

    this.apiService.editTeachers(updateData).subscribe({
      next: (response) => {
        console.log('Teacher updated:', response);
        this.dialogRef.close({ saved: true });
      },
      error: (error) => {
        console.error('Error updating teacher:', error);
        alert('Error updating teacher: ' + error.message); // Mostrar error en interfaz para debugging
      },
    });
  }

  close() {
    this.dialogRef.close();
  }
}
