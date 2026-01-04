import { environment } from './../../../environments/environment';
import { City } from './../../models/city.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CityService {

  constructor(private http: HttpClient) { }

  post(city: City){
    return this.http.post<City>(`${environment.baseApiUrl}/city`, city);
  }

  put(city: City){
    return this.http.put<City>(`${environment.baseApiUrl}/city`, city);
  }

  getById(id: number){
    return this.http.get<City>(`${environment.baseApiUrl}/city/${id}`);
  }

  get(){
    return this.http.get<City[]>(`${environment.baseApiUrl}/city`);
  }
}