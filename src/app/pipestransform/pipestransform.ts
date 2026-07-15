import { Component, OnInit } from '@angular/core';
import { PipeService } from './pipe.service';
import { Observable, of } from 'rxjs';

@Component({
  selector: 'app-pipestransform',
  standalone: false,
  templateUrl: './pipestransform.html',
  styleUrl: './pipestransform.scss',
})
export class Pipestransform  implements OnInit{
  protected date:Date =  new Date();

  protected amount:number = 2.3;

  protected name:string = "Sagar Reddy";

  protected data$:Observable<any> = of(null);

  constructor(private pipeService:PipeService){

  }

  ngOnInit(): void {
    this.data$ = this.pipeService.getUserFakeAPI();
  }
}
