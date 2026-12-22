import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../user-service/user-service';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './registration.html',
  styleUrl: './registration.css',
})
export class Registration {

  user = {
    firstName: '',
    lastName: '',
    email: '',
    mobileNumber: '',
    username: '',
    password: '',
    confirmPassword: '',
    gender: '',
    dateOfBirth: '',
    role: ''
  };

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  register() {

    // Password Validation
    if (this.user.password !== this.user.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    this.userService.register(this.user).subscribe({

      next: (response) => {

        console.log(response);

        alert("Registration Successful");

        // Clear Form
        this.user = {
          firstName: '',
          lastName: '',
          email: '',
          mobileNumber: '',
          username: '',
          password: '',
          confirmPassword: '',
          gender: '',
          dateOfBirth: '',
          role: ''
        };

        // Redirect to Login Page
        this.router.navigate(['/login']);

      },

      error: (err) => {

        console.error(err);

        alert(
          "Status : " + err.status +
          "\nMessage : " + (err.error?.message || "Registration Failed")
        );

      }

    });

  }

}