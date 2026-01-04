import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-field-help',
  templateUrl: './field-help.component.html',
  styleUrls: ['./field-help.component.scss']
})
export class FieldHelpComponent implements OnInit {

  @Input()
  description:string;

  @Input()
  placement:string = "right";
  
  constructor() { }

  ngOnInit(): void {
  }

}
