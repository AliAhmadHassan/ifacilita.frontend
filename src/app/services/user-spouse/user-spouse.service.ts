import { environment } from './../../../environments/environment';
import { UserSpouse } from './../../models/user-spouse.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserSpouseService {

  constructor(private http: HttpClient) { }

  post(userSpouse: UserSpouse){
    return this.http.post<UserSpouse>(`${environment.baseApiUrl}/userSpouse`, userSpouse);
  }

  put(userSpouse: UserSpouse){
    return this.http.put<UserSpouse>(`${environment.baseApiUrl}/userSpouse`, userSpouse);
  }

  getById(id: number){
    return this.http.get<UserSpouse>(`${environment.baseApiUrl}/userSpouse/${id}`);
  }

  get(){
    return this.http.get<UserSpouse[]>(`${environment.baseApiUrl}/userSpouse`);
  }
}