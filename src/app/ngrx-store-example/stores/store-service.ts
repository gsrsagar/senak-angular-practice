import { HttpClient } from "@angular/common/http";
import { Injectable, OnInit } from "@angular/core";


@Injectable({
    providedIn:'root'
})
export class UserServiceStore implements OnInit{

  private url="https://jsonplaceholder.typicode.com/todos/";

    constructor(private http:HttpClient){

    }
    ngOnInit(): void {
        return;
    }

    getAllUsers(){
        return this.http.get(this.url);
    }

    getById(id:number){
        return this.http.get(`${this.url}/${id}`)
    }


}