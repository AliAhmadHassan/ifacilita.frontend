import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-tutorial',
  templateUrl: './tutorial.component.html',
  styleUrls: ['./tutorial.component.scss']
})
export class TutorialComponent implements OnInit {

  showTutorial: boolean = false;
  tutorialItens: TutorialItem[] = [];
  tutorialItem: TutorialItem = new TutorialItem();
  i:number = 0;
  count:number = 1;
  constructor() { }

  ngOnInit(): void {
    this.tutorialItens.push({title:"Cadastro", image:"assets/images/tour01.png", text:"Suspendisse risus lectus, ultricies vitae leo non, ornare porta nunc. Vestibulum eget tortor nec ante gravida ornare. Aenean accumsan mauris scelerisque, eleifend diam at, tincidunt tortor. Sed non efficitur elit, vel ultricies metus."});
    this.tutorialItens.push({title:"Notificações", image:"assets/images/tour02.png", text:"Suspendisse risus lectus, ultricies vitae leo non, ornare porta nunc. Vestibulum eget tortor nec ante gravida ornare. Aenean accumsan mauris scelerisque, eleifend diam at, tincidunt tortor. Sed non efficitur elit, vel ultricies metus."});
    this.tutorialItens.push({title:"Forma de Pagamento", image:"assets/images/tour03.png", text:"Suspendisse risus lectus, ultricies vitae leo non, ornare porta nunc. Vestibulum eget tortor nec ante gravida ornare. Aenean accumsan mauris scelerisque, eleifend diam at, tincidunt tortor. Sed non efficitur elit, vel ultricies metus."});
    this.tutorialItens.push({title:"Aceite das certidões", image:"assets/images/tour04.png", text:"Suspendisse risus lectus, ultricies vitae leo non, ornare porta nunc. Vestibulum eget tortor nec ante gravida ornare. Aenean accumsan mauris scelerisque, eleifend diam at, tincidunt tortor. Sed non efficitur elit, vel ultricies metus."});
    this.tutorialItem = this.tutorialItens[0];
    this.count = this.tutorialItens.length;
  }

  onShowModal_click(){
    this.showTutorial = true;
  }

  onCloseModal_click(){
    this.showTutorial = false;
  }

  showItem_click(i:number){
    if(i == 99)
      this.i++;
    else if(i == -1)
      this.i--;
    else 
      this.i = i;

    if(this.i > this.count -1)
      this.i = 0;
    if(this.i < 0)
      this.i = this.count - 1;

    this.tutorialItem = this.tutorialItens[this.i];
  }

  
}
 export class TutorialItem{
   title: string;
   image: string;
   text: string;
 }