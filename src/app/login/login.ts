import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../user-service/user-service';

@Component({
   selector: 'app-login',
  standalone: true,
  imports: [FormsModule,RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})

export class Login {

  loginData = {
    username: '',
    password: ''
  };

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  login() {

    this.userService.login(this.loginData).subscribe({
      next: (response: any) => {
       localStorage.setItem("token", response.token);

      localStorage.setItem("username", response.username);

      localStorage.setItem("role", response.role);

      alert("Login Successful");

      this.router.navigate(['/dashboard']);
      },

       error: () => {
      alert("Invalid Username or Password");
      }

    });

}
}