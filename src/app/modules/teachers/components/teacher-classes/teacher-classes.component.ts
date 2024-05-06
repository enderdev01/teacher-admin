import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { EditClassModalComponent } from 'src/app/modules/modals/edit-class-modal/edit-class-modal.component';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from 'src/app/service/api.service';
import { HttpParams } from '@angular/common/http';
import { DeleteClassModalComponent } from 'src/app/modules/modals/delete-class-modal/delete-class-modal.component';

@Component({
  selector: 'app-teacher-classes',
  templateUrl: './teacher-classes.component.html',
  styleUrls: ['./teacher-classes.component.scss'],
})
export class TeacherClassesComponent implements OnInit {
  [x: string]: any;
  public allClasses: any[] = [];
  public filteredClasses: any[] = [];
  public searchQuery: string = '';
  public selectedFilter: string = '';
  private teacherId!: string; // Variable para almacenar el teacherId

  constructor(
    private router: Router,
    public dialog: MatDialog,
    private apiService: ApiService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.teacherId = params['id'];  // Asumiendo que 'id' es el parámetro para teacherId
      if (this.teacherId) {
        this.getClasses(this.teacherId);
      } else {
        console.error('Teacher ID is missing');
      }
    });
  }
  

  getClasses(teacherId: string) {
    // Asumiendo que 'getClasses' espera 'teacherId' como parámetro
    this.apiService.getClasses(teacherId).subscribe({
      next: (data) => {
        this.allClasses = data.data;
        this.filteredClasses = data.data;
      },
      error: (error) => {
        console.error('Error fetching classes:', error);
      },
    });
  }

  navigateToStudents(classId: string) {
    // Capturamos el teacherId del parámetro 'id' de la ruta actual.
    const teacherId = this.route.snapshot.paramMap.get('id');
    console.log(
      'Navigating to students page with classId:',
      classId,
      'and teacherId:',
      teacherId
    );
    this.router.navigate(['/main/teachers/students', classId], {
      queryParams: { teacherId: teacherId },
    });
  }

  filterClasses(query: string): void {
    this.searchQuery = query;
    let tempFiltered = this.allClasses.filter((clase) =>
      clase.className.toLowerCase().includes(query.toLowerCase())
    );
    if (this.selectedFilter) {
      tempFiltered = tempFiltered.filter((clase) => {
        return this.selectedFilter === 'UP'
          ? clase.worldId === 'UP'
          : clase.worldId === 'UM';
      });
    }
    this.filteredClasses = tempFiltered;
  }

  descargarPDF(classId: string): void {
    const data = {
      idClass: classId,
    };
    this.apiService.getClassCredentials(data).subscribe((data) => {
      console.log('Credenciales de la clase:', data);
      window.open(data.pdf_url, '_blank');
    });
  }

  openEditClassModal(classData: any) {
    const dataForModal = {
      idClass: classData.id,
      className: classData.className,
    };

    const dialogRef = this.dialog.open(EditClassModalComponent, {
      width: '600px',
      data: dataForModal,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result?.saved) {
        console.log('Los cambios se guardaron exitosamente');
        this.getClasses(this.teacherId); // Uso de this.teacherId
      } else {
        console.log('Se canceló la edición o hubo un error');
      }
    });
  }

  deleteClass(classId: string): void {
    const dialogRef = this.dialog.open(DeleteClassModalComponent, {
      width: '600px',
      data: { classId: classId }
    });
  
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('The class was deleted successfully.');
        this.getClasses(this.teacherId);
      } else {
        console.log('Class deletion was cancelled.');
      }
    });
  }
  
}
