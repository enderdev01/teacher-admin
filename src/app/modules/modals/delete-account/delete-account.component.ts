import { Component } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/service/api.service';
import { InfoModalComponent } from '../info-modal/info-modal.component';

@Component({
  selector: 'app-delete-account',
  templateUrl: './delete-account.component.html',
  styleUrls: ['./delete-account.component.scss']
})
export class DeleteAccountComponent {
  constructor(
    private dialogRef: MatDialogRef<DeleteAccountComponent>,
    private apiService: ApiService,
    private router: Router,
    private dialog: MatDialog // Inyecta el servicio MatDialog
  ) {}

  deleteAccount() {
    const adminID = sessionStorage.getItem('idTeacher');
    if (!adminID) {
      this.openInfoModal("ID del profesor no encontrado.");
      this.closeDialog();
      return;
    }

    this.apiService.deleteAccountAdmin({ adminID }).subscribe({
      next: () => {
        this.openInfoModal("Cuenta eliminada exitosamente.", true);
      },
      error: (error) => {
        console.error("Error al eliminar la cuenta:", error);
        this.openInfoModal("Ocurrió un error al intentar eliminar la cuenta.");
        this.closeDialog();
      }
    });
  }

  private openInfoModal(message: string, logoutAfter: boolean = false) {
    const dialogRef = this.dialog.open(InfoModalComponent, {
      data: { 
        error: message,
        onClose: logoutAfter ? this.logoutAndRedirect.bind(this) : null
      },
      width: '400px'
    });
  }

  private logoutAndRedirect() {
    sessionStorage.clear();
    this.router.navigate(['/login']);
  }

  closeDialog() {
    this.dialogRef.close();
  }
}
