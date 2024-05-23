import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { EmailConfirmationModalComponent } from '../email-confirmation-modal/email-confirmation-modal.component';
import { ApiService } from 'src/app/service/api.service';
import { catchError, of } from 'rxjs';
import { ErrorVerifyAccountModalComponent } from '../error-verify-account-modal/error-verify-account-modal.component';
import { ErrorDuplicateAccountComponent } from '../error-duplicate-account/error-duplicate-account.component';

@Component({
  selector: 'app-sign-up-modal',
  templateUrl: './sign-up-modal.component.html',
  styleUrls: ['./sign-up-modal.component.scss'],
})
export class SignUpModalComponent implements OnInit {
  name: string = '';
  lastName: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  agreeToTerms: boolean = false;
  agreeToDataTreatment: boolean = false;

  constructor(
    public dialogRef: MatDialogRef<SignUpModalComponent>,
    private dialog: MatDialog,
    private apiService: ApiService
  ) {}

  ngOnInit() {
    // this.signUp(datos);
  }

  signUp(data: any) {
    this.apiService
      .singUp(data)
      .pipe(
        catchError((err) => {
          console.log(err.error.detail)
          this.openErrorVerifyAccountModal(err.error.detail);
          return of(null);
        })
      )
      .subscribe((data) => {
        console.log('SINGUP', data.message);
        this.openVerifyEmailModal();
        this.close();
      });
  }

  close() {
    this.dialogRef.close();
  }

  onSubmit() {
    if (!this.name || !this.lastName || !this.email || !this.password || !this.confirmPassword || !this.agreeToTerms || !this.agreeToDataTreatment) {
      this.openErrorVerifyAccountModal('Please fill in all required fields and agree to the terms and conditions.');
      return;
    }
  
    if (this.password !== this.confirmPassword) {
      this.openErrorVerifyAccountModal('Passwords do not match.');
      return;
    }
  
    if (!this.validateEmail(this.email)) {
      this.openErrorVerifyAccountModal('Please enter a valid email address.');
      return;
    }
  
    const payload = {
      name: this.name,
      lastName: this.lastName,
      email: this.email,
      password: this.password,
    };
  
    this.signUp(payload);
  }
  
  
  validateEmail(email: string): boolean {
    const regex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return regex.test(email);
  }
  

  openVerifyEmailModal() {
    const dialogRef = this.dialog.open(EmailConfirmationModalComponent, {
      panelClass: 'transparent-modal',
    });

    dialogRef.afterClosed().subscribe((result) => {});
  }

  openErrorVerifyAccountModal(error:any) {
    const dialogRef = this.dialog.open(ErrorDuplicateAccountComponent, {

      data: { error: error }
    });

    dialogRef.afterClosed().subscribe((result) => {
    });
  }

}
