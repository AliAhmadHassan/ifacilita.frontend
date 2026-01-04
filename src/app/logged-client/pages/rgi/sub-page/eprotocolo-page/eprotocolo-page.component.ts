import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SharedService } from 'src/app/logged-client/shared.service';
import { TransactionFlowService } from 'src/app/services/transaction-flow/transaction-flow.service';

@Component({
  selector: 'app-eprotocolo-page',
  templateUrl: './eprotocolo-page.component.html',
  styleUrls: ['./eprotocolo-page.component.scss']
})
export class EprotocoloPageComponent implements OnInit {

  origin: string;
  withRealtor: boolean = false;
  rpaKey: string;
  public sharedService: SharedService;
  constructor(private transactionFlowService: TransactionFlowService,
    private route: ActivatedRoute,
    private router: Router) {
    this.sharedService = SharedService.getInstance();
  }

  ngOnInit(): void {
    this.sharedService.userDataLoaded.subscribe(() => {
      if (this.sharedService.getUser().iddefailtTransaction != null)
        this.transactionFlowService.refreshWorkflow(this.sharedService.getUser().iddefailtTransaction);
    });

    this.origin = this.route.snapshot.paramMap.get("origin");
    this.rpaKey = this.route.snapshot.paramMap.get("rpaKey");

  }

  getTask(id: number) {
    let flow = SharedService.workflow.filter((flow) => {
      return flow.idplatform_sub_workflow == id;
    });

    if (flow != undefined && flow.length > 0 && flow[0].did == true)
      return 'did';
    else if (flow != undefined && flow.length > 0 && flow[0].doing == true)
      return 'doing'
    else return ''
  }

  withRealtorChanged(withRealtor: boolean) {
    this.withRealtor = withRealtor

  }

  getProfile() {
    if (this.sharedService != null && this.sharedService.getUser() != null)
      return this.sharedService.getUser().idUserProfile;
  }

  isBuyer() {
    return this.sharedService.getUser().idUserProfile == 1;
  }

  isSeller() {
    return this.sharedService.getUser().idUserProfile == 2;
  }

  transactionRegistred() {
    return this.sharedService.getUser().iddefailtTransaction != null;
  }

  btnNext_click() {
    if (this.origin == "for-signal-promise")
      this.router.navigate(["logged-promise", "draft-contract"]);
    else if (this.origin == "for-certification")
      this.router.navigate(["logged-certificates", "list-certificates", 0]);
    else if (this.origin == "for-itbi")
      this.router.navigate(['/logged-itbi', 'itbi-registry']);
    else if (this.origin == "for-contract")
      this.router.navigate(['/logged-contract', 'upload-document']);
  }
}
