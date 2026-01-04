import { environment } from './../../../environments/environment';
import { PatrimonyIPTU } from './../../models/patrimony-i-p-t-u.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PatrimonyIPTUService {

  constructor(private http: HttpClient) { }

  post(patrimonyIPTU: PatrimonyIPTU){
    return this.http.post<PatrimonyIPTU>(`${environment.baseApiUrl}/patrimonyIPTU`, patrimonyIPTU);
  }

  put(patrimonyIPTU: PatrimonyIPTU){
    return this.http.put<PatrimonyIPTU>(`${environment.baseApiUrl}/patrimonyIPTU`, patrimonyIPTU);
  }

  delete(patrimonyIPTU: PatrimonyIPTU){
    return this.http.get<PatrimonyIPTU>(`${environment.baseApiUrl}/patrimonyIPTU/${patrimonyIPTU.id}`);
  }

  get(){
    return this.http.get<PatrimonyIPTU[]>(`${environment.baseApiUrl}/patrimonyIPTU`);
  }

  getBypatrimonyMunicipalRegistration(patrimonyMunicipalRegistration: String){
    return this.http.get<PatrimonyIPTU>(`${environment.baseApiUrl}/patrimonyIPTU/${patrimonyMunicipalRegistration}/patrimony_municipal_registration`);
  }

  getById(id: number){
    return this.http.get<PatrimonyIPTU>(`${environment.baseApiUrl}/patrimonyIPTU/${id}`);
  }
}