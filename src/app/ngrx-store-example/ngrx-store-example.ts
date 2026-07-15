import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { User } from '../_shared/models';
import {errorSelector, usersFeatureSelector,loadingSelector,usersSelecter} from './stores/selectors';
import { loadUsers } from './stores/actions';

@Component({
  selector: 'app-ngrx-store-example',
  standalone: false,
  templateUrl: './ngrx-store-example.html',
  styleUrl: './ngrx-store-example.scss',
})
export class NgrxStoreExample implements OnInit {

  protected users$!:Observable<any>;
  protected error$!:Observable<string |null>;
  protected loading$!:Observable<boolean>;

  constructor(private store:Store){
    this.users$ = this.store.select(usersSelecter);
    this.loading$ = this.store.select(loadingSelector);
    this.error$ = this.store.select(errorSelector);
  }

  ngOnInit(): void {
    this.store.dispatch(loadUsers());

    //1.  Dispatch laodUsers Action
    // 2. Effects  Call API and 
    // 3. loaded Action again - LoadUsersSuccess -
    //4. Calls Reduced -> LoadUsersSuccess 
    // 5. Updates state in the Reeducer
    //6 Selecter in the compoent this.users$ = this.store.select(usersSelecter);
    // will get data again
  }
}
