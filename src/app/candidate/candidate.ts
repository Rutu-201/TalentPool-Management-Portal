import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { CandidateService } from '../candidate-service/candidate-service';
import { Candidate } from '../model/candidate.model';

import { Header } from '../layout/header/header';
import { Sidebar } from '../layout/sidebar/sidebar';
import { Footer } from '../layout/footer/footer';

@Component({
  selector: 'app-candidate',
  standalone: true,

  imports: [CommonModule,FormsModule,RouterLink, Header, Sidebar,Footer],

  templateUrl: './candidate.html',
  styleUrl: './candidate.css'
})
export class CandidateComponent implements OnInit {

  candidates: Candidate[] = [];

   filteredCandidates: Candidate[] = [];

  searchText: string = '';

  selectedStatus: string = 'ALL';

  constructor(
    private candidateService: CandidateService
  ) {}

  ngOnInit(): void {
    this.loadCandidates();
  }

  loadCandidates(): void {

    this.candidateService.getAllCandidates().subscribe({
      next: (data: Candidate[]) => {
        console.log('Candidates:', data);
        this.candidates = data;
        this.filteredCandidates = data;
        this.filterCandidates();
      },

      error: (error) => {
        console.error('Error loading candidates:', error);
      }
    });

  }
   
   filterCandidates(): void {

  const search = this.searchText.trim().toLowerCase();

  this.filteredCandidates = this.candidates.filter(candidate => {

    const fullName =
      `${candidate.firstName || ''} ${candidate.lastName || ''}`
        .toLowerCase();

    const matchesSearch =
      !search ||
      fullName.includes(search) ||
      candidate.email?.toLowerCase().includes(search);

    const matchesStatus =
      this.selectedStatus === 'ALL' ||
      candidate.status?.toUpperCase() ===
      this.selectedStatus.toUpperCase();
    return matchesSearch && matchesStatus;
  });
}

  onSearch(): void {

    this.filterCandidates();

  }

  onStatusChange(): void {

    this.filterCandidates();

  }

  deleteCandidate(id: number): void {
  console.log('Deleting candidate with ID:', id);
  if (!confirm('Are you sure you want to delete this candidate?')) {
    return;
  }

  this.candidateService.deleteCandidate(id).subscribe({

    next: () => {

      console.log('Candidate deleted successfully');

      // Remove candidate immediately from main array
      this.candidates = this.candidates.filter(
        candidate => candidate.id !== id
      );

      // Remove candidate immediately from filtered array
      this.filteredCandidates = this.filteredCandidates.filter(
        candidate => candidate.id !== id
      );

      alert('Candidate deleted successfully');
    },

    error: (error) => {

      console.error('Delete failed:', error);

      alert('Failed to delete candidate');
    }

  });

}
}