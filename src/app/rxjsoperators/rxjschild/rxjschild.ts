import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { RxjsService } from '../rxjs-service';

@Component({
  selector: 'app-rxjschild',
  standalone: false,
  templateUrl: './rxjschild.html',
  styleUrls: ['./rxjschild.scss'],
})
export class Rxjschild implements OnInit {
  message = '';

  constructor(private rxjsService: RxjsService, private cfr:ChangeDetectorRef) {

  }

  ngOnInit(): void {
    this.rxjsService.currentMessage$.subscribe((msg) => {
      this.message = msg;
      this.cfr.detectChanges();
    });

    
  }

}
