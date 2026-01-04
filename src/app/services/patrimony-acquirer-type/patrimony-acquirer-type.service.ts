import { environment } from './../../../environments/environment';
import { PatrimonyAcquirerType } from './../../models/patrimony-acquirer-type.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PatrimonyAcquirerTypeService {

  constructor(private http: HttpClient) { }

  post(patrimonyAcquirerType: PatrimonyAcquirerType){
    return this.http.post<PatrimonyAcquirerType>(`${environment.baseApiUrl}/patrimonyAcquirerType`, patrimonyAcquirerType);
  }

  put(patrimonyAcquirerType: PatrimonyAcquirerType){
    return this.http.put<PatrimonyAcquirerType>(`${environment.baseApiUrl}/patrimonyAcquirerType`, patrimonyAcquirerType);
  }

  getById(id: number){
    return this.http.get<PatrimonyAcquirerType>(`${environment.baseApiUrl}/patrimonyAcquirerType/${id}`);
  }

  get(){
    return this.http.get<PatrimonyAcquirerType[]>(`${environment.baseApiUrl}/patrimonyAcquirerType`);
  }
}