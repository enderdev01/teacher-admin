import { Component, OnInit } from '@angular/core';
import { ClassDataService } from '../teacher-students/class-data.service';

@Component({
  selector: 'app-classes-progress',
  templateUrl: './classes-progress.component.html',
  styleUrls: ['./classes-progress.component.scss']
})
export class ClassesProgressComponent implements OnInit {
  classId: string | null = null;

  constructor(private classDataService: ClassDataService) {}

  ngOnInit(): void {
    this.classDataService.currentClassId.subscribe(classId => {
      this.classId = classId;
      console.log('Valor de idClass en ClassesProgressComponent:', this.classId);
    });
  }
}