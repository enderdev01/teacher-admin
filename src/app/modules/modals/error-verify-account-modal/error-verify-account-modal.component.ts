import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-error-verify-account-modal',
  templateUrl: './error-verify-account-modal.component.html',
  styleUrls: ['./error-verify-account-modal.component.scss']
})
export class ErrorVerifyAccountModalComponent {
  constructor(public dialogRef: MatDialogRef<ErrorVerifyAccountModalComponent>) {}

  retry() {
    this.dialogRef.close('retry');
  }

  close() {
    this.dialogRef.close();
  }
}
