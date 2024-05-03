import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from 'src/app/service/api.service';
import { ClassDataService } from '../teacher-students/class-data.service';

@Component({
  selector: 'app-classes-main',
  templateUrl: './classes-main.component.html',
  styleUrls: ['./classes-main.component.scss']
})
export class ClassesMainComponent implements OnInit {
  classDetails: any;
  
  constructor(
    private route: ActivatedRoute,
    private apiService: ApiService,
    private classDataService: ClassDataService

  ) {}
  
  ngOnInit() {
    this.route.params.subscribe(params => {
      const idClass = params['id'];
      console.log('ID de la clase:', idClass);
  
      if (idClass) {
        this.apiService.getClass({ id_class: idClass }).subscribe({
          next: (response) => {
            console.log('Detalles de la clase:', response);
            // this.classDataService.updateClassDetails(response);
            this.classDataService.updateClassId(idClass);
          },
          error: (error) => {
            console.error('Error obteniendo los detalles de la clase:', error);
          }
        });
      } else {
        console.error('El ID de la clase no está disponible.');
      }
    });
  }
  
}
