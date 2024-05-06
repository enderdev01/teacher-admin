import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { AddExistingStudentModalComponent } from 'src/app/modules/modals/add-existing-student-modal/add-existing-student-modal.component';
import { AddNewStudentClassesComponent } from 'src/app/modules/modals/add-new-student-classes/add-new-student-classes.component';
import { EditClassModalComponent } from 'src/app/modules/modals/edit-class-modal/edit-class-modal.component';
import { EditStudentModalComponent } from 'src/app/modules/modals/edit-student-modal/edit-student-modal.component';
import { ProgressStudentModalComponent } from 'src/app/modules/modals/progress-student-modal/progress-student-modal.component';
import { ApiService } from 'src/app/service/api.service';
import { ClassDataService } from './class-data.service';

@Component({
  selector: 'app-teacher-students',
  templateUrl: './teacher-students.component.html',
  styleUrls: ['./teacher-students.component.scss'],
})
export class TeacherStudentsComponent implements OnInit {
  loaded: boolean = false;
  color = '#65447C';
  students: any[] = [];
  dataSource = new MatTableDataSource<any>();
  displayedColumns: string[] = [
    'checkbox',
    'name',
    'class',
    'dateAdded',
    'lastConnection',
    'actions',
  ];
  selection = new SelectionModel<any>(true, []);
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort = new MatSort();
  private subscription: Subscription = new Subscription();
  classId: string | null = null;
  teacherId: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private apiService: ApiService,
    public dialog: MatDialog,
    private classDataService: ClassDataService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.loaded = false;
      this.classId = params['classId'];
      this.route.queryParams.subscribe((queryParams) => {
        this.teacherId = queryParams['teacherId'];
        if (this.classId && this.teacherId) {
          console.log('Class ID:', this.classId, 'Teacher ID:', this.teacherId);
          this.classDataService.updateClassId(this.classId);
          this.classDataService.updateTeacherId(this.teacherId);
          this.loadStudents(); // Carga inicial de estudiantes
          this.dataSource.sort = this.sort;
        } else {
          console.error('Class ID or Teacher ID is missing from the URL');
        }
      });
    });
  }

  @ViewChild(MatSort) set matSort(ms: MatSort) {
    this.sort = ms;
    this.setDataSourceAttributes();
  }

  @ViewChild(MatPaginator) set matPaginator(mp: MatPaginator) {
    this.paginator = mp;
    this.setDataSourceAttributes();
  }

  setDataSourceAttributes() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadStudents(): void {
    if (!this.classId) return;
    this.apiService.getListStudents({ idClass: this.classId }).subscribe({
      next: (response) => {
        this.dataSource.data = response.students;
        this.loaded = true;
        console.log('Students loaded', this.dataSource.data);
      },
      error: (error) => console.error('Error fetching students:', error),
    });
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  applyClassFilter(event: any): void {
    const hasClass = event.value;
    this.getStudents(hasClass);
  }

  getStudents(hasClass: string): void {
    this.dataSource.filterPredicate = (data: any, filter: string) => {
      return filter === 'true'
        ? data.className !== null && data.className !== ''
        : data.className === null || data.className === '';
    };
    this.dataSource.filter = hasClass;
  }

  openProgressStudentModal(student: any): void {
    console.log('Opening modal for student:', student); // Esto te mostrará qué datos se están pasando al modal
    if (!student || !student.id) {
      console.error('No student data or student ID is missing');
      return;
    }
    this.dialog.open(ProgressStudentModalComponent, {
      width: '1500px',
      data: { studentId: student.id, classId: this.classId },
    });
  }

  deleteStudent(studentId: string): void {
    if (!studentId || !this.classId) {
      console.error('Student ID or class ID missing');
      return;
    }

    if (confirm('Are you sure you want to delete this student?')) {
      const payload = {
        class_id: this.classId,
        student_id: [studentId], // Asegúrate de que el backend espera un arreglo aquí
      };
      this.apiService.deleteStudentsClass(payload).subscribe({
        next: () => {
          console.log('Deleted student successfully');
          this.loadStudents(); // Recargar la lista de estudiantes después de la eliminación
        },
        error: (err) =>
          console.error('There was an error deleting the student', err),
      });
    }
  }

  openAddExistingStudentModal(): void {
    console.log(
      'Opening Add Existing Student Modal with classId:',
      this.classId
    );
    if (this.classId !== null) {
      this.classDataService.updateClassId(this.classId); // Usa el método correcto
      this.dialog
        .open(AddExistingStudentModalComponent, {
          width: '40vw',
          height: 'auto',
        })
        .afterClosed()
        .subscribe(() => {
          this.loadStudents();
        });
    } else {
      console.error(
        'Class ID is missing when trying to open Add Existing Student Modal'
      );
    }
  }

  openAddNewStudentModal(): void {
    if (this.classId !== null) {
      sessionStorage.setItem('classId', this.classId);
    }
    this.dialog
      .open(AddNewStudentClassesComponent, { width: '40vw', height: 'auto' })
      .afterClosed()
      .subscribe(() => {
        this.loadStudents();
      });
  }

  openEditStudentModal(student: any): void {
    this.dialog
      .open(EditStudentModalComponent, { data: student, width: '600px' })
      .afterClosed()
      .subscribe(() => {
        this.loadStudents();
      });
  }

  hasStudents(): boolean {
    return this.dataSource.data.length > 0;
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  masterToggle(): void {
    this.isAllSelected()
      ? this.selection.clear()
      : this.dataSource.data.forEach((row) => this.selection.select(row));
  }
  checkboxLabel(row?: any): string {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${
      row.position + 1
    }`;
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
