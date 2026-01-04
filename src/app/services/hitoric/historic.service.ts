import { Historic } from './../../models/historic-model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class HistoricService {

  constructor(private http: HttpClient) { }

  get(){
    return this.http.get<Historic[]>(`${environment.baseApiUrl}/historic`);
  }

  getById(id: number){
    return this.http.get<Historic>(`${environment.baseApiUrl}/historic/${id}`);
  }

  getByIdTransaction(id: number){
    return this.http.get<Historic[]>(`${environment.baseApiUrl}/historic/${id}/idtransaction`);
  }

  post(historic: Historic){
    return this.http.post<Historic>(`${environment.baseApiUrl}/historic`, historic);
  }

  put(historic: Historic){
    return this.http.post<Historic>(`${environment.baseApiUrl}/historic`, historic);
  }
}
