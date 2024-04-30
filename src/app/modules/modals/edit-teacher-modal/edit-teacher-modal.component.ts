import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ApiService } from 'src/app/service/api.service';

@Component({
  selector: 'app-edit-teacher-modal',
  templateUrl: './edit-teacher-modal.component.html',
  styleUrls: ['./edit-teacher-modal.component.scss'],
})
export class EditTeacherModalComponent implements OnInit {
  teacherData: any;
  originalTeacherData: any;

  constructor(
    private apiService: ApiService,
    public dialogRef: MatDialogRef<EditTeacherModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    console.log('Received data in modal:', data);
    this.teacherData = { ...data };
    this.originalTeacherData = { ...data };
  }

  ngOnInit(): void {
    console.log('Teacher data:', this.teacherData);
  }

  saveChanges() {
    // Separar el nombre completo en nombre y apellido
    const [name, ...lastnameArray] = this.teacherData.fullName.split(' ');
    const lastname = lastnameArray.join(' ');
  
    // Actualizar los datos del profesor
    this.teacherData.name = name;
    this.teacherData.lastname = lastname;
  
    // Llamar a la función para editar al profesor
    this.editTeacher();
  }
  

  editTeacher() {
    const changesMade = this.checkForChanges();

    if (changesMade) {
      const updateData = {
        teacherID: this.teacherData.id,
        teacherName: this.teacherData.name,
        teacherLastName: this.teacherData.lastname,
      };

      this.apiService.editTeachers(updateData).subscribe({
        next: (response) => {
          console.log('Teacher updated:', response);
          this.dialogRef.close({ saved: true, teacherData: this.teacherData });
        },
        error: (error) => {
          console.error('Error updating teacher:', error);
          alert('Error updating teacher: ' + error.message);
        },
      });
    } else {
      this.dialogRef.close();
    }
  }

  private checkForChanges(): boolean {
    return (
      this.teacherData.name !== this.originalTeacherData.name ||
      this.teacherData.lastname !== this.originalTeacherData.lastname
    );
  }

  close() {
    this.dialogRef.close();
  }
}
