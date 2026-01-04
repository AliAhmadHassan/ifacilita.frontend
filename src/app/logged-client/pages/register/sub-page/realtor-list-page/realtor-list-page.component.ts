import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SharedService } from 'src/app/logged-client/shared.service';

@Component({
  selector: 'app-realtor-list-page',
  templateUrl: './realtor-list-page.component.html',
  styleUrls: ['./realtor-list-page.component.scss']
})
export class RealtorListPageComponent implements OnInit {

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
