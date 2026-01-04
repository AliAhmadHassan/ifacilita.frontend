import { TutorialComponent } from './../tutorial/tutorial.component';
import { Component, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'app-master-layout-footer',
  templateUrl: './master-layout-footer.component.html',
  styleUrls: ['./master-layout-footer.component.scss']
})
export class MasterLayoutFooterComponent implements OnInit {

  copyright: string;
  @ViewChild("tutorialModal") tutorialModal: TutorialComponent;


  constructor() { }

  ngOnInit(): void {
    this.copyright = `© ${new Date().getFullYear()} iFacilita`;
  }

  onShowTutorial_Click(){
    this.tutorialModal.onShowModal_click();
  }
}
