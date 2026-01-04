import { 
    Directive, 
    ElementRef, 
    Renderer2, 
    OnInit,
    HostListener,
    HostBinding,
    Input } from '@angular/core';
  
  @Directive({
    selector: '[appHighlightOnHover]'
  })
  export class HighlightOnHoverDirective {
  
    constructor(
      private elementRef:ElementRef, 
      private renderer:Renderer2) { }
      
      ngOnInit(){
        //this.color = "blue";
      }
  
  
      @Input() defaultColor;
      @Input() highlight: string= 'lime';
  
      /* @HostBinding('style.color') color:string = "blue"; */
  
  
      @HostListener('mouseenter') mouseover(){
        let top: number = this.elementRef.nativeElement.offsetTop;
        let left: number = this.elementRef.nativeElement.offsetLeft;
        let width: number = this.elementRef.nativeElement.offsetWidth;
        
        const div = this.renderer.createElement('div');
        this.renderer.setStyle(div, "padding", "30px");
        this.renderer.setStyle(div, "position", "absolute");
        this.renderer.setStyle(div, "left", left + "px");
        this.renderer.setStyle(div, "top", top + "px");
        this.renderer.setStyle(div, 'background-color', 'white');
        this.renderer.setStyle(div, "width", width + "px");
        
        this.renderer.setStyle(div, "z-index", "9998");
        this.renderer.setStyle(div, "border-radius", "15px");
        this.renderer.setStyle(div, "box-shadow", "0px 1px 10px #00000029");

        this.renderer.setProperty(div, "id", "beneficiosPopUp");
        
        this.renderer.setProperty(div, "innerHTML", this.elementRef.nativeElement.innerHTML.replace("restante", ""))


         this.renderer.appendChild(this.elementRef.nativeElement, div);
        this.renderer.listen(div, "mouseleave", event =>{
            this.renderer.removeChild(document.body, document.getElementById("beneficiosPopUp"));
        });
 
      }
  
  }