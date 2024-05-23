import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-info-modal',
  templateUrl: './info-modal.component.html',
  styleUrls: ['./info-modal.component.scss'],
})
export class InfoModalComponent {
  texto: string = '';

  constructor(
    public dialogRef: MatDialogRef<InfoModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.texto = this.data.error;
  }

  retry() {
    this.dialogRef.close('close');
  }

  close() {
    this.dialogRef.close();
    if (this.data.onClose) {
      this.data.onClose();
    }
  }
}
