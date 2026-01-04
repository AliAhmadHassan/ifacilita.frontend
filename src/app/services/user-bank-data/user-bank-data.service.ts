import { environment } from './../../../environments/environment';
import { UserBankData } from './../../models/user-bank-data.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserBankDataService {

  constructor(private http: HttpClient) { }

  post(userBankData: UserBankData){
    return this.http.post<UserBankData>(`${environment.baseApiUrl}/userBankData`, userBankData);
  }

  put(userBankData: UserBankData){
    return this.http.put<UserBankData>(`${environment.baseApiUrl}/userBankData`, userBankData);
  }

  getById(id: number){
    return this.http.get<UserBankData>(`${environment.baseApiUrl}/userBankData/${id}`);
  }

  get(){
    return this.http.get<UserBankData[]>(`${environment.baseApiUrl}/userBankData`);
  }
}