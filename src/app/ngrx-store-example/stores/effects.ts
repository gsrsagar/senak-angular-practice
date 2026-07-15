import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import * as AllActions from "./actions";
import { catchError, map, mergeMap, of, pipe } from "rxjs";
import { UserServiceStore } from "./store-service";


@Injectable({
    providedIn: 'root'
})
export class StoreEffects {

    private loadUsers$: any;


    constructor(private actions$: Actions, private userStoreService: UserServiceStore) {
 // dispatched LoadeUswer
        this.actions$ = createEffect(() => this.actions$.pipe(
            ofType(AllActions.loadUsers),
            mergeMap(() =>
                this.userStoreService.getAllUsers().pipe(
                    map((users: any) => AllActions.loadUsersSuccess({ incoming:[...users] })),
                    catchError((error) => of(AllActions.loadUsersFailure({ error: `Failed to load data : ${error.message}` })))
                )
            )
        )

        )
    }
}