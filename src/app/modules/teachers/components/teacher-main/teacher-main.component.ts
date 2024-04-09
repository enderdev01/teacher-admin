import { SelectionModel } from '@angular/cdk/collections';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { AddNewStudentModalComponent } from 'src/app/modules/modals/add-new-student-modal/add-new-student-modal.component';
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


  constructor(public dialog: MatDialog, private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadTeachers();
  }

  loadTeachers() {
    this.apiService.getTeachers().subscribe({
      next: (teachers) => {
        const mappedTeachers = teachers.map((teacher: any) => ({
          id: teacher.id,
          fullName: `${teacher.name} ${teacher.lastname}`,
          subscriptionName: teacher.subscription_name || 'No especificado', // Valor por defecto si es null
          classCount: teacher.lstclasses,
          studentCount: teacher.lst_students,
          lastConnection: 'No disponible' // Valor por defecto
        }));
        console.log("Respuesta de la API:", mappedTeachers);
        this.dataSource.data = mappedTeachers;
        this.dataSource.sort = this.sort;
        this.dataSource.paginator = this.paginator;
      },
      error: (error) => {
        console.error("Error al cargar los profesores:", error);
      }
    });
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
  openEditStudentModal(teacherData: any) {
    const dialogRef = this.dialog.open(EditTeacherModalComponent, {
      width: '600px',
      data: teacherData, // Aquí pasas los datos al modal, como el estudiante a editar
    });

    dialogRef.afterClosed().subscribe((result: { saved: any }) => {
      console.log('El modal fue cerrado');
      if (result?.saved) {
        console.log('Cambios guardados');
      }
    });
  }
}
