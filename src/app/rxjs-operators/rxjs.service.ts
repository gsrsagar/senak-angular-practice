import { Injectable } from "@angular/core";
import { BehaviorSubject, Subject } from "rxjs";



@Injectable({
    providedIn:'any'
})
export class RxjsService {

    private nameSubj = new BehaviorSubject<string>("Sagar");
    public nameObs$ = this.nameSubj.asObservable();
    



    public updateNameSub(value:string){
        this.nameSubj.next(value);
    }

}