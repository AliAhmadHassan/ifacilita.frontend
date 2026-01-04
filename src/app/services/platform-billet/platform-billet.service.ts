import { environment } from './../../../environments/environment';
import { PlatformBillet } from './../../models/platform-billet.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PlatformBilletService {

  constructor(private http: HttpClient) { }

  post(platformBillet: PlatformBillet){
    return this.http.post<PlatformBillet>(`${environment.baseApiUrl}/platformBillet`, platformBillet);
  }

  put(platformBillet: PlatformBillet){
    return this.http.put<PlatformBillet>(`${environment.baseApiUrl}/platformBillet`, platformBillet);
  }

  getById(id: number){
    return this.http.get<PlatformBillet>(`${environment.baseApiUrl}/platformBillet/${id}`);
  }

  get(){
    return this.http.get<PlatformBillet[]>(`${environment.baseApiUrl}/platformBillet`);
  }
}