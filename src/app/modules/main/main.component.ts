import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

import { Router } from '@angular/router';
import { LogoutModalComponent } from '../modals/logout-modal/logout-modal.component';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss'],
})
export class MainComponent {
  constructor(private router: Router, private dialog: MatDialog) {}

  navigate(path: string) {
    this.router.navigate([path]);
  }
  openLogoutModal() {
    const dialogRef = this.dialog.open(LogoutModalComponent, {
      width: '600px',
    });

    // Maneja el resultado después de que el modal se cierra
    dialogRef.afterClosed().subscribe((result: boolean) => {
      if (result === true) {
        this.logOut(); // Ejecuta logout solo si el modal fue confirmado
      }
    });
  }

  // Método de logout se mantiene privado y solo se llama desde openLogoutModal()
  private logOut() {
    sessionStorage.removeItem('teacherData');
    sessionStorage.removeItem('idTeacher');
    this.router.navigate(['auth']);
  }
}
