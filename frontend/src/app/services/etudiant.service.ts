import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environments';

@Injectable({
  providedIn: 'root'
})
export class EtudiantService {

  constructor(private httpClient: HttpClient) { }

  getListEtudiants(nom?: string, formation?: string): Observable<any> {
    let params = new HttpParams();
    if (nom) params = params.set('nom', nom);
    if (formation) params = params.set('formation', formation);
    return this.httpClient.get<any>(`${environment.apiUrl}/${environment.prefix}/etudiants`, { params });
  }

  postEtudiant(data: any): Observable<any> {
    return this.httpClient.post<any>(`${environment.apiUrl}/${environment.prefix}/etudiants`, data);
  }

  deleteEtudiant(etudiantId: string): Observable<any> {
    return this.httpClient.delete<any>(`${environment.apiUrl}/${environment.prefix}/etudiants/${etudiantId}`);
  }

  getEtudiantById(etudiantId: string): Observable<any> {
    return this.httpClient.get<any>(`${environment.apiUrl}/${environment.prefix}/etudiants/${etudiantId}`);
  }

  updateEtudiant(etudiantId: string, data: any): Observable<any> {
    return this.httpClient.put<any>(`${environment.apiUrl}/${environment.prefix}/etudiants/${etudiantId}`, data);
  }
}
