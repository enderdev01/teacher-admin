import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { EditClassModalComponent } from 'src/app/modules/modals/edit-class-modal/edit-class-modal.component';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from 'src/app/service/api.service';
import { HttpParams } from '@angular/common/http';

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
  private teacherId!: string;  // Variable para almacenar el teacherId


  constructor(
    private router: Router,
    public dialog: MatDialog,
    private apiService: ApiService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const teacherId = params['id'];
      if (teacherId) {
        this.getClasses(teacherId);
      } else {
        console.error('Teacher ID is missing from the URL');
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
  

  navigateToProgress(idClass: string): void {
    if (!idClass) {
      console.error('ID de la clase es undefined');
      return;
    }
    this.router.navigate(['/main/classes/progress', idClass]);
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
        this.getClasses(this.teacherId);  // Uso de this.teacherId
      } else {
        console.log('Se canceló la edición o hubo un error');
      }
    });
  }
  

  deleteClass(classId: string) {
    if (confirm('Are you sure to delete this class?')) {
      const dataToDelete = { id_class: classId };

      this.apiService.deleteClasses(dataToDelete).subscribe({
        next: (response) => {
          console.log('Class deleted successfully', response.message);
          this.getClasses(this.teacherId);
        },
        error: (error) => {
          console.error('Error deleting class:', error);
        },
      });
    }
  }
}
