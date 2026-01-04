import { environment } from './../../../environments/environment';
import { UserDocument } from './../../models/user-document.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserDocumentService {

  constructor(private http: HttpClient) { }

  post(userDocument: UserDocument){
    return this.http.post<UserDocument>(`${environment.baseApiUrl}/userDocument`, userDocument);
  }

  put(userDocument: UserDocument){
    return this.http.put<UserDocument>(`${environment.baseApiUrl}/userDocument`, userDocument);
  }

  getById(id: number){
    return this.http.get<UserDocument>(`${environment.baseApiUrl}/userDocument/${id}`);
  }

  get(){
    return this.http.get<UserDocument[]>(`${environment.baseApiUrl}/userDocument`);
  }
}