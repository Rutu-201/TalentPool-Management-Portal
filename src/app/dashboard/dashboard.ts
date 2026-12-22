import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { CandidateService } from '../candidate-service/candidate-service';
import { Candidate } from '../model/candidate.model';

import { Header } from '../layout/header/header';
import { Sidebar } from '../layout/sidebar/sidebar';
import { Footer } from '../layout/footer/footer';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    Header,
    Sidebar,
    Footer
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  candidates: Candidate[] = [];

  totalCandidates = 0;
  appliedCandidates = 0;
  interviewCandidates = 0;
  offeredCandidates = 0;
  hiredCandidates = 0;

  recentCandidates: Candidate[] = [];

  constructor(
    private candidateService: CandidateService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {

    this.candidateService.getAllCandidates().subscribe({

      next: (data: Candidate[]) => {

        console.log('Dashboard Candidates:', data);

        this.candidates = data;

        this.totalCandidates = data.length;

        this.appliedCandidates = data.filter(
          candidate => candidate.status?.toUpperCase() === 'APPLIED'
        ).length;

        this.interviewCandidates = data.filter(
          candidate => candidate.status?.toUpperCase() === 'INTERVIEW'
        ).length;

        this.offeredCandidates = data.filter(
          candidate => candidate.status?.toUpperCase() === 'OFFERED'
        ).length;

        this.hiredCandidates = data.filter(
          candidate => candidate.status?.toUpperCase() === 'HIRED'
        ).length;

        // Show latest 5 candidates
      this.recentCandidates = [...data]
  .sort((a, b) => (b.id ?? 0) - (a.id ?? 0))
  .slice(0, 5);
      },
      error: (error:any) => {
        console.error('Error loading dashboard:', error);
      }

    });

  }
}