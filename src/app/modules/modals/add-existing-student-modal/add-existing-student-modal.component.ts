import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { ApiService } from 'src/app/service/api.service';
import { combineLatest } from 'rxjs';
import { SelectionModel } from '@angular/cdk/collections';
import { ClassDataService } from '../../teachers/components/teacher-students/class-data.service';

interface Student {
  id: string;
  name: string;
  lastname: string;
  selected: boolean;
}

@Component({
  selector: 'app-add-existing-student-modal',
  templateUrl: './add-existing-student-modal.component.html',
  styleUrls: ['./add-existing-student-modal.component.scss'],
})
export class AddExistingStudentModalComponent implements OnInit {
  displayedColumns: string[] = ['select', 'name', 'lastname'];
  dataSource = new MatTableDataSource<Student>([]);
  selection = new SelectionModel<Student>(true, []);
  classId: string | null = null;
  teacherId: string | null = null;

  constructor(
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog,
    private apiService: ApiService,
    private classDataService: ClassDataService
  ) {}

  ngOnInit(): void {
    combineLatest([
      this.classDataService.currentClassId,
      this.classDataService.currentTeacherId,
    ]).subscribe(([classId, teacherId]) => {
      if (classId && teacherId) {
        this.classId = classId;
        this.teacherId = teacherId;
        this.getStudents();
      } else {
        console.error(
          'Class ID or Teacher ID is missing. Cannot fetch students.'
        );
      }
    });
  }

  getStudents(): void {
    if (this.classId && this.teacherId) {
      console.log(
        `Fetching students with Class ID: ${this.classId}, Teacher ID: ${this.teacherId}`
      );
      this.apiService.getStudents(this.classId, this.teacherId).subscribe({
        next: (response) => {
          this.dataSource.data = response.data;
          console.log('Students data received:', this.dataSource.data);
        },
        error: (error) => {
          console.error('Failed to fetch students:', error);
        },
      });
    } else {
      console.error('Missing Class ID or Teacher ID.');
    }
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  toggleAllSelection() {
    if (this.isAllSelected()) {
      this.selection.clear();
    } else {
      this.dataSource.data.forEach((row) => this.selection.select(row));
    }
  }

  openAddedStudentModal(): void {
    if (this.classId && this.selection.selected.length > 0) {
      const selectedStudentIds = this.selection.selected.map(
        (student) => student.id
      );
      const payload = {
        class_id: this.classId,
        student_ids: selectedStudentIds,
      };
      this.apiService.addStudentsClass(payload).subscribe({
        next: (response) => {
          console.log('Students successfully added to class:', response);
          this.closeModal();
        },
        error: (error) => {
          console.error('Error adding students to class:', error);
        },
      });
    } else {
      console.error('No classId or no students selected');
    }
  }

  closeModal(): void {
    this.dialog.closeAll();
  }
}
