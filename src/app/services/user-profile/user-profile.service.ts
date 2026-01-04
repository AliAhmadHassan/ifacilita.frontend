import { environment } from './../../../environments/environment';
import { UserProfile } from './../../models/user-profile.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserProfileService {

  constructor(private http: HttpClient) { }

  post(userProfile: UserProfile){
    return this.http.post<UserProfile>(`${environment.baseApiUrl}/userProfile`, userProfile);
  }

  put(userProfile: UserProfile){
    return this.http.put<UserProfile>(`${environment.baseApiUrl}/userProfile`, userProfile);
  }

  getById(id: number){
    return this.http.get<UserProfile>(`${environment.baseApiUrl}/userProfile/${id}`);
  }

  get(){
    return this.http.get<UserProfile[]>(`${environment.baseApiUrl}/userProfile`);
  }
}