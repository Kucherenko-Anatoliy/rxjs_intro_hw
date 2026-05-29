import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { combineLatest, Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';

import { Course } from './course.model';
import { CoursesService } from './courses.service';

// Модель в'юхи фільтра: відфільтрований список + список категорій + загальна кількість
interface FilterVm {
  courses: Course[];
  categories: string[];
  total: number;
}

const ALL = 'all';

@Component({
  selector: 'app-courses-filter-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, AsyncPipe],
  templateUrl: './courses-filter-page.component.html',
  styleUrls: ['./courses-filter-page.component.css'],
})
export class CoursesFilterPage {
  private readonly coursesService = inject(CoursesService);

  // Окремі потоки значень: текст пошуку та обрана категорія
  readonly titleControl = new FormControl('', { nonNullable: true });
  readonly categoryControl = new FormControl(ALL, { nonNullable: true });

  // Потоки FormControl'ів з початковими значеннями, щоб combineLatest спрацював одразу
  private readonly title$ = this.titleControl.valueChanges.pipe(startWith(''));
  private readonly category$ = this.categoryControl.valueChanges.pipe(startWith(ALL));

  // Дані з сервісу як Observable
  private readonly courses$ = this.coursesService.getAll();

  // combineLatest об'єднує три потоки: пошук, категорія, список курсів
  readonly vm$: Observable<FilterVm> = combineLatest([
    this.title$,
    this.category$,
    this.courses$,
  ]).pipe(
    map(([term, category, courses]) => {
      const q = term.trim().toLowerCase();
      const filtered = courses
        // пошук лише за title
        .filter((c) => !q || c.title.toLowerCase().includes(q))
        // фільтр за категорією через select
        .filter((c) => category === ALL || c.category === category);

      return {
        courses: filtered,
        categories: [...new Set(courses.map((c) => c.category))].sort(),
        total: courses.length,
      } satisfies FilterVm;
    }),
  );

  clearFilters(): void {
    this.titleControl.setValue('');
    this.categoryControl.setValue(ALL);
  }

  get isFiltered(): boolean {
    return this.titleControl.value !== '' || this.categoryControl.value !== ALL;
  }
}
