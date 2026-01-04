import { environment } from './../../../environments/environment';
import { Broker } from './../../models/broker.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BrokerService {

  constructor(private http: HttpClient) { }

  post(broker: Broker){
    return this.http.post<Broker>(`${environment.baseApiUrl}/broker`, broker);
  }

  put(broker: Broker){
    return this.http.put<Broker>(`${environment.baseApiUrl}/broker`, broker);
  }

  getById(id: number){
    return this.http.get<Broker>(`${environment.baseApiUrl}/broker/${id}`);
  }

  get(){
    return this.http.get<Broker[]>(`${environment.baseApiUrl}/broker`);
  }
}