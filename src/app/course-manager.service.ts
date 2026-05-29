import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Course } from './course.model';

/**
 * Сховище курсів на базі BehaviorSubject.
 * Список тримається в пам'яті та оновлюється реактивно (без перезавантаження).
 */
@Injectable({ providedIn: 'root' })
export class CourseManagerService {
  // Стартові тестові дані (мінімум 3 записи)
  private readonly seed: Course[] = [
    { id: 1, title: 'Основи Angular', category: 'Frontend', duration: '20 годин' },
    { id: 2, title: 'RxJS: реактивні потоки', category: 'Frontend', duration: '12 годин' },
    { id: 3, title: 'Node.js та REST API', category: 'Backend', duration: '18 годин' },
  ];

  // Єдине джерело правди — приватний BehaviorSubject зі списком курсів
  private readonly store = new BehaviorSubject<Course[]>(this.seed);

  // Публічний потік лише для читання — компоненти підписуються на нього
  readonly courses$: Observable<Course[]> = this.store.asObservable();

  // Лічильник для генерації унікального id нового курсу
  private idCounter = this.seed.length;

  /** Поточний знімок списку. */
  private snapshot(): Course[] {
    return this.store.getValue();
  }

  /** Додає курс з унікальним id і штовхає оновлений список у BehaviorSubject. */
  addCourse(data: Omit<Course, 'id'>): void {
    const course: Course = {
      id: ++this.idCounter,
      title: data.title.trim(),
      category: data.category.trim(),
      duration: data.duration.trim(),
    };
    this.store.next([...this.snapshot(), course]);
  }

  /** Видаляє курс за id і оновлює BehaviorSubject. */
  deleteCourse(id: number): void {
    this.store.next(this.snapshot().filter((c) => c.id !== id));
  }
}
