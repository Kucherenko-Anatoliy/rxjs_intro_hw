import { Routes } from '@angular/router';
import { CoursesPage } from './courses-page.component';
import { CoursesManagerPage } from './courses-manager-page.component';
import { CoursesFilterPage } from './courses-filter-page.component';

export const routes: Routes = [
  { path: '', component: CoursesPage },
  { path: 'filter', component: CoursesFilterPage },
  { path: 'manager', component: CoursesManagerPage },
  { path: '**', redirectTo: '' },
];
