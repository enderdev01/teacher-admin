import { Component } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/service/api.service';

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
    public dialog: MatDialog,
    private router: Router,
    public dialogRef: MatDialogRef<ChangeTeacherPasswordComponent>
  ) {}

  changePasswordEmail() {
    if (this.password === this.confirmPass) {
      const data = {
        user_id: sessionStorage.getItem('idTeacher'),
        new_password: this.password,
      };
      this.apiService.changePasword(data).subscribe((data) => {
        console.log(data.message);
        window.alert(data.message);
        this.close();
      });
    } else {
      window.alert('Las contraseñas no coinciden.');
    }
  }

  close() {
    this.dialogRef.close();
  }
}
