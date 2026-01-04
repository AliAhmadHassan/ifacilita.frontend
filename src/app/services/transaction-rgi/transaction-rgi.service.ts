import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { TransactionRGI } from './../../models/transaction-rgi.model';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TransactionRgiService {

  constructor(private http: HttpClient) { }

  post(transactionRGI: TransactionRGI){
    return this.http.post<TransactionRGI>(`${environment.baseApiUrl}/TransactionRGI`, transactionRGI);
  }

  callRobot(transactionRGI: TransactionRGI){
    return this.http.post<TransactionRGI>(`${environment.baseApiUrl}/TransactionRGI/call-robot`, transactionRGI);
  }

  put(transactionRGI: TransactionRGI){
    return this.http.put<TransactionRGI>(`${environment.baseApiUrl}/TransactionRGI`, transactionRGI);
  }

  getEProtocolo(rpaKey: string){
    return this.http.get<TransactionRGI>(`${environment.baseApiUrl}/TransactionRGI/${rpaKey}/eprotocolo`);
  }

  getByIdTransaction(idTransaction: number){
    return this.http.get<TransactionRGI>(`${environment.baseApiUrl}/TransactionRGI/${idTransaction}`);
  }
}
