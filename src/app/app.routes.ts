import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'keshet-redemption', loadComponent: () => import('./pages/keshet-redemption/keshet-redemption.component').then(m => m.KeshetRedemptionComponent) },
  { path: 'loan-simulator', loadComponent: () => import('./pages/loan-simulator/loan-simulator.component').then(m => m.LoanSimulatorComponent) },
  { path: 'chat', redirectTo: 'keshet-redemption', pathMatch: 'full' },
];
