import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environments';

@Injectable({
  providedIn: 'root'
})
export class FormationService {

  constructor(private httpClient: HttpClient) { }

  getListFormations(nom?: string): Observable<any> {
    let params = new HttpParams();
    if (nom) params = params.set('nom', nom);
    return this.httpClient.get<any>(`${environment.apiUrl}/${environment.prefix}/formations`, { params });
  }

  postFormation(data: any): Observable<any> {
    return this.httpClient.post<any>(`${environment.apiUrl}/${environment.prefix}/formations`, data);
  }

  deleteFormation(formationId: string): Observable<any> {
    return this.httpClient.delete<any>(`${environment.apiUrl}/${environment.prefix}/formations/${formationId}`);
  }

  getFormationById(formationId: string): Observable<any> {
    return this.httpClient.get<any>(`${environment.apiUrl}/${environment.prefix}/formations/${formationId}`);
  }

  updateFormation(formationId: string, data: any): Observable<any> {
    return this.httpClient.put<any>(`${environment.apiUrl}/${environment.prefix}/formations/${formationId}`, data);
  }
}
