import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ClassDataService {
  private classIdSource = new BehaviorSubject<string | null>(null);
  currentClassId = this.classIdSource.asObservable();

  private teacherIdSource = new BehaviorSubject<string | null>(null);
  currentTeacherId = this.teacherIdSource.asObservable();

  constructor() {}

  updateClassId(classId: string | null): void {
    this.classIdSource.next(classId);
  }

  updateTeacherId(teacherId: string | null): void {
    this.teacherIdSource.next(teacherId);
  }
}
