import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ApiService } from 'src/app/service/api.service';
import { ClassDataService } from '../../teachers/components/teacher-students/class-data.service';

@Component({
  selector: 'app-add-new-student-classes',
  templateUrl: './add-new-student-classes.component.html',
  styleUrls: ['./add-new-student-classes.component.scss'],
})
export class AddNewStudentClassesComponent implements OnInit {
  classId: string | null = null;
  teacherId: string | null = null;
  [x: string]: any;
  studentList: string[] = [];
  constructor(
    public dialog: MatDialog,
    public dialogRef: MatDialogRef<AddNewStudentClassesComponent>,
    private classDataService: ClassDataService,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    this.classDataService.currentClassId.subscribe((classId) => {
      this.classId = classId;
    });
    this.classDataService.currentTeacherId.subscribe((teacherId) => {
      this.teacherId = teacherId;
    });
  }

  handleInput(event: any): void {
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

  saveStudents(): void {
    if (this.classId && this.teacherId) {
      const data = {
        names: this.studentList,
        teacherId: this.teacherId,
        classId: this.classId,
      };
      this.addStudent(data);
    } else {
      console.error('Missing class ID or teacher ID');
    }
  }

  onCloseClick(): void {
    this['dialogRef'].close();
  }
}
