import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'doctores', pathMatch: 'full' },
  {
    path: 'doctores',
    loadComponent: () => import('./doctors/doctors-list.component').then(m => m.DoctorsListComponent)
  },
  {
    path: 'doctores/nuevo',
    loadComponent: () => import('./doctors/doctor-form.component').then(m => m.DoctorFormComponent)
  },
  {
    path: 'doctores/:id/editar',
    loadComponent: () => import('./doctors/doctor-form.component').then(m => m.DoctorFormComponent)
  },
  { path: '**', redirectTo: 'doctores' }
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes)
  ]
};
