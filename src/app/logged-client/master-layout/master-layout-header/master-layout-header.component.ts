import { SharedService } from './../../shared.service';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SocialAuthService } from 'angularx-social-login';
import { User } from 'src/app/models/user.model';

@Component({
  selector: 'app-master-layout-header',
  templateUrl: './master-layout-header.component.html',
  styleUrls: ['./master-layout-header.component.scss']
})
export class MasterLayoutHeaderComponent implements OnInit {

  name: String = "José Carlos Carvalho";
  notificationShow: boolean = false;
  myAccountShow:boolean = false;
  sharedService: SharedService;
  myNavShow: boolean = false;
  myNavProfileShow: boolean = false;



  constructor(private route: ActivatedRoute,
    private router: Router,
    private authService: SocialAuthService) { 
      this.sharedService = SharedService.getInstance();
    }

  ngOnInit(): void {
    this.sharedService.showNav$.subscribe(
      resp => (this.myNavShow = resp)
    )
  }

  onBellClick(){
    this.myAccountShow = false;
    this.notificationShow = !this.notificationShow;
  }

  onMyAccountClick(){
    this.notificationShow  = false;
    this.myAccountShow = !this.myAccountShow;

    this.myNavProfileShow = true;
    this.sharedService.navOnSend(false);
  }



  onMyAccountItemClick(){
    this.notificationShow  = false;
    this.myAccountShow = false;
    this.router.navigate(['/logged-register','my-account']);
  }

  onHistoricItemClick(){
    this.notificationShow  = false;
    this.myAccountShow = false;
    this.router.navigate(['/logged-register','historic']);
  }

  logoff(){
    if(this.sharedService.isSocialLogin())
      this.authService.signOut().then(()=>{
        this.sharedService.setUser(new User());
        SharedService.profilePhoto = ""
      });

    this.sharedService.signOut();
  }

  getPhoto(){
    if(SharedService.profilePhoto == null){
      return "assets/icons/person-icon.png";
    }

    return SharedService.profilePhoto;
  }

  getName(){
    if(this.sharedService != null && this.sharedService.getUser() != null)
      return this.sharedService.getUser().name;
  }

  showNavigation(){
    this.myNavShow = !this.myNavShow;
    this.sharedService.navOnSend(this.myNavShow)
    this.myNavProfileShow = false;
  }

  closeProfile(){
    this.myNavProfileShow = false;     
  }
}
