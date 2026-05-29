import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { CourseManagerService } from './course-manager.service';

@Component({
  selector: 'app-courses-manager-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, AsyncPipe],
  templateUrl: './courses-manager-page.component.html',
  styleUrls: ['./courses-manager-page.component.css'],
})
export class CoursesManagerPage {
  private readonly manager = inject(CourseManagerService);
  private readonly fb = inject(FormBuilder);

  // Список курсів отримуємо як Observable (за ним стоїть BehaviorSubject)
  readonly courses$ = this.manager.courses$;

  // Форма створення нового курсу: title / category / duration
  readonly form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    category: ['', Validators.required],
    duration: ['', Validators.required],
  });

  addCourse(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.manager.addCourse(this.form.getRawValue());
    this.form.reset();
  }

  removeCourse(id: number): void {
    this.manager.deleteCourse(id);
  }
}
