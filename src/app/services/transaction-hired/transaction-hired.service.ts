import { TransactionHired } from './../../models/transaction-hired.model';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TransactionHiredService {

  constructor(private http: HttpClient) { }

  post(transaction: TransactionHired){
    return this.http.post<TransactionHired>(`${environment.baseApiUrl}/transactionHired`, transaction);
  }

  put(transactionHired: TransactionHired){
    return this.http.put<TransactionHired>(`${environment.baseApiUrl}/transactionHired`, transactionHired);
  }

  getByIdTransaction(idTransaction: number){
    return this.http.get<TransactionHired[]>(`${environment.baseApiUrl}/transactionHired/${idTransaction}/idtransaction`);
  }

}
