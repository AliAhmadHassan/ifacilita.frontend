import { environment } from './../../../environments/environment';
import { PlatformBilletBankData } from './../../models/platform-billet-bank-data.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PlatformBilletBankDataService {

  constructor(private http: HttpClient) { }

  post(platformBilletBankData: PlatformBilletBankData){
    return this.http.post<PlatformBilletBankData>(`${environment.baseApiUrl}/platformBilletBankData`, platformBilletBankData);
  }

  put(platformBilletBankData: PlatformBilletBankData){
    return this.http.put<PlatformBilletBankData>(`${environment.baseApiUrl}/platformBilletBankData`, platformBilletBankData);
  }

  getById(id: number){
    return this.http.get<PlatformBilletBankData>(`${environment.baseApiUrl}/platformBilletBankData/${id}`);
  }

  get(){
    return this.http.get<PlatformBilletBankData[]>(`${environment.baseApiUrl}/platformBilletBankData`);
  }
}