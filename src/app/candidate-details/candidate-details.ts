import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router,RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CandidateService } from '../candidate-service/candidate-service';
import { Candidate } from '../model/candidate.model';

import { Header } from '../layout/header/header';
import { Sidebar } from '../layout/sidebar/sidebar';
import { Footer } from '../layout/footer/footer';

@Component({
  selector: 'app-candidate-details',
  standalone: true,

  imports: [
    CommonModule,
    RouterLink,
    Header,
    Sidebar,
    Footer
  ],

  templateUrl: './candidate-details.html',
  styleUrl: './candidate-details.css'
})
export class CandidateDetails implements OnInit {

  candidate: Candidate | null = null;

  loading = true;

  constructor(
    private route: ActivatedRoute,
    private candidateService: CandidateService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    console.log('Candidate ID:', id);

    if (!id) {
      console.error('Invalid candidate ID');
      this.loading = false;
      return;
    }

    this.candidateService.getCandidateById(id).subscribe({
      next: (data: Candidate) => {
        console.log('Candidate Details:', data);
        this.candidate = data;
        this.loading = false;
      },

      error: (error) => {
        console.error('Error loading candidate:', error);
        this.loading = false;
      }
    });
  }
  backToCandidates(): void {
    this.router.navigate(['/candidates']);
  }
}