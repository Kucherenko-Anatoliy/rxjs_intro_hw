import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Course } from './course.model';

/**
 * Сервіс із тестовими курсами. Дані віддаються як Observable.
 * Невелика затримка імітує асинхронне джерело (напр. HTTP),
 * завдяки чому в компоненті доречний switchMap.
 */
@Injectable({ providedIn: 'root' })
export class CoursesService {
  // Мінімум 5 курсів у тестових даних
  private readonly courses: Course[] = [
    { id: 1, title: 'Основи Angular', category: 'Frontend', duration: '20 годин' },
    { id: 2, title: 'RxJS: реактивні потоки', category: 'Frontend', duration: '12 годин' },
    { id: 3, title: 'TypeScript поглиблено', category: 'Programming', duration: '15 годин' },
    { id: 4, title: 'Node.js та REST API', category: 'Backend', duration: '18 годин' },
    { id: 5, title: 'Docker для розробників', category: 'DevOps', duration: '10 годин' },
    { id: 6, title: 'Angular: патерни та продуктивність', category: 'Frontend', duration: '14 годин' },
  ];

  /** Повертає весь список курсів як Observable. */
  getAll(): Observable<Course[]> {
    return of(this.courses).pipe(delay(200));
  }

  /** Пошук курсів за назвою (title). Порожній запит → весь список. */
  search(term: string): Observable<Course[]> {
    const q = term.trim().toLowerCase();
    const result = q
      ? this.courses.filter((c) => c.title.toLowerCase().includes(q))
      : this.courses;

    return of(result).pipe(delay(350));
  }
}
