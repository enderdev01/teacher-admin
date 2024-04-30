import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ApiService } from 'src/app/service/api.service';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-cancel-suscription',
  templateUrl: './cancel-suscription.component.html',
  styleUrls: ['./cancel-suscription.component.scss'],
})
export class CancelSuscriptionComponent {
  constructor(
    private dialogRef: MatDialogRef<CancelSuscriptionComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private apiService: ApiService,
    private router: Router
  ) {
    console.log('Datos recibidos en el modal:', this.data); // Imprime todos los datos recibidos al abrir el modal
  }

  cancelSus() {
    console.log('ID recibido en data para cancelación:', this.data.teacherId);
    if (!this.data.teacherId) {
      console.error('No se encontró el ID del profesor.');
      alert('No se encontró el ID del profesor.');
      return;
    }

    // Uso de forkJoin para ejecutar ambas operaciones simultáneamente
    forkJoin({
      delete: this.apiService.deleteAccount({ teacherID: this.data.teacherId }),
      cancel: this.apiService.cancelSuscription({ userId: this.data.teacherId })
    }).subscribe({
      next: (response) => {
        console.log('Profesor eliminado con éxito:', response.delete);
        console.log('Suscripción cancelada con éxito:', response.cancel);
        this.closeDialogAndReload();
      },
      error: (error) => {
        console.error('Error al procesar las operaciones:', error);
        alert('Error al procesar las operaciones: ' + error.message);
        this.dialogRef.close();
      }
    });
  }

  closeDialogAndReload() {
    console.log('Procesos completados, recargando la página...');
    this.dialogRef.close();
    this.router.navigate(['/main']).then(() => {
      window.location.reload(); // Recarga la página para actualizar todos los datos
    });
  }

  close() {
    this.dialogRef.close(); // Método simple para cerrar el diálogo
  }
}
