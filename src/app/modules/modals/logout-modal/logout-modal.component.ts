import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ApiService } from 'src/app/service/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-logout-modal',
  templateUrl: './logout-modal.component.html',
  styleUrls: ['./logout-modal.component.scss']
})
export class LogoutModalComponent {
  constructor(
    public dialogRef: MatDialogRef<LogoutModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { classId: string },
    private apiService: ApiService,
    private router: Router  // Injecta el Router para navegar tras logout
  ) {}

  confirmLogout(): void {
    // Procede con el logout
    sessionStorage.removeItem('teacherData');
    sessionStorage.removeItem('idTeacher');
    this.router.navigate(['auth']);
    this.dialogRef.close(); // Cierra el modal después del logout
  }

  closeDialog(): void {
    this.dialogRef.close(); // Cierra el modal sin realizar logout
  }
}
