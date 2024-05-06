import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ApiService } from 'src/app/service/api.service';
import { Color, ScaleType, LegendPosition } from '@swimlane/ngx-charts';

@Component({
  selector: 'app-progress-student-modal',
  templateUrl: './progress-student-modal.component.html',
  styleUrls: ['./progress-student-modal.component.scss'],
})
export class ProgressStudentModalComponent implements OnInit {
  studentData: any;
  pieChartActualGameData: any[] = [];
  pieChartUnitCompletedData: any[] = [];
  colorScheme: Color = {
    name: 'customScheme',
    selectable: true,
    group: ScaleType.Linear,
    domain: ['#545fdf', '#AAAAAA'],
  };
  colorScheme1: Color = {
    name: 'customScheme',
    selectable: true,
    group: ScaleType.Linear,
    domain: ['#f29446','#AAAAAA'],
  };
  legendPosition: LegendPosition = LegendPosition.Right;
  showLegend: boolean = true;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    console.log('Data passed to modal:', this.data);
    this.getStudentProgress(this.data.classId, this.data.studentId);
  }

  getStudentProgress(classId: string, studentId: string): void {
    const payload = {
      classID: classId,
      studentID: studentId,
    };

    this.apiService.progressStudents(payload).subscribe({
      next: (response) => {
        console.log('Progreso del estudiante recibido:', response);
        this.studentData = response; // Asigna el valor de response a studentData
        this.formatPieChartData(); // Formatea los datos para los gráficos de pie
      },
      error: (error) => {
        console.error('Error obteniendo el progreso del estudiante:', error);
      },
    });
  }

  formatPieChartData(): void {
    // Formatea los datos para el gráfico de pie de actualGame y gamesTotal
    this.pieChartActualGameData = [
      { name: 'Actual', value: this.studentData.actualGame },
      {
        name: 'Total',
        value: this.studentData.gamesTotal - this.studentData.actualGame,
      },
    ];

    // Formatea los datos para el gráfico de pie de unitCompleted y unitQuantity
    this.pieChartUnitCompletedData = [
      { name: 'Actual', value: this.studentData.unitCompleted },
      {
        name: 'Total',
        value: this.studentData.unitQuantity - this.studentData.unitCompleted,
      },
    ];
  }
}
