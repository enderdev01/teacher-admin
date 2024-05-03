import { Component, Inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ApiService } from 'src/app/service/api.service';

interface Unit {
  id: string;
  name: string;
  description: string;
  selected?: boolean;
}

@Component({
  selector: 'app-more-units-modal',
  templateUrl: './more-units-modal.component.html',
  styleUrls: ['./more-units-modal.component.scss']
})
export class MoreUnitsModalComponent implements OnInit {
  unitContent: Unit[] = [];
  worldId!: string;
  classId!: string;
  selectedUnitIds: string[] = [];

  constructor(
    public dialogRef: MatDialogRef<MoreUnitsModalComponent>,
    private apiService: ApiService,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private changeDetector: ChangeDetectorRef
  ) {
    this.worldId = data.worldId;
    this.classId = data.classId;
    console.log("worldid",data)
  }

  ngOnInit(): void {
    Promise.resolve().then(() => this.getContent());
    console.log("Data passed to modal:", this.data); // Verifica qué datos recibes.

  }
  

  getContent() {
    if (this.worldId) {
      this.apiService.getContent({ contentTypeId: this.worldId }).subscribe(
        response => {
          // Asegúrate de que la respuesta tiene el formato esperado y contiene los datos
          if (response && Array.isArray(response.data)) {
            this.unitContent = response.data;
            // Inicializa el estado 'selected' de cada unidad
            this.unitContent.forEach((unit) => {
              unit.selected = this.selectedUnitIds.includes(unit.id);
            });
          } else {
            console.error('La respuesta no tiene el formato esperado:', response);
          }
          this.changeDetector.detectChanges();
        },
        error => {
          console.error('Error al obtener el contenido:', error);
        }
      );
    }
  }

 toggleSelection(unit: Unit): void {
    unit.selected = !unit.selected;
    if (unit.selected) {
        console.log(`Unit selected: ${unit.id}`);
        this.selectedUnitIds.push(unit.id);
    } else {
        console.log(`Unit deselected: ${unit.id}`);
        this.selectedUnitIds = this.selectedUnitIds.filter(id => id !== unit.id);
    }
  
    const selectedUnits = this.unitContent.filter(u => u.selected).map(u => u.id);
    console.log('Currently selected units:', selectedUnits);
}

submitUnits(): void {
  const classId = this.classId;
  console.log(this.data)

  if (!classId) {
    console.error("Class ID is missing");
    return;
  }

  // Crear el payload usando classId y selectedUnitIds
  const payload = {
    class_id: classId,
    unit_ids: this.selectedUnitIds
  };

  console.log("Submitting the following units to class:", payload);

  // Llamar a la API para enviar los datos
  this.apiService.addUnitsClass(payload).subscribe({
    next: (response) => {
      console.log("Units successfully added to class:", response);
      this.closeModal(); // Cerrar el modal si la solicitud es exitosa
    },
    error: (error) => {
      console.error("Error adding units to class:", error);
    }
  });
}

  closeModal() {
    this.dialogRef.close();
  }
}
