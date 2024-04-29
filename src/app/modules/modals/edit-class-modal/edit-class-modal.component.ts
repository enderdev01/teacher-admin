import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';  // Importa MatSnackBar si planeas usarlo para notificaciones
import { ApiService } from 'src/app/service/api.service';

@Component({
  selector: 'app-edit-class-modal',
  templateUrl: './edit-class-modal.component.html',
  styleUrls: ['./edit-class-modal.component.scss']
})
export class EditClassModalComponent {
  constructor(
    public dialogRef: MatDialogRef<EditClassModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private apiService: ApiService,
    private snackBar: MatSnackBar  // Injecta MatSnackBar si planeas usarlo
  ) {}

  saveChanges() {
    const payload = {
        idClass: this.data.idClass, // Este es el ID de la clase que se va a editar
        className: this.data.className // Este es el nuevo nombre de la clase
    };

    this.apiService.editClass(payload).subscribe({
        next: (response: any) => {
            console.log('Class updated successfully', response);
            this.dialogRef.close({ saved: true }); // Cerrar el modal y marcar como guardado
        },
        error: (error: any) => {
            console.error('Error updating class:', error);
        }
    });
}

  

  close() {
    this.dialogRef.close();
  }

  save() {
    this.saveChanges();
  }
}
