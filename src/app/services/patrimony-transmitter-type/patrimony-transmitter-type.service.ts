import { environment } from './../../../environments/environment';
import { PatrimonyTransmitterType } from './../../models/patrimony-transmitter-type.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PatrimonyTransmitterTypeService {

  constructor(private http: HttpClient) { }

  post(patrimonyTransmitterType: PatrimonyTransmitterType){
    return this.http.post<PatrimonyTransmitterType>(`${environment.baseApiUrl}/patrimonyTransmitterType`, patrimonyTransmitterType);
  }

  put(patrimonyTransmitterType: PatrimonyTransmitterType){
    return this.http.put<PatrimonyTransmitterType>(`${environment.baseApiUrl}/patrimonyTransmitterType`, patrimonyTransmitterType);
  }

  getById(id: number){
    return this.http.get<PatrimonyTransmitterType>(`${environment.baseApiUrl}/patrimonyTransmitterType/${id}`);
  }

  get(){
    return this.http.get<PatrimonyTransmitterType[]>(`${environment.baseApiUrl}/patrimonyTransmitterType`);
  }
}