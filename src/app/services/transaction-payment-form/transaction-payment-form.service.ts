import { environment } from './../../../environments/environment';
import { TransactionPaymentForm } from './../../models/transaction-payment-form.model';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TransactionPaymentFormService {

  constructor(private http: HttpClient) { }

  get(id:number){
    return this.http.get<TransactionPaymentForm>(`${environment.baseApiUrl}/transactionPaymentForm/${id}`);
  }
  getByIdtransaction(idtransaction: number){
    return this.http.get<TransactionPaymentForm[]>(`${environment.baseApiUrl}/transactionPaymentForm/${idtransaction}/idtransaction`);
  }
  post(transactionPaymentForm:TransactionPaymentForm){
    return this.http.post<TransactionPaymentForm>(`${environment.baseApiUrl}/transactionPaymentForm`, transactionPaymentForm);
  }
  put(transactionPaymentForm:TransactionPaymentForm){
    return this.http.put<TransactionPaymentForm>(`${environment.baseApiUrl}/transactionPaymentForm`, transactionPaymentForm);
  }
}
