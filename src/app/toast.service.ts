import { SharedService } from './logged-client/shared.service';
import { TransactionFlowService } from './services/transaction-flow/transaction-flow.service';
import { Injectable } from '@angular/core';

import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class ToastService {

  sharedService: SharedService
  constructor(private toastr: ToastrService,
    private transactionFlowService: TransactionFlowService) { 
      this.sharedService = SharedService.getInstance();
    }
  
  showSuccess(message, title){
      this.toastr.success(message, title);
      if(this.sharedService.getUser() != null && this.sharedService.getUser().iddefailtTransaction != undefined && this.sharedService.getUser().iddefailtTransaction != null)
        this.transactionFlowService.refreshWorkflow(this.sharedService.getUser().iddefailtTransaction);
  }
  
  showError(message, title){
      this.toastr.error(message, title);
  }
  
  showInfo(message, title){
      this.toastr.info(message, title);
  }
  
  showWarning(message, title){
      this.toastr.warning(message, title);
  }
}
