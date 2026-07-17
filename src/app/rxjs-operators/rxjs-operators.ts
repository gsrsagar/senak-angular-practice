import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { Subject } from 'rxjs';
import { RxjsService } from './rxjs.service';

@Component({
  selector: 'app-rxjs-operators',
  standalone: false,
  templateUrl: './rxjs-operators.html',
  styleUrl: './rxjs-operators.scss',
})
export class RxjsOperators {
  public name = '';
  public emitedFromChildValue='';



  constructor(private rxjsService: RxjsService, private cfr:ChangeDetectorRef) {

  }

  updateName() {
    this.rxjsService.updateNameSub(this.name);
  }


  emitedFromChild(value:string){
      this.emitedFromChildValue = value;
      this.cfr.detectChanges();
  }
}
