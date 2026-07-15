import { ChangeDetectionStrategy, Component, OnChanges, OnDestroy, OnInit, SimpleChanges } from "@angular/core";
import { Homeservice, User } from "./homeservice";
import { Observable, Subscription } from "rxjs";



@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrl: './home.component.scss',
    standalone: false,
    changeDetection: ChangeDetectionStrategy.Default
})
export class HomeComponent implements OnInit, OnDestroy {

    public users!: Observable<any[]>;
    private subs: Subscription[] = [];
    constructor(private homeService: Homeservice) {

    }
    ngOnDestroy(): void {
        this.subs.forEach(x => x.unsubscribe());
    }
    // Promises-> .then(x=>console.log(x))
    //Observables -> .subscribe -> 

    ngOnInit(): void {
        // this.users = this.homeService.getUsersFROMAPI(); // 
        this.subs.push(
            this.homeService.getUsersFROMAPI().subscribe(x => {
                console.log(x)
            })
        );

        this.subs.push(
            this.homeService.getUsersFROMAPI().subscribe(x => {
            console.log(x)
            })
        )

        this.users = this.homeService.getUsersFROMAPI();
        //console.log(this.users);
    }



}