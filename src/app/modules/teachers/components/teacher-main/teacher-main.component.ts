import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';
import { AddNewStudentModalComponent } from 'src/app/modules/modals/add-new-student-modal/add-new-student-modal.component';
import { CancelSuscriptionComponent } from 'src/app/modules/modals/cancel-suscription copy/cancel-suscription.component';
import { EditStudentModalComponent } from 'src/app/modules/modals/edit-student-modal/edit-student-modal.component';
import { EditTeacherModalComponent } from 'src/app/modules/modals/edit-teacher-modal/edit-teacher-modal.component';
import { ProgressStudentModalComponent } from 'src/app/modules/modals/progress-student-modal/progress-student-modal.component';
import { ApiService } from 'src/app/service/api.service';

@Component({
  selector: 'app-teacher-main',
  templateUrl: './teacher-main.component.html',
  styleUrls: ['./teacher-main.component.scss'],
})
export class TeacherMainComponent implements OnInit {
  displayedColumns: string[] = [
    'checkbox',
    'fullName',
    'subscriptionName',
    'classCount',
    'studentCount',
    'lastConnection', // Asegúrate de que esta columna exista o esté correctamente mapeada
    'actions',
  ];
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  teachers: any;
  color = '#65447C';
  students: any;
  selection = new SelectionModel<any>(true, []);
  dataSource = new MatTableDataSource<any>([]);

  constructor(
    public dialog: MatDialog,
    private router: Router,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    this.loadTeachers();
    this.dataSource.filterPredicate = (data, filter: string) => {
      return data.fullName.toLowerCase().includes(filter);
    };
  }

  loadTeachers() {
    this.apiService.getTeachers().subscribe({
      next: (teachers) => {
        this.dataSource.data = teachers.map((teacher: any) => ({
          id: teacher.id,
          fullName: `${teacher.name} ${teacher.lastname}`,
          subscriptionName: teacher.subscription_name || 'No especificado',
          classCount: teacher.lstclasses,
          studentCount: teacher.lst_students,
          lastConnection: 'No disponible',
        }));
        this.dataSource.sort = this.sort;
      },
      error: (error) => {
        console.error('Error al cargar los profesores:', error);
      },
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

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  navigateToClassDetail(id: string) {
    console.log('Navigating with teacher ID:', id);
    if (id) {
      this.router.navigate([`/main/teachers/classes/${id}`]);
    } else {
      console.error('Teacher ID is undefined');
    }
  }

  openModal() {
    const dialogRef = this.dialog.open(AddNewStudentModalComponent, {
      width: '600px',
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log('The dialog was closed');
      if (result) {
        this.teachers.push(result);
        this.dataSource.data = this.teachers;
      }
    });
  }

  openProgressTeacherModal(teacherData: any) {
    this.dialog.open(ProgressStudentModalComponent, {
      width: '1200px',
      data: teacherData,
    });
  }

  openProgressStudentModal(arg0: any) {
    throw new Error('Method not implemented.');
  }

  hasTeachers(): boolean {
    return this.dataSource.data.length > 0;
  }

  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  masterToggle() {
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

  openEditTeacherModal(teacher: any) {
    const dialogRef = this.dialog.open(EditTeacherModalComponent, {
      width: '600px',
      data: teacher,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result?.saved) {
        console.log('Changes were saved');
        // Actualizar los datos directamente en this.dataSource.data
        const updatedTeachers = this.dataSource.data.map((item: any) => {
          if (item.id === teacher.id) {
            return result.teacherData; // Usar los datos actualizados del profesor
          }
          return item;
        });
        this.dataSource.data = updatedTeachers; // Actualizar los datos en la tabla
      }
    });
  }

  deleteTeacher(teacher: any) {
    console.log('ID seleccionado para eliminar:', teacher.id);
    const confirmDialog = this.dialog.open(CancelSuscriptionComponent, {
      width: '600px',
      data: { teacherId: teacher.id },
    });

    confirmDialog.afterClosed().subscribe((result) => {
      if (result === 'confirmed') {
        this.performDelete(teacher.id);
      }
    });
  }

  performDelete(teacherId: string) {
    this.apiService.deleteAccount({ teacherID: teacherId }).subscribe({
      next: () => {
        console.log('El profesor ha sido eliminado correctamente.');
        this.loadTeachers();
      },
      error: (error) => {
        console.error('Error al eliminar el profesor:', error);
        alert('Error al eliminar el profesor: ' + error.message);
      },
    });
  }
}
