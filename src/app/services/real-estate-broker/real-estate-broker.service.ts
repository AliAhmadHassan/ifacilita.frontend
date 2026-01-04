import { environment } from './../../../environments/environment';
import { RealEstateBroker } from './../../models/real-estate-broker.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RealEstateBrokerService {

  constructor(private http: HttpClient) { }

  post(realEstateBroker: RealEstateBroker){
    return this.http.post<RealEstateBroker>(`${environment.baseApiUrl}/realEstateBroker`, realEstateBroker);
  }

  put(realEstateBroker: RealEstateBroker){
    return this.http.put<RealEstateBroker>(`${environment.baseApiUrl}/realEstateBroker`, realEstateBroker);
  }

  getById(id: number){
    return this.http.get<RealEstateBroker>(`${environment.baseApiUrl}/realEstateBroker/${id}`);
  }

  get(){
    return this.http.get<RealEstateBroker[]>(`${environment.baseApiUrl}/realEstateBroker`);
  }
}