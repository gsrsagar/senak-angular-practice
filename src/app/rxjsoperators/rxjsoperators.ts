import { Component } from '@angular/core';
import { RxjsService } from './rxjs-service';

@Component({
  selector: 'app-rxjsoperators',
  standalone: false,
  templateUrl: './rxjsoperators.html',
  styleUrls: ['./rxjsoperators.scss'],
})
export class Rxjsoperators {
  message = '';

  constructor(private rxjsService: RxjsService) {
    this.rxjsService.currentMessage$.subscribe((msg) => {
      this.message = msg;
    });
  }

  sendMessage(): void {
    this.rxjsService.changeMessage('Hello from Parent Component!');
  }
}
