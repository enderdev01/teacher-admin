import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ApiService } from 'src/app/service/api.service';
import { Router } from '@angular/router';
import { ChangeTeacherPasswordComponent } from 'src/app/modules/modals/change-teacher-password/change-teacher-password.component';
import { DeleteAccountComponent } from 'src/app/modules/modals/delete-account/delete-account.component';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent implements OnInit {
  loaded: boolean = false;
  teacherData: any = {};

  constructor(
    public dialog: MatDialog,
    private apiService: ApiService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.retrieveTeacherData();
  }

  retrieveTeacherData() {
    this.loaded = false;
    const adminID = sessionStorage.getItem('idTeacher'); // Asegúrate de que el key en sessionStorage es 'idTeacher'
    console.log('Teacher ID from sessionStorage:', adminID); // Verificar que el ID del administrador se ha recuperado correctamente
    if (adminID) {
      this.apiService.getTeacherData({ adminID }).subscribe({
        next: (response) => {
          console.log('Response from API:', response); // Mostrar la data recibida en la consola
          if (response) {
            this.teacherData = response; // Asignar correctamente los datos del administrador
            this.loaded = true;
            this.cdr.markForCheck(); // Asegura que la UI se actualice
          } else {
            console.error('Admin not found in the response:', adminID);
          }
        },
        error: (error) => {
          console.error('Failed to fetch admin data:', error);
        },
      });
    } else {
      console.error('No admin ID found in sessionStorage');
    }
  }

  openChangePasswordModal() {
    this.dialog.open(ChangeTeacherPasswordComponent, { width: '600px' });
  }

  deleteAccount() {
    const dialogRef = this.dialog.open(DeleteAccountComponent, {
      width: '600px',
    });
    dialogRef.afterClosed().subscribe((result) => {
      console.log(`Dialog result: ${result}`);
    });
  }

  logOut() {
    if (confirm('Are you sure you want to log out?')) {
      sessionStorage.clear();
      console.log('User has logged out');
    }
  }
}
