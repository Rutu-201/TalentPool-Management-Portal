import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Registration } from './registration/registration';
import { Dashboard } from './dashboard/dashboard';
import { authGuard } from './auth/auth-guard';
import { CandidateComponent } from './candidate/candidate';
import { CandidateDetails } from './candidate-details/candidate-details';
import { AddCandidate } from './add-candidate/add-candidate';
import { EditCandidate } from './edit-candidate/edit-candidate';

export const routes: Routes = [
   { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'register', component: Registration },
  { path: 'login', component: Login },
  { path: 'dashboard', component: Dashboard},
  {path:'dashboard',component:Dashboard,canActivate:[authGuard]},
  {path: 'candidates',component: CandidateComponent},
  {path: 'candidate-details/:id',component: CandidateDetails},
  { path: 'add-candidate',component: AddCandidate},
  {path: 'edit-candidate/:id',component: EditCandidate}
];