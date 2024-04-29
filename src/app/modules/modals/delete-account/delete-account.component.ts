import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/service/api.service';

@Component({
  selector: 'app-delete-account',
  templateUrl: './delete-account.component.html',
  styleUrls: ['./delete-account.component.scss']
})
export class DeleteAccountComponent {
  constructor(
    private dialogRef: MatDialogRef<DeleteAccountComponent>,
    private apiService: ApiService,
    private router: Router
  ) {}

  deleteAccount() {
    const teacherID = sessionStorage.getItem('idTeacher');
    if (!teacherID) {
      alert("ID del profesor no encontrado.");
      this.closeDialog();
      return;
    }
  
    this.apiService.deleteAccount({ teacherID }).subscribe({
      next: () => {
        alert("Cuenta eliminada exitosamente.");
        this.logoutAndRedirect();
      },
      error: (error) => {
        console.error("Error al eliminar la cuenta:", error);
        alert("Ocurrió un error al intentar eliminar la cuenta.");
        this.closeDialog();
      }
    });
  }
  
  private logoutAndRedirect() {
    sessionStorage.clear();
    this.closeDialog();
    this.router.navigate(['/login']);
  }
  
  closeDialog() {
    this.dialogRef.close();
  }
  
}
