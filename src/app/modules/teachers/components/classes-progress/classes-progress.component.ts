// classes-progress.component.ts
import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/service/api.service';
import { MatTableDataSource } from '@angular/material/table';
import { ClassDataService } from '../teacher-students/class-data.service';

@Component({
  selector: 'app-classes-progress',
  templateUrl: './classes-progress.component.html',
  styleUrls: ['./classes-progress.component.scss'],
})
export class ClassesProgressComponent implements OnInit {
  classId: string | null = null;
  color = '#65447C';
  displayedColumns: string[] = [
    'name',
    'games',
    'units',
    'timeInSeconds',
    'timeInDays',
    'timeInMonths',
    'currentCoins',
    'totalCoins',
  ];
  studentData: any[] = []; // Este arreglo almacena los datos de los estudiantes
  dataSource = new MatTableDataSource<any>();

  constructor(
    private apiService: ApiService,
    private classDataService: ClassDataService
  ) {}

  ngOnInit(): void {
    this.classDataService.currentClassId.subscribe((classId) => {
      this.classId = classId;
      if (classId) {
        this.apiService.progressClass({ classID: classId }).subscribe(
          (data) => {
            this.studentData = data.map((item: { studentName: any; actualGame: any; gamesTotal: any; unitCompleted: any; unitQuantity: any; timeSpend: any; timeSpendInDays: any; timeSpendInMonths: any; currentCoins: any; totalCoinsWin: any; }) => ({
              name: item.studentName,
              games: `${item.actualGame} of ${item.gamesTotal}`,
              units: `${item.unitCompleted} of ${item.unitQuantity}`,
              timeInSeconds: item.timeSpend,
              timeInDays: item.timeSpendInDays,
              timeInMonths: item.timeSpendInMonths,
              currentCoins: item.currentCoins,
              totalCoins: item.totalCoinsWin
            }));
            this.dataSource.data = this.studentData;
            console.log('Received student data:', this.studentData);
          },
          (error) => {
            console.error('Error fetching class progress:', error);
          }
        );
      }
    });
  }
  
}
