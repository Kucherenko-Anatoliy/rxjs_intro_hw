import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, map, startWith, switchMap } from 'rxjs/operators';

import { HttpCourseService } from './http-course.service';
import { CoursesState } from './http-course.model';

@Component({
  selector: 'app-courses-http-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncPipe],
  templateUrl: './courses-http-page.component.html',
  styleUrls: ['./courses-http-page.component.css'],
})
export class CoursesHttpPage {
  private readonly service = inject(HttpCourseService);

  // Тригер перезавантаження: кожен next() ініціює новий запит
  private readonly reload$ = new BehaviorSubject<void>(undefined);

  // Потік стану в'юхи: loading → success | error
  readonly state$: Observable<CoursesState> = this.reload$.pipe(
    switchMap(() =>
      this.service.getCourses().pipe(
        map((courses): CoursesState => ({ status: 'success', courses })),
        startWith<CoursesState>({ status: 'loading' }),
        catchError((err: Error) => of<CoursesState>({ status: 'error', message: err.message })),
      ),
    ),
  );

  reload(): void {
    this.reload$.next();
  }
}
