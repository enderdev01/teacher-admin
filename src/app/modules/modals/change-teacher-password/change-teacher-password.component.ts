import { Component } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ApiService } from 'src/app/service/api.service';
import { InfoModalComponent } from '../info-modal/info-modal.component';
import { ErrorModalComponent } from '../error-modal/error-modal.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-change-teacher-password',
  templateUrl: './change-teacher-password.component.html',
  styleUrls: ['./change-teacher-password.component.scss'],
})
export class ChangeTeacherPasswordComponent {
  password: string = '';
  confirmPass: string = '';

  constructor(
    private apiService: ApiService,
    public dialogRef: MatDialogRef<ChangeTeacherPasswordComponent>,
    private dialog: MatDialog, // Inyecta el servicio MatDialog
    private router: Router // Inyecta el servicio Router
  ) {}

  changePasswordEmail() {
    if (this.password === this.confirmPass) {
      const userId = sessionStorage.getItem('idTeacher');
      if (userId) {
        const data = {
          user_id: userId as string,
          new_password: this.password,
        };
        this.apiService.changePassword(data).subscribe({
          next: (response) => {
            this.openInfoModal(response.message, true); // Pasa true para indicar que debe navegar de vuelta al perfil
            this.close();
          },
          error: (error) => {
            console.error('Error changing password:', error);
            this.openErrorModal('Error al cambiar la contraseña.');
          },
        });
      } else {
        this.openErrorModal('No se encontró el ID del profesor en la sesión.');
      }
    } else {
      this.openErrorModal('Las contraseñas no coinciden.');
    }
  }

  private openInfoModal(message: string, navigateToProfile: boolean = false) {
    const dialogRef = this.dialog.open(InfoModalComponent, {
      data: { error: message, onClose: navigateToProfile ? this.navigateToProfile.bind(this) : null },
      width: '600px'
    });

    dialogRef.afterClosed().subscribe(() => {
      if (navigateToProfile) {
        this.router.navigate(['/profile']);
      }
    });
  }

  private openErrorModal(message: string) {
    this.dialog.open(ErrorModalComponent, {
      data: { error: message },
      width: '600px'
    });
  }

  close() {
    this.dialogRef.close();
  }

  private navigateToProfile() {
    this.router.navigate(['/profile']);
  }
}
