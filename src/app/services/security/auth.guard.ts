import { UserService } from './../../services/user/user.service';
import { Observable } from 'rxjs/Observable';
import { Injectable } from '@angular/core';
import { Route, Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, CanLoad } from '@angular/router';
import { SharedService } from '../../logged-client/shared.service';

@Injectable()
export class AuthGuard implements CanActivate {

  public shared: SharedService;
  

  constructor(private userService: UserService,
    private router: Router) {
    this.shared = SharedService.getInstance();
  }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean> | boolean {
      
    if (this.shared.isLoggedIn()) {
      return true;
    }
    if (localStorage.getItem("this.shared.token") != null && localStorage.getItem("this.shared.token") != "") {
      this.shared.setUser(JSON.parse(localStorage.getItem("this.shared.user")));

      return true;
    }
    else {
      this.router.navigate(['/register']);
      return false;
    }
  }

}