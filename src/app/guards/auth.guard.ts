import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    // Verificar si existe el valor idTeacher en sessionStorage
    const idTeacher = sessionStorage.getItem('idTeacher');

    if (idTeacher) {
      // Si existe el valor, permitir la navegación
      return true;
    } else {
      // Si no existe el valor, redirigir a la página de inicio de sesión o a cualquier otra página que desees
      this.router.navigate(['/auth/login']); // Cambia '/login' por la ruta que desees
      return false;
    }
  }
}
