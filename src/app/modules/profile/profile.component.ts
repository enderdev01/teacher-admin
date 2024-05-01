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
export class ProfileComponent {
  
  constructor(
    public dialog: MatDialog,
  ) {}








  openChangePasswordModal() {
    this.dialog.open(ChangeTeacherPasswordComponent, { width: '584px' });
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
