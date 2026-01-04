import { Transaction } from "./../models/transaction.model";
import { TransactionFlowService } from "./../services/transaction-flow/transaction-flow.service";
import { User } from "./../models/user.model";
import { Injectable, EventEmitter } from "@angular/core";
import { Subject } from "rxjs";
import { sharedStylesheetJitUrl } from "@angular/compiler";

@Injectable()
export class SharedService {
  public chatIsOpen: boolean = false;
  public chatIsRead: boolean = false;
  public static instance: SharedService = null;
  public static workflow = [];
  public currentItbi: any;

  pushNotificationToken: string;
  user: User;

  public static profilePhoto: string;
  transaction: Transaction;
  userDataLoaded = new EventEmitter<boolean>();
  workflow_onchange = new EventEmitter<boolean>();
  reloadNav = new EventEmitter<void>();
  paymentForms: number = 0;
  _isSocialLogin: Boolean = false;

  private _showNav = new Subject<boolean>();
  showNav$ = this._showNav.asObservable();

  constructor() {
    return (SharedService.instance = SharedService.instance || this);
  }

  public static getInstance() {
    if (this.instance == null) {
      this.instance = new SharedService();
    }
    return this.instance;
  }

  reloadNavgation() {
    this.reloadNav.emit();
  }

  setTransaction(transaction: Transaction) {
    this.transaction = transaction;
  }

  getTransaction() {
    return this.transaction;
  }

  getItbi() {
    return this.currentItbi;
  }

  setItbi(itbi) {
    this.currentItbi = itbi;
  }

  getUserType() {
    if (this.user.idUserProfile === 2) {
      return "Seller";
    } else if (this.user.idUserProfile === 1) {
      return "Buyer";
    }
  }

  setPaymentForms(paymentForms: number) {
    this.paymentForms = paymentForms;
  }

  getPaymentForms() {
    return this.paymentForms;
  }

  setPushNotificationToken(token: string) {
    this.pushNotificationToken = token;
  }

  getPushNotificationToken() {
    return this.pushNotificationToken;
  }

  setUser(user: User) {
    this.user = user;
    localStorage.setItem("this.shared.user", JSON.stringify(this.user));
  }

  getUser() {
    this.isLoggedIn();
    return this.user;
  }

  navOnSend(show: boolean) {
    this._showNav.next(show);
  }

  SetSocialLogin(_isSocialLogin: boolean) {
    this._isSocialLogin = _isSocialLogin;
  }
  isSocialLogin() {
    return this._isSocialLogin;
  }

  isLoggedIn(): boolean {
    if (this.user == null || this.user.id == 0) {
      if (
        localStorage.getItem("this.shared.user") != null &&
        localStorage.getItem("this.shared.user") != ""
      ) {
        this.user = JSON.parse(localStorage.getItem("this.shared.user"));
        return true;
      }

      return false;
    }
    return this.user.name != "";
  }

  signOut(): void {
    this.user = null;
    localStorage.setItem("this.shared.user", "");

    window.location.href = "/";
    //window.location.reload();
  }
}
