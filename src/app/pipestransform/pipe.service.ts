import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";



@Injectable({providedIn:'root'})
export class PipeService {


    constructor(private http:HttpClient){

    }


    getUserFakeAPI():Observable<any>{
        return this.http.get("https://fakestoreapi.com/users");
    }
}