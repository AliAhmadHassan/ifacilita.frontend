import { environment } from './../../../environments/environment';
import { Notification } from './../../models/notification.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  constructor(private http: HttpClient) { }

  post(notification: Notification){
    return this.http.post<Notification>(`${environment.baseApiUrl}/notification`, notification);
  }

  put(notification: Notification){
    return this.http.put<Notification>(`${environment.baseApiUrl}/notification`, notification);
  }

  getById(id: number){
    return this.http.get<Notification>(`${environment.baseApiUrl}/notification/${id}`);
  }

  get(){
    return this.http.get<Notification[]>(`${environment.baseApiUrl}/notification`);
  }
}