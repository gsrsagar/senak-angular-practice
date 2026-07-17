import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit } from "@angular/core";
import { Homeservice, User } from "./homeservice";
import { Observable, of, from, Subscription, forkJoin, lastValueFrom, firstValueFrom } from "rxjs";
import { concatMap, delay } from "rxjs/operators";



@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrl: './home.component.scss',
    standalone: false,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent implements OnInit, OnDestroy {

    public users!: Observable<any[]>;
    private subs: Subscription[] = [];
    public data: any[] = []
    public obs$ = from(["Sagar", "Suloch", "Sukesh", "Sups", "Sameer"]).pipe(
        concatMap(
            (item) => of(item).pipe(
                delay(1000)
            )

        )
    );

    public names$ = of("Sagar", "Sunil", "Srikanth");

    public nextData = '';
    public moviesData$!: Observable<any>;
    public usersData$!: Observable<any>;

    public lastValue = '';
    public firstValue = '';


    // Parallel API Calls

    constructor(private homeService: Homeservice, private cfr: ChangeDetectorRef) {

    }
    ngOnDestroy(): void {
        this.subs.forEach(x => x.unsubscribe());
    }
    // Promises-> .then(x=>console.log(x))
    //Observables -> .subscribe -> 


    apisALl() {
        // return forkJoin([
        //     this.homeService.getMoviesData(),
        //     this.homeService.getUsersFROMAPI()
        // ])
        const data1 = this.homeService.getMoviesData();
        const data2 = this.homeService.getUsersFROMAPI();
        return forkJoin({
            data1, data2
        })
    }
      // SwitchMap -> 
    // api call => SearchTerm ="Sagar" -SwitchMap - cancel
    // api call => "sagar1"; ->cancel
    async calls() {
        this.lastValue = await lastValueFrom(this.names$);
        firstValueFrom(this.names$).then(data => {
            this.firstValue = data;
            this.cfr.detectChanges();
        });
        this.cfr.detectChanges();
    }
    ngOnInit(): void {
        this.calls();

        this.apisALl().subscribe((x: any) => {
            this.usersData$ = x['data1'];
            this.moviesData$ = x['data2'].data;
            this.cfr.detectChanges();
        });

        // this.users = this.homeService.getUsersFROMAPI(); // 
        this.homeService.getUsersFROMAPI().subscribe(x => {
            console.log(x);
            this.data = x;
            this.cfr.detectChanges();
        });

        this.obs$.subscribe({
            next: (x) => {
                this.nextData = x;
                console.log(this.nextData);
                this.cfr.detectChanges();
            },
            complete: () => {
                console.log("Completed")
            }, error: (err) => {
                console.log(err);
            }

        });
        //  this.cfr.detectChanges();
        //console.log(this.users);
    }



}