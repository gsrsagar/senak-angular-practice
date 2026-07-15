import { HttpClient } from '@angular/common/http';
import { Injectable, OnInit, Service } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class Tempservice {

    private url = "http://localhost:5000/api/users";
    // //http://localhost:5000/api/users/12

    constructor(private http: HttpClient) {

    }

    public getAllUsers(): Observable<any> {
        return this.http.get(this.url) as Observable<any>;
    }

    public getUserById(id: number): Observable<any> {
        return this.http.get(`${this.url}/${id}`) as Observable<any>;
    }
    public createUser(body: User): Observable<any> {
        return this.http.post(this.url, body) as Observable<any>;
    }

    public updateUser(body: User, id: number): Observable<any> {
        return this.http.put(`${this.url}/${id}`, body) as Observable<any>;
    }

    public deleteUser(id: number): Observable<any> {
        return this.http.delete(`${this.url}/${id}`) as Observable<any>;
    }


}


export interface User {
    username: string;
    id?:number;
    emailid: string;
    age: number;
    role: string;
}
/**
 * 
 * {
  "username": "gsrsagar",
  "emailid": "gsrsagar@gmail.com",
  "age": 28,
  "role": "USER"
}
 * 
 * 
 */