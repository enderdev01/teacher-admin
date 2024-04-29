import { Component } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/service/api.service';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss'],
})
export class ForgotPasswordComponent {
  email: string = '';

  constructor(
    private apiService: ApiService,
    public dialog: MatDialog,
    private router: Router,
    public dialogRef: MatDialogRef<ForgotPasswordComponent>
  ) {}

  forgotPasswordEmail() {
    const data = {
      email: this.email,
    };
    this.apiService.forgotPassword(data).subscribe((data) => {
      console.log(data.message);
      window.alert(data.message);
      this.close();
    });
  }

  close() {
    this.dialogRef.close();
  }
}
