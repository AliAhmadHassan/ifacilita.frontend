import { environment } from './../../../environments/environment';
import { UserSpouseType } from './../../models/user-spouse-type.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserSpouseTypeService {

  constructor(private http: HttpClient) { }

  post(userSpouseType: UserSpouseType){
    return this.http.post<UserSpouseType>(`${environment.baseApiUrl}/userSpouseType`, userSpouseType);
  }

  put(userSpouseType: UserSpouseType){
    return this.http.put<UserSpouseType>(`${environment.baseApiUrl}/userSpouseType`, userSpouseType);
  }

  getById(id: number){
    return this.http.get<UserSpouseType>(`${environment.baseApiUrl}/userSpouseType/${id}`);
  }

  get(){
    return this.http.get<UserSpouseType[]>(`${environment.baseApiUrl}/userSpouseType`);
  }
}