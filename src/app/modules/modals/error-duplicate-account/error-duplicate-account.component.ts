import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-error-duplicate-account',
  templateUrl: './error-duplicate-account.component.html',
  styleUrls: ['./error-duplicate-account.component.scss'],
})
export class ErrorDuplicateAccountComponent {
  texto: string = '';

  constructor(
    public dialogRef: MatDialogRef<ErrorDuplicateAccountComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.texto = this.data.error;
  }

  retry() {
    this.dialogRef.close('retry');
  }

  close() {
    this.dialogRef.close();
  }
}
