import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SharedModule } from './shared/shared.module';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDialogModule } from '@angular/material/dialog';
import { EditClassModalComponent } from './modules/modals/edit-class-modal/edit-class-modal.component';
import { EmailConfirmationModalComponent } from './modules/modals/email-confirmation-modal/email-confirmation-modal.component';
import { ErrorVerifyAccountModalComponent } from './modules/modals/error-verify-account-modal/error-verify-account-modal.component';
import { SignUpModalComponent } from './modules/modals/sign-up-modal/sign-up-modal.component';
import { VerifyAccountModalComponent } from './modules/modals/verify-account-modal/verify-account-modal.component';
import { VideoModalComponent } from './modules/modals/video-modal/video-modal.component';
import { MoreUnitsModalComponent } from './modules/modals/more-units-modal/more-units-modal.component';
import { AddNewTeacherModalComponent } from './modules/modals/add-new-teacher-modal/add-new-teacher-modal.component';
import { ProgressStudentModalComponent } from './modules/modals/progress-student-modal/progress-student-modal.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { EditStudentModalComponent } from './modules/modals/edit-student-modal/edit-student-modal.component';
import { AddExistingStudentModalComponent } from './modules/modals/add-existing-student-modal/add-existing-student-modal.component';
import { AddNewStudentModalComponent } from './modules/modals/add-new-student-modal/add-new-student-modal.component';
import { AddedStudentModalComponent } from './modules/modals/added-student-modal/added-student-modal.component';
import { EditTeacherModalComponent } from './modules/modals/edit-teacher-modal/edit-teacher-modal.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ForgotPasswordComponent } from './modules/modals/forgot-password/forgot-password.component';
import { MainModule } from './modules/main/main.module';
import { ChangeTeacherPasswordComponent } from './modules/modals/change-teacher-password/change-teacher-password.component';
import { DeleteAccountComponent } from './modules/modals/delete-account/delete-account.component';
import { AddNewStudentClassesComponent } from './modules/modals/add-new-student-classes/add-new-student-classes.component';
import { CancelSuscriptionComponent } from './modules/modals/cancel-suscription copy/cancel-suscription.component';
import { MatSortModule } from '@angular/material/sort';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { DeleteStudentModalComponent } from './modules/modals/delete-student-modal/delete-student-modal.component';
import { InfoModalComponent } from './modules/modals/info-modal/info-modal.component';
import { MainInterceptor } from './interceptor/main.interceptor';

@NgModule({
  declarations: [
    AppComponent,
    AddExistingStudentModalComponent,
    AddNewStudentModalComponent,
    EditClassModalComponent,
    AddedStudentModalComponent,
    VerifyAccountModalComponent,
    ErrorVerifyAccountModalComponent,
    SignUpModalComponent,
    EmailConfirmationModalComponent,
    EditClassModalComponent,
    VideoModalComponent,
    MoreUnitsModalComponent,
    ChangeTeacherPasswordComponent,
    CancelSuscriptionComponent,
    DeleteAccountComponent,
    AddNewStudentClassesComponent,
    AddNewTeacherModalComponent,
    ProgressStudentModalComponent,
    EditClassModalComponent,
    EditStudentModalComponent,
    ForgotPasswordComponent,
    EditTeacherModalComponent,
    DeleteStudentModalComponent,
    InfoModalComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    SharedModule,
    MatFormFieldModule,
    MatInputModule,
    BrowserAnimationsModule,
    NgxChartsModule,
    SharedModule,
    MatTabsModule,
    FormsModule,
    HttpClientModule,
    MatDialogModule,
    MainModule,
    MatSortModule,
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: MainInterceptor, multi: true },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
