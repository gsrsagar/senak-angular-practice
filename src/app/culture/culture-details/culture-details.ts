import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-culture-details',
  standalone: false,
  templateUrl: './culture-details.html',
  styleUrl: './culture-details.scss',
})
export class CultureDetails {
  @Input() public cultureName: any;
   @Output() public sendBackResponseEvent = new EventEmitter<any>();


  public sendBackResponse(event:any){
    this.sendBackResponseEvent.emit("Response from Child: Value Culture");
  }
}
