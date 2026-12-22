import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

  username = localStorage.getItem("username");
  role = localStorage.getItem("role");

  constructor(private router:Router){}

  logout(){
    localStorage.clear();
    this.router.navigate(['/login']);
  }

}