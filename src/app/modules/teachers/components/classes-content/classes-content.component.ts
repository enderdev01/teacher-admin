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
  classId: string | null = null;

  constructor(
    public dialog: MatDialog,
    private classDataService: ClassDataService,
    private apiService: ApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.classDataService.currentClassId.subscribe(classId => {
      this.classId = classId;
      console.log('Valor de idClass en ClassesContentComponent:', this.classId);
      if (this.classId) {
        this.getClassDetails(this.classId);
        this.getListUnits(this.classId);
      }
    });
  }
  

  viewMore(unitId: string): void {
    // Navega a content-main como una ruta hija de main
    this.router.navigate(['/main/content-main', { id: unitId }]); // si deseas pasar un parámetro
  }

  getClassDetails(classId: string | null): void {
    if (!classId) return; // Comprobación de nulabilidad
    this.apiService.getClass({ id_class: classId }).subscribe({
      next: (response) => {
        this.classDetails = response.data;
      },
      error: (error) => {
        console.error('Error obteniendo los detalles de la clase:', error);
      }
    });
  }

  getListUnits(classId: string | null): void {
    if (!classId) return; // Comprobación de nulabilidad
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
    if (!this.classId) return; // Comprobación de nulabilidad
    const dialogRef = this.dialog.open(MoreUnitsModalComponent, {
      width: '600px',
      height: '500px',
      data: {
        worldId: this.classDetails?.worldId,
        classId: this.classId
      }
    });
  
    dialogRef.afterClosed().subscribe(() => {
      if (this.classDetails?.id) {
        this.getListUnits(this.classDetails.id);
      }
    });
  }
  
  deleteUnit(unitId: string): void {
    if (!this.classId) return; // Comprobación de nulabilidad
    if (confirm('Are you sure you want to delete this unit?')) {
      const payload = {
        class_id: this.classId,
        unit_id: unitId,
      };

      this.apiService.delUnitsClass(payload).subscribe({
        next: (response) => {
          console.log(response.message);
          this.getListUnits(this.classId);
        },
        error: (error) => {
          console.error('Error deleting the unit:', error);
        }
      });
    }
  }

}
