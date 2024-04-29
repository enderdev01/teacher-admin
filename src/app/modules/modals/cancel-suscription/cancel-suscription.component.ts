import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { ApiService } from 'src/app/service/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cancel-suscription',
  templateUrl: './cancel-suscription.component.html',
  styleUrls: ['./cancel-suscription.component.scss'],
})
export class CancelSuscriptionComponent {
  constructor(
    private dialogRef: MatDialogRef<CancelSuscriptionComponent>,
    private apiService: ApiService,
    private router: Router
  ) {}

  cancelSus() {
    const userId = sessionStorage.getItem('idTeacher');
    if (!userId) {
      console.error('No se encontró el ID del usuario.');
      return; // Early return if userId is not found to avoid further execution
    }
  }

  closeDialogAndReload() {
    this.dialogRef.close(); // Cierra el modal
    this.router.navigate(['/main']).then(() => {
      window.location.reload(); // Recarga la página para refrescar completamente los datos y la vista
    });
  }

  close() {
    this.dialogRef.close(); // Simple method to close the dialog
  }
}
