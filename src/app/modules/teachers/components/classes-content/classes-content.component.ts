import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MoreUnitsModalComponent } from 'src/app/modules/modals/more-units-modal/more-units-modal.component';
import { ApiService } from 'src/app/service/api.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ClassDataService } from '../teacher-students/class-data.service';

@Component({
  selector: 'app-classes-content',
  templateUrl: './classes-content.component.html',
  styleUrls: ['./classes-content.component.scss']
})
export class ClassesContentComponent implements OnInit {
  classDetails: any;
  unitContent: any;

  constructor(
    public dialog: MatDialog,
    private classDataService: ClassDataService,
    private apiService: ApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const idClass = params['id'];
      if (idClass) {
        this.classDataService.updateClassId(idClass);
        this.getClassDetails(idClass); 
        this.getListUnits(idClass); 
      }
    });
  }

  viewMore(unitId: string): void {
    // Navega a content-main como una ruta hija de main
    this.router.navigate(['/main/content-main', { id: unitId }]); // si deseas pasar un parámetro
  }

  getClassDetails(classId: string): void {
    this.apiService.getClass({ id_class: classId }).subscribe({
      next: (response) => {
        this.classDetails = response.data;
      },
      error: (error) => {
        console.error('Error obteniendo los detalles de la clase:', error);
      }
    });
  }

  getListUnits(classId: string): void {
    const data = { idClass: classId };
    this.apiService.getListUnits(data).subscribe({
      next: (response) => {
        this.unitContent = response.units;
        console.log('Número de unidades recibidas:', this.unitContent.length);
      },
      error: (error) => {
        console.error('Error al obtener la lista de unidades:', error);
      }
    });
  }
  

  openModal() {
    const dialogRef = this.dialog.open(MoreUnitsModalComponent, {
      width: '600px',
      height: '500px',
      data: {
        worldId:this.classDetails.worldId,
        classId: this.classDetails.id
      }
    });
  
    dialogRef.afterClosed().subscribe(() => {
      if (this.classDetails?.id) {
        this.getListUnits(this.classDetails.id);
      }
    });
  }
  
  deleteUnit(unitId: string): void {
    if (confirm('Are you sure you want to delete this unit?')) {
      const payload = {
        class_id: this.classDetails.id,
        unit_id: unitId,
      };

      this.apiService.delUnitsClass(payload).subscribe({
        next: (response) => {
          console.log(response.message);
          this.getListUnits(this.classDetails.id);
        },
        error: (error) => {
          console.error('Error deleting the unit:', error);
        }
      });
    }
  }

}
