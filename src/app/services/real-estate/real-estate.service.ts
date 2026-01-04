import { environment } from './../../../environments/environment';
import { RealEstate } from './../../models/real-estate.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RealEstateService {

  constructor(private http: HttpClient) { }

  post(realEstate: RealEstate){
    return this.http.post<RealEstate>(`${environment.baseApiUrl}/realEstate`, realEstate);
  }

  put(realEstate: RealEstate){
    return this.http.put<RealEstate>(`${environment.baseApiUrl}/realEstate`, realEstate);
  }

  getById(id: number){
    return this.http.get<RealEstate>(`${environment.baseApiUrl}/realEstate/${id}`);
  }

  get(){
    return this.http.get<RealEstate[]>(`${environment.baseApiUrl}/realEstate`);
  }
}