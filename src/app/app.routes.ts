import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.component').then(m => m.HomeComponent),
  },
  {
    path: 'check-in',
    loadComponent: () =>
      import('./pages/check-in/check-in.component').then(m => m.CheckInComponent),
  },
  {
    path: 'check-out',
    loadComponent: () =>
      import('./pages/check-out/check-out.component').then(m => m.CheckOutComponent),
  },
  { path: '**', redirectTo: '' },
];
