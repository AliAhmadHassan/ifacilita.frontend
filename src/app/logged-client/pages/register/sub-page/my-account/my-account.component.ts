import { SharedService } from 'src/app/logged-client/shared.service';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-my-account',
  templateUrl: './my-account.component.html',
  styleUrls: ['./my-account.component.scss']
})
export class MyAccountComponent implements OnInit {

  userProfile: number;
  sharedService:SharedService;
  constructor(private route: ActivatedRoute,
    private router: Router) { 
      this.sharedService = SharedService.getInstance();
    }

  ngOnInit(): void {
    this.userProfile = this.sharedService.getUser().idUserProfile;
  }

  onMyAccountClick(){
    this.userProfile = this.sharedService.getUser().idUserProfile;
  }
}
