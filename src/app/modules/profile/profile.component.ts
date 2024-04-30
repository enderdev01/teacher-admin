import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/service/api.service';
// import { CancelSuscriptionComponent } from '../modals/cancel-suscription/cancel-suscription.component';
import { ChangeTeacherPasswordComponent } from '../modals/change-teacher-password/change-teacher-password.component';
import { DeleteAccountComponent } from '../modals/delete-account/delete-account.component';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {
  teacherData: any;

  constructor(
    public dialog: MatDialog,
    private apiService: ApiService,
    private router: Router,
  ) {}

  ngOnInit() {
    // this.retrieveTeacherData();
  }

  retrieveTeacherData() {
    // const teacherID = sessionStorage.getItem('idTeacher');
    // if (teacherID) {
    //   this.apiService.getTeacherData({ teacherID }).subscribe({
    //     next: (response: { teacher_data: any; subscription_data: any; }) => {
    //       this.teacherData = response.teacher_data;
    //       this.subscriptionData = response.subscription_data;
    //       this.showUpgradeButton = !this.teacherData.hasSuscription;
    //       this.loadStudentsAmount(); // Optionally load additional data if required
    //     },
    //     error: (error: any) => {
    //       console.error('Failed to fetch teacher data:', error);
    //     }
    //   });
    // }
  }

  
  loadStudentsAmount() {
    // const teacherID = sessionStorage.getItem('idTeacher');
    // const planID = this.subscriptionData ? this.subscriptionData.id_plan : null;
    // if (teacherID && planID) {
    //   this.apiService.studentsAmount({ teacherID, planID }).subscribe({
    //     next: (data) => {
    //       this.pieChartData = [
    //         { name: 'Students', value: data.students_amount },
    //         { name: 'Available Seats', value: data.max_students - data.students_amount },
    //       ];
    //       this.cdr.markForCheck(); // Update the chart after receiving API data
    //     },
    //     error: (error) => {
    //       console.error('Error consulting the API for student amounts:', error);
    //     }
    //   });
    // } else {
    //   console.log('Missing data for API call: teacherID or planID');
    // }
  }

  openChangePasswordModal() {
    this.dialog.open(ChangeTeacherPasswordComponent, { width: '584px' });
  }

  cancelSubscription() {
    // const dialogRef = this.dialog.open(CancelSuscriptionComponent, { width: '600px' });
    // dialogRef.afterClosed().subscribe(() => {
    //   this.router.navigate(['/main']);
    // });
  }

  deleteAccount() {
    const dialogRef = this.dialog.open(DeleteAccountComponent, { width: '600px' });
    dialogRef.afterClosed().subscribe(result => {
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
