import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ApiService } from 'src/app/service/api.service';

@Component({
  selector: 'app-add-new-student-classes',
  templateUrl: './add-new-student-classes.component.html',
  styleUrls: ['./add-new-student-classes.component.scss']
})
export class AddNewStudentClassesComponent implements OnInit{
  [x: string]: any;
  studentList: string[] = [];
  constructor(public dialog: MatDialog,
    public dialogRef: MatDialogRef<AddNewStudentClassesComponent>,
    private apiService: ApiService) {}

  ngOnInit(){
  
  }

  handleInput(event: any): void{
    const inputValue = event.target.value;
    this.studentList = inputValue.split('\n').map((names: any) => names.trim());
  }

  addStudent(data: any): void {
    this.apiService.addClassStudents(data).subscribe((data) => {
      console.log('CLASES', data.message);
      this.dialogRef.close({ saved: true });
    });
  }
  

  openAddedStudentModal() {
    const dialogRef = this.dialog.open(AddNewStudentClassesComponent, {
      width: '400px',
    });
  }

  saveStudents(){
    const data = {
      names: this.studentList,
      teacherId: sessionStorage.getItem("idTeacher"),
      classId: sessionStorage.getItem("classId")
    }
    this.addStudent(data);
  }

  onCloseClick(): void {
    this['dialogRef'].close();
  }
}
