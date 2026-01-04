import { Viacep } from './../../models/viacep.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ViacepService {

  constructor(private http: HttpClient) { }

  getByCep(cep:string){
    return this.http.get<Viacep>(`https://viacep.com.br/ws/${cep}/json/`);
  }
}
