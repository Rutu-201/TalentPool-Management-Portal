import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { CandidateService } from '../candidate-service/candidate-service';
import { Candidate } from '../model/candidate.model';

import { Header } from '../layout/header/header';
import { Sidebar } from '../layout/sidebar/sidebar';
import { Footer } from '../layout/footer/footer';

@Component({
  selector: 'app-edit-candidate',
  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    Header,
    Sidebar,
    Footer
  ],

  templateUrl: './edit-candidate.html',
  styleUrl: './edit-candidate.css'
})
export class EditCandidate implements OnInit {

  candidate: Candidate = {} as Candidate;

  loading = true;

  statusList: string[] = [
  'APPLIED',
  'INTERVIEW',
  'OFFERED',
  'HIRED',
  'REJECTED'
];

  candidateId!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private candidateService: CandidateService
  ) {}

  ngOnInit(): void {

    this.candidateId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    console.log('Edit Candidate ID:', this.candidateId);

    if (!this.candidateId) {
      alert('Invalid Candidate ID');
      this.router.navigate(['/candidates']);
      return;
    }

    // Load existing candidate data
    this.candidateService
      .getCandidateById(this.candidateId)
      .subscribe({

        next: (data: Candidate) => {

          console.log('Candidate loaded:', data);

          this.candidate = data;

          this.loading = false;
        },

        error: (error) => {

          console.error(
            'Error loading candidate:',
            error
          );

          alert('Failed to load candidate details.');

          this.loading = false;
        }

      });
  }


  // Update Candidate
  updateCandidate(form: NgForm): void {

    if (form.invalid) {
      return;
    }

    console.log(
      'Candidate being updated:',
      this.candidate
    );

    this.candidateService
      .updateCandidate(
        this.candidateId,
        this.candidate
      )
      .subscribe({

        next: (response) => {

          console.log(
            'Candidate updated successfully:',
            response
          );

          alert('Candidate updated successfully!');

          this.router.navigate(['/candidates']);
        },

        error: (error) => {

          console.error(
            'Error updating candidate:',
            error
          );

          alert('Failed to update candidate.');
        }

      });
  }


  cancel(): void {

    this.router.navigate(['/candidates']);

  }

}