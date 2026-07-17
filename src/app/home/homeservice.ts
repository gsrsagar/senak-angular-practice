import { Injectable, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
// HttpClient- >Class - Service

@Injectable({
    providedIn: 'root' // root -> 
})
export class Homeservice { // 1 object

    private users: any[] = [
        { id: 1, name: 'Sagar', age: 28 },
        { id: 2, name: "GSR", age: 28 },
        { id: 3, name: "Senak", age: 28 }
    ];

    constructor(private httpCLient: HttpClient) {

    }

    public getUsers(): User[] {
        return this.users;
    }

    public getUsersFROMAPI(): Observable<any> {
        return this.httpCLient.get("https://fakestoreapi.com/users") as Observable<any[]>;
        //https://fakestoreapi.com/users
    }

    public getMoviesData():Observable<any>{
        return this.httpCLient.get("https://jsonfakery.com/movies/paginated");
    }


}


export interface User {
    address: {
        geolocation: { lat: string; long: string },
        city: string;
        street: string;
        number: number;
        zipcode: string;
    };
    id: number;
    email: string;
    username: string;
    password: string;
    phone: string;
    name: {
        firstname: string;
        lastname: string;
    }
}
