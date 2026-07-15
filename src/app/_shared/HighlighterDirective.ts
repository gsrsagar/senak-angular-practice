import { Directive, ElementRef, Host, HostBinding, HostListener, Renderer2 } from "@angular/core";




@Directive({
    selector:'[Highligher]',
    standalone:false
})
export class AppApproveHighlighter {

    isLocked:boolean = false;
    isReleased:boolean = !this.isLocked;


    constructor(private ElementRef:ElementRef, private Renderer:Renderer2) {
        // this.ElementRef.nativeElement.style.backgroundColor = "lightblue";
        // this.ElementRef.nativeElement.style.color = "black";
    }

    ngOnInit() {
        this.Renderer.setStyle(this.ElementRef.nativeElement, 'backgroundColor', 'lightblue');
        this.Renderer.setStyle(this.ElementRef.nativeElement, 'color', 'black');
    }

    @HostListener('mouseenter') onMouseEnter() {
        this.Renderer.setStyle(this.ElementRef.nativeElement, 'backgroundColor', 'lightcoral');
    }

    @HostListener('mouseleave') onMouseLeave() {
        this.Renderer.setStyle(this.ElementRef.nativeElement, 'backgroundColor', 'lightblue');
    }

    

}