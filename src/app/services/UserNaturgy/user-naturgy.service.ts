import { UserNaturgy } from './../../models/User-naturgy';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserNaturgyService {

  constructor(private http: HttpClient) { }


  postUserNaturgy(userNaturgy: UserNaturgy) {
    return this.http.post('http://localhost:5000/api/UserNaturgy', userNaturgy)
  }
}
