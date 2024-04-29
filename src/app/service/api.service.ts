import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private urlApi =
    'http://test-loritosworlddash.us-east-2.elasticbeanstalk.com/dashboard';
  // private urlApi = 'https://backend-loritos.onrender.com/dashboard';

  constructor(private http: HttpClient) {}

  //GET
  public getFrequentQuestions(): Observable<any> {
    return this.http.get<any>(this.urlApi + '/common/getFrequentlyQuestions');
  }

  public getStudents(hasClass?: string): Observable<any> {
    let params = new HttpParams().set(
      'teacherID',
      sessionStorage.getItem('idTeacher') || ''
    );

    if (hasClass !== undefined) {
      params = params.set('hasClass', hasClass);
    }

    return this.http.get<any>(`${this.urlApi}/students`, { params });
  }

  public getClasses(): Observable<any> {
    const teacherID = sessionStorage.getItem('idTeacher');
    const headers = new HttpHeaders().set('accept', 'application/json');
    const params = new HttpParams().set('teacherID', teacherID || '');

    return this.http.get<any>(`${this.urlApi}/classes`, { headers, params });
  }

  public getPlanSuscription(plan_id: string): Observable<any> {
    return this.http.get<any>(
      this.urlApi + '/suscription/plans?plan_id=' + plan_id
    );
  }

  //POST
  public freeSuscription(data: {
    teacherID: string;
    planID: string;
  }): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(
      this.urlApi + '/suscription/freeSubscribeTeacher',
      data,
      { headers }
    );
  }

  public studentsAmount(data: {
    teacherID: string;
    planID: string;
  }): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.urlApi + '/teacher/studentsAmount', data, {
      headers,
    });
  }

  public cancelSuscription(data: { userId: string }): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(
      this.urlApi + '/suscription/cancel-stripe-suscription',
      data,
      { headers }
    );
  }

  public validateSub(data: { teacherID: string }): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.urlApi + '/teacher/validateSub', data, {
      headers,
    });
  }

  public deleteAccount(data: { teacherID: string }): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.urlApi + '/teacher/deleteAccount', data, {
      headers,
    });
  }

  public studentProgress(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.urlApi + '/classes/student/progress', data, {
      headers,
    });
  }

  public createClass(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.urlApi + '/classes/create', data, {
      headers,
    });
  }

  public getListUnits(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.urlApi + '/classes/getLstUnits', data, {
      headers,
    });
  }

  public getListStudents(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.urlApi + '/classes/getLstStudents', data, {
      headers,
    });
  }

  public addStudentsClass(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.urlApi + '/classes/addStudents', data, {
      headers,
    });
  }

  public addUnitsClass(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.urlApi + '/classes/addUnits', data, {
      headers,
    });
  }

  public delUnitsClass(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.urlApi + '/classes/delUnit', data, {
      headers,
    });
  }

  public deleteStudentsClass(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.urlApi + '/classes/delStudents', data, {
      headers,
    });
  }

  public editClass(data: {
    idClass: string;
    className: string;
  }): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(
      this.urlApi + '/classes/editClass',
      JSON.stringify(data),
      {
        headers,
      }
    );
  }

  public deleteClasses(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.urlApi + '/classes/deleteClass', data, {
      headers,
    });
  }

  public getClass(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.urlApi + '/classes/getClass', data, {
      headers,
    });
  }

  public getStudentData(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.urlApi + '/students/getStudentData', data, {
      headers,
    });
  }

  public singUp(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.urlApi + '/auth/singup', data, {
      headers,
    });
  }

  public login(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.urlApi + '/auth/login', data, {
      headers,
    });
  }

  public ping(data: any, token: any): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      authorization: token,
    });
    return this.http.post(this.urlApi + '/auth/ping', data, {
      headers,
    });
  }

  public changePasword(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.urlApi + '/teacher/changePassword', data, {
      headers,
    });
  }

  public forgotPassword(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.urlApi + '/auth/lost_password', data, {
      headers,
    });
  }

  public getTeacherData(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.urlApi + '/teacher/getData', data, {
      headers,
    });
  }

  public sendMessage(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.urlApi + '/contact/sendMessage', data, {
      headers,
    });
  }

  public getContent(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.urlApi + '/content/listContent', data, {
      headers,
    });
  }

  public addClassStudents(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    console.log('URL llamada:', `${this.urlApi}/classes/addStudent`);
    console.log('Datos enviados:', data);

    return this.http.post(this.urlApi + '/classes/addNewStudentClass', data, {
      headers,
    });
  }

  public addStudents(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    console.log('URL llamada:', `${this.urlApi}/students/add`);
    console.log('Datos enviados:', data);

    return this.http.post(this.urlApi + '/students/add', data, {
      headers,
    });
  }

  public editStudents(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.urlApi + '/students/edit', data, {
      headers,
    });
  }

  public getProgressStudents(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.urlApi + '/students/getProgress', data, {
      headers,
    });
  }

  public deleteStudent(
    ids: string | string[],
    teacherId: string
  ): Observable<any> {
    let payload = { ids: ids, teacherId: teacherId };
    return this.http.post(`${this.urlApi}/students/delete`, payload, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
    });
  }

  public generateCheckoutLink(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(
      this.urlApi + '/suscription/create-checkout-session',
      data,
      {
        headers,
      }
    );
  }

  public checkCheckoutLink(data: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(
      this.urlApi + '/suscription/check-stripe-session',
      data,
      {
        headers,
      }
    );
  }

  public canceledOperation(data: string): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(
      this.urlApi + '/suscription/check-stripe-session',
      data,
      {
        headers,
      }
    );
  }

  public getClassCredentials(classId: string): Observable<Blob> {
    return this.http.post<Blob>(
      `${this.urlApi}/classes/getCredentials`,
      { idClass: classId },
      { responseType: 'blob' as 'json' }
    );
  }
}
