import { environment } from './../../../environments/environment';
import { SendInvite } from './../../models/send-invite.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SendInviteService {

  constructor(private http: HttpClient) { }

  post(sendInvite: SendInvite){
    return this.http.post<SendInvite>(`${environment.baseApiUrl}/sendInvite`, sendInvite);
  }

  put(sendInvite: SendInvite){
    return this.http.put<SendInvite>(`${environment.baseApiUrl}/sendInvite`, sendInvite);
  }

  getById(id: number){
    return this.http.get<SendInvite>(`${environment.baseApiUrl}/sendInvite/${id}`);
  }

  get(){
    return this.http.get<SendInvite[]>(`${environment.baseApiUrl}/sendInvite`);
  }
}