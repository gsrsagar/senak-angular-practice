import { HttpClient } from '@angular/common/http';
import { Injectable, OnInit, Service } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
    providedIn:'root'
})
export class ReactformsService  implements OnInit{


    constructor(private http:HttpClient){}

    ngOnInit(): void {
        
    }

    public url ="http://localhost:5000/api/users";


    public addUser(user:any):Observable<any>{
        return this.http.post(this.url,user);
    }
}
