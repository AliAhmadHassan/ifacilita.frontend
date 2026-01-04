import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-step-help',
  templateUrl: './step-help.component.html',
  styleUrls: ['./step-help.component.scss']
})
export class StepHelpComponent implements OnInit {
  @Input()
  description:string;

  constructor() { }

  ngOnInit(): void {
  }

}
