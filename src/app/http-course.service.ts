import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

import { HttpCourse } from './http-course.model';

/** Сервіс для отримання курсів з mock API (json-server). */
@Injectable({ providedIn: 'root' })
export class HttpCourseService {
  private readonly http = inject(HttpClient);
  private readonly url = 'http://localhost:3000/courses';

  /** GET http://localhost:3000/courses → Observable<HttpCourse[]>. */
  getCourses(): Observable<HttpCourse[]> {
    return this.http.get<HttpCourse[]>(this.url).pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    const message =
      error.status === 0
        ? 'Помилка мережі: переконайтесь, що json-server запущено на порту 3000.'
        : `Сервер повернув код ${error.status}: ${error.statusText || 'невідома помилка'}`;
    return throwError(() => new Error(message));
  }
}
