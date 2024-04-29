import { Component } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ErrorVerifyAccountModalComponent } from '../error-verify-account-modal/error-verify-account-modal.component';

@Component({
  selector: 'app-email-confirmation-modal',
  templateUrl: './email-confirmation-modal.component.html',
  styleUrls: ['./email-confirmation-modal.component.scss'],
})
export class EmailConfirmationModalComponent {
  constructor(
    public dialogRef: MatDialogRef<EmailConfirmationModalComponent>,
    private dialog: MatDialog
  ) {}

  goToLogin() {
    this.dialogRef.close();
  }
}
