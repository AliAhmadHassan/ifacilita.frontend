import { environment } from './../../../environments/environment';
import { SendInviteTextType } from './../../models/send-invite-text-type.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SendInviteTextTypeService {

  constructor(private http: HttpClient) { }

  post(sendInviteTextType: SendInviteTextType){
    return this.http.post<SendInviteTextType>(`${environment.baseApiUrl}/sendInviteTextType`, sendInviteTextType);
  }

  put(sendInviteTextType: SendInviteTextType){
    return this.http.put<SendInviteTextType>(`${environment.baseApiUrl}/sendInviteTextType`, sendInviteTextType);
  }

  getById(id: number){
    return this.http.get<SendInviteTextType>(`${environment.baseApiUrl}/sendInviteTextType/${id}`);
  }

  get(){
    return this.http.get<SendInviteTextType[]>(`${environment.baseApiUrl}/sendInviteTextType`);
  }
}