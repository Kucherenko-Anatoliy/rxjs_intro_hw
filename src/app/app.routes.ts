import { Routes } from '@angular/router';
import { CoursesPage } from './courses-page.component';
import { CoursesManagerPage } from './courses-manager-page.component';

export const routes: Routes = [
  { path: '', component: CoursesPage },
  { path: 'manager', component: CoursesManagerPage },
  { path: '**', redirectTo: '' },
];
