import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SharedService } from 'src/app/logged-client/shared.service';

@Component({
  selector: 'app-realtor-register-page',
  templateUrl: './realtor-register-page.component.html',
  styleUrls: ['./realtor-register-page.component.scss']
})
export class RealtorRegisterPageComponent implements OnInit {

  userProfile: number;
  sharedService: SharedService;
  patrimonyRegistered: boolean = false;
  constructor(private route: ActivatedRoute,
    private router: Router) {
    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {
    this.userProfile = this.sharedService.getUser().idUserProfile;

    this.sharedService.userDataLoaded.subscribe(() => {
      if (this.sharedService.getUser().iddefailtTransaction != undefined && this.sharedService.getUser().iddefailtTransaction != null)
        this.patrimonyRegistered = true;
    });

    if (this.sharedService.getUser().iddefailtTransaction != undefined && this.sharedService.getUser().iddefailtTransaction != null)
    this.patrimonyRegistered = true;
  }

  onMyAccountClick() {
    this.userProfile = this.sharedService.getUser().idUserProfile;
  }

}
