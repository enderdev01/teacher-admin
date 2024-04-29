import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ApiService } from 'src/app/service/api.service';

interface StudentData {
  currentCoins: number;
  className: string;
  totalCoinsWin: number;
  id: string;
  dateAdded: string;
  avatarCode: number;
  lastConnection: string;
  lstProgress: any[]; // O define una interfaz más específica si es posible
  name: string;
}

interface StudentResponse {
  data: StudentData;
}
@Component({
  selector: 'app-edit-student-modal',
  templateUrl: './edit-student-modal.component.html',
  styleUrls: ['./edit-student-modal.component.scss'],
})
export class EditStudentModalComponent implements OnInit {
  studentData: StudentData = {
    currentCoins: 0,
    className: '',
    totalCoinsWin: 0,
    id: '',
    dateAdded: '',
    avatarCode: 1,
    lastConnection: '',
    lstProgress: [],
    name: '',
  };

  constructor(
    private apiService: ApiService,
    public dialogRef: MatDialogRef<EditStudentModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    console.log('Received data in modal:', data); // Imprime los datos recibidos
  }

  ngOnInit() {
    console.log('Received student ID from modal data:', this.data.id); // Esto debería imprimir el ID del estudiante
    this.loadStudentData();
  }

  loadStudentData() {
    const requestData = {
      student_id: this.data.id,
    };
      console.log('Requesting student data', requestData);
      this.apiService.getStudentData(requestData).subscribe({
        next: (response) => {
          this.studentData = response.data;
          console.log('Student data', this.studentData);
        },
        error: (error) => console.error('Error fetching student data:', error),
      });
  }

  editStudent() {
    const updateData = {
      id: this.studentData.id,
      name: this.studentData.name,
      // Agrega aquí otros campos que desees actualizar
    };
    console.log("up",updateData)

    this.apiService.editStudents(updateData).subscribe({
      next: (response) => {
        console.log('Student updated:', response);
        this.dialogRef.close({ saved: true });
      },
      error: (error) => {
        console.error('Error updating student:', error);
      },
    });
  }

  close() {
    this.dialogRef.close();
  }

  saveChanges() {
    this.editStudent();
  }
}
