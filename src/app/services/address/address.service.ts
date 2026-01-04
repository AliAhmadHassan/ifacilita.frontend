import { environment } from './../../../environments/environment';
import { Address } from './../../models/address.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AddressService {

  constructor(private http: HttpClient) { }

  post(address: Address){
    return this.http.post<Address>(`${environment.baseApiUrl}/address`, address);
  }

  put(address: Address){
    return this.http.put<Address>(`${environment.baseApiUrl}/address`, address);
  }

  getById(id: number){
    return this.http.get<Address>(`${environment.baseApiUrl}/address/${id}`);
  }

  get(){
    return this.http.get<Address[]>(`${environment.baseApiUrl}/address`);
  }
}