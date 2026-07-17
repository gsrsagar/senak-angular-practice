import { ChangeDetectionStrategy, ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { RxjsService } from '../rxjs.service';

@Component({
  selector: 'app-rxjs-child',
  standalone: false,
  templateUrl: './rxjs-child.html',
  styleUrl: './rxjs-child.scss',
  changeDetection:ChangeDetectionStrategy.OnPush
})
export class RxjsChild implements OnInit, OnChanges {

    @Input("input") public dataINput="";
    public nameInputFromChild ='';
    @Output() emitedValue = new EventEmitter<string>();

  public data ="";
  public data1 ="";
  public data2 ="";
  public data3 ="";
  public data4 ="";

  public data5 ="";

  //Promise vs Obserable vs Subject

  constructor(private rxjsService:RxjsService, private cfr:ChangeDetectorRef){

  }
  ngOnInit(): void {
      this.rxjsService.nameObs$.subscribe((data)=>{
        this.data = data;
        this.cfr.detectChanges();
      });
        this.rxjsService.nameObs$.subscribe((data)=>{
        this.data1 = data;
        this.cfr.detectChanges();
      });
        this.rxjsService.nameObs$.subscribe((data)=>{
        this.data2 = data;
        this.cfr.detectChanges();
      });
        this.rxjsService.nameObs$.subscribe((data)=>{
        this.data3 = data;
        this.cfr.detectChanges();
      });
        this.rxjsService.nameObs$.subscribe((data)=>{
        this.data4 = data;
        this.cfr.detectChanges();
      });
        this.rxjsService.nameObs$.subscribe((data)=>{
        this.data5 = data;
        this.cfr.detectChanges();
      })
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes)
  }
  updateName(){
    this.emitedValue.emit(this.nameInputFromChild);
  }

}
