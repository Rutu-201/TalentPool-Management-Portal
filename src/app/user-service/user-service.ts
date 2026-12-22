import { HttpClient } from '@angular/common/http';
import { Component, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-user-service',
  imports: [],
  templateUrl: './user-service.html',
  styleUrl: './user-service.css',
})

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = "http://localhost:8080/api/users";

  constructor(private http: HttpClient) { }

  register(user:any):Observable<any>{
  return this.http.post(`${this.apiUrl}/register`,user);
  }

  login(data: any) {

  return this.http.post("http://localhost:8080/api/users/login",data);
}
}
