import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { Observable } from 'rxjs';
import { debounceTime, distinctUntilChanged, map, startWith, switchMap } from 'rxjs/operators';

import { Course } from './course.model';
import { CoursesService } from './courses.service';

// Модель в'юхи: список курсів + ознака завантаження
interface CoursesVm {
  loading: boolean;
  courses: Course[];
}

@Component({
  selector: 'app-courses-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, AsyncPipe],
  templateUrl: './courses-page.component.html',
  styleUrls: ['./courses-page.component.css'],
})
export class CoursesPage {
  private readonly coursesService = inject(CoursesService);

  // Поле пошуку
  readonly searchControl = new FormControl('', { nonNullable: true });

  // Реактивний потік: ввід → debounce → distinct → switchMap до сервісу
  readonly vm$: Observable<CoursesVm> = this.searchControl.valueChanges.pipe(
    startWith(''),                 // одразу завантажуємо весь список
    debounceTime(300),             // чекаємо паузу в наборі тексту
    distinctUntilChanged(),        // ігноруємо повтор того самого запиту
    switchMap((term) =>
      // switchMap скасовує попередній запит, якщо ввід змінився
      this.coursesService.search(term).pipe(
        map((courses): CoursesVm => ({ loading: false, courses })),
        startWith<CoursesVm>({ loading: true, courses: [] }),
      ),
    ),
  );
}
