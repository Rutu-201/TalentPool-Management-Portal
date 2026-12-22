import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Candidate } from '../model/candidate.model';


@Injectable({
  providedIn: 'root'
})
export class CandidateService {

  private apiUrl = 'http://localhost:8080/api/candidates';

  constructor(private http: HttpClient) {}

  // Add Candidate
  addCandidate(candidate: Candidate): Observable<Candidate> {
  return this.http.post<Candidate>(
    this.apiUrl,
    candidate
  );
}

  // Get All Candidates
  getAllCandidates(): Observable<Candidate[]> {
    return this.http.get<Candidate[]>(this.apiUrl);
  }

  // Get Candidate By ID
  getCandidateById(id: number): Observable<Candidate> {
    return this.http.get<Candidate>(`${this.apiUrl}/${id}`);
  }

  // Update Candidate
  updateCandidate(id: number, candidate: Candidate): Observable<Candidate> {
    return this.http.put<Candidate>(`${this.apiUrl}/${id}`, candidate);
  }

  deleteCandidate(id: number): Observable<string> {

  return this.http.delete(
    `${this.apiUrl}/${id}`,
    {
      responseType: 'text'
    }
  );
}
}