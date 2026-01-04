import { environment } from './../../../environments/environment';
import { Bank } from './../../models/bank.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BankService {

  constructor(private http: HttpClient) { }

  post(bank: Bank){
    return this.http.post<Bank>(`${environment.baseApiUrl}/bank`, bank);
  }

  put(bank: Bank){
    return this.http.put<Bank>(`${environment.baseApiUrl}/bank`, bank);
  }

  getById(id: number){
    return this.http.get<Bank>(`${environment.baseApiUrl}/bank/${id}`);
  }

  get(){
    return this.http.get<Bank[]>(`${environment.baseApiUrl}/bank`);
  }
}