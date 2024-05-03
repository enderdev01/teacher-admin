import { Component } from '@angular/core';

@Component({
  selector: 'app-classes-progress',
  templateUrl: './classes-progress.component.html',
  styleUrls: ['./classes-progress.component.scss']
})
export class ClassesProgressComponent {
  showContent: boolean = false; // Variable para controlar la visibilidad del componente de contenido

  // Método para mostrar el componente de contenido
  showContentComponent() {
    this.showContent = true;
  }
}
