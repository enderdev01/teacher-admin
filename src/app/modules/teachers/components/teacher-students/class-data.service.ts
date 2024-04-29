import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ClassDataService {
  private classDetailsSource = new BehaviorSubject<any>(null);
  currentClassDetails = this.classDetailsSource.asObservable();

  private classIdSource = new BehaviorSubject<string | null>(null);
  currentClassId = this.classIdSource.asObservable();
  http: any;

  constructor() {}

  updateClassDetails(details: any) {
    this.classDetailsSource.next(details);
  }

  updateClassId(classId: string | null): void {
    this.classIdSource.next(classId);
  }
}
