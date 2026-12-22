import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';

import { CandidateService } from '../candidate-service/candidate-service';
import { Candidate } from '../model/candidate.model';

import { Header } from '../layout/header/header';
import { Sidebar } from '../layout/sidebar/sidebar';
import { Footer } from '../layout/footer/footer';

@Component({
  selector: 'app-add-candidate',
  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    Header,
    Sidebar,
    Footer
  ],

  templateUrl: './add-candidate.html',
  styleUrl: './add-candidate.css'
})
export class AddCandidate {

  candidate: Candidate = {

    firstName: '',
    lastName: '',
    email: '',
    mobileNumber: '',
    gender: '',
    dateOfBirth: '',
    qualification: '',
    experience: '',
    skills: '',
    location: '',
    currentCompany: '',
    expectedSalary: '',
    noticePeriod: '',
    status: 'APPLIED',
    resumePath: '',
    createdAt: '',
    updatedAt: ''
  };


  constructor(
    private candidateService: CandidateService,
    private router: Router
  ) {}


  addCandidate(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    console.log('Candidate being submitted:', this.candidate);

    this.candidateService.addCandidate(this.candidate).subscribe({
    next: (response) => {
    console.log('Candidate added successfully:', response);
    alert('Candidate added successfully');
    this.router.navigate(['/candidates']);
  },

  error: (error) => {
    console.error('Error adding candidate:', error);
    alert('Failed to add candidate. Please try again.');
  }
});
  }

  backToCandidates(): void {
    this.router.navigate(['/candidates']);
  }

}