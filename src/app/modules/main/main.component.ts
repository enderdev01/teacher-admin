import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss'],
})
export class MainComponent {
  constructor(private router: Router) {}

  navigate(path: string) {
    this.router.navigate([path]);
  }
  logOut() {
    if (confirm('Are you sure you want to log out?')) {
      sessionStorage.removeItem('teacherData');
      sessionStorage.removeItem('idTeacher');
      this.router.navigate(['auth']);
    }
  }
}
