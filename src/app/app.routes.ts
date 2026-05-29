import { Routes } from '@angular/router';
import { CoursesPage } from './courses-page.component';

export const routes: Routes = [
  { path: '', component: CoursesPage },
  { path: '**', redirectTo: '' },
];
