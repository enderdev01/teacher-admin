import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { SignUpModalComponent } from 'src/app/modules/modals/sign-up-modal/sign-up-modal.component';
import { ApiService } from 'src/app/service/api.service';
import { catchError, first, of } from 'rxjs';
import { ErrorVerifyAccountModalComponent } from 'src/app/modules/modals/error-verify-account-modal/error-verify-account-modal.component';
import { ForgotPasswordComponent } from 'src/app/modules/modals/forgot-password/forgot-password.component';
import { EmailConfirmationModalComponent } from 'src/app/modules/modals/email-confirmation-modal/email-confirmation-modal.component';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  email: string = '';
  password: string = '';

  constructor(
    private apiService: ApiService,
    public dialog: MatDialog,
    private router: Router
  ) {}

  ngOnInit() {}

  login(data: any) {
    this.apiService
      .login(data)
      .pipe(
        first(),
        catchError((err) => {
          let errorMessage = 'Incorrect Credentials.';
          if (err.error && err.error.message) {
            errorMessage = err.error.message; // Usando el mensaje de error del servidor si está disponible
          }
          this.openErrorVerifyAccountModal();
          return of(null);
        })
      )
      .subscribe((loginResponse) => {
        if (loginResponse) {
          console.log('LOGIN', loginResponse.token);
          sessionStorage.setItem('token', loginResponse.token); // Save the token from the login response
          this.apiService
            .ping({}, loginResponse.token)
            .subscribe((pingResponse) => {
              if (pingResponse.email_verified) {
                sessionStorage.setItem('idTeacher', pingResponse.userId);
                this.router.navigate(['/main/teachers']); // Redirigir después de un login exitoso
                console.log("login");
              } else {
                this.openVerifyAccountModal();
              }
            });
        }
      });
  }

  verifyData() {
    const payload = {
      email: this.email,
      password: this.password,
    };
    this.login(payload);
  }

  openVerifyAccountModal() {
    const dialogRef = this.dialog.open(EmailConfirmationModalComponent, {
      panelClass: 'transparent-modal',
    });

    dialogRef.afterClosed().subscribe((result) => {
    });
  }

  openErrorVerifyAccountModal() {
    const dialogRef = this.dialog.open(ErrorVerifyAccountModalComponent, {
    });

    dialogRef.afterClosed().subscribe((result) => {
    });
  }

  openSignUpModal() {
    const dialogRef = this.dialog.open(SignUpModalComponent, {
      // configuraciones adicionales aquí
    });

    dialogRef.afterClosed().subscribe((result) => {
      // Código para manejar la respuesta del modal
    });
  }

  openForgotPasswordModal() {
    const dialogRef = this.dialog.open(ForgotPasswordComponent, {
      // configuraciones adicionales aquí
    });

    dialogRef.afterClosed().subscribe((result) => {
      // Código para manejar la respuesta del modal
    });
  }

}
