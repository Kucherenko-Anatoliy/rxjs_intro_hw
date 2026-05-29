# Курси — Angular + RxJS

Застосунок із двома сторінками (навігація зверху):

1. **Пошук** (`/`) — реактивний пошук курсів за назвою.
2. **Керування** (`/manager`) — керування списком курсів через `BehaviorSubject`.

## 1. Реактивний пошук (`CoursesPage`)

Потік значень з поля вводу обробляється операторами RxJS:

```ts
searchControl.valueChanges.pipe(
  startWith(''),            // одразу показати весь список
  debounceTime(300),        // чекати паузу в наборі
  distinctUntilChanged(),   // ігнорувати повтор того самого запиту
  switchMap(term => coursesService.search(term)),  // скасувати попередній запит
)
```

- Дані через `CoursesService` як `Observable<Course[]>`; пошук лише за `title`; порожній запит → весь список.

## 2. Керування курсами через BehaviorSubject (`CoursesManagerPage`)

`course-manager.service.ts` — приватний `BehaviorSubject<Course[]>` як єдине джерело правди, публічний `courses$: Observable<Course[]>`, методи `addCourse()` / `deleteCourse()`.

- Форма створення курсу (`title`, `category`, `duration`) на Reactive Forms.
- Додавання/видалення оновлюють список **автоматично** (через `BehaviorSubject`), список рендериться через `async pipe`.
- 3 стартові курси; новому курсу присвоюється унікальний `id`.

Курс містить `id`, `title`, `category`, `duration`.

## Структура

```
src/app/
  course.model.ts                 — інтерфейс Course
  courses.service.ts              — пошук: search(): Observable<Course[]>
  courses-page.component.*         — сторінка пошуку
  course-manager.service.ts       — BehaviorSubject зі списком курсів
  courses-manager-page.component.* — сторінка керування (форма + список)
  app.routes.ts / app.*            — маршрути та навігація
```

## Запуск

```bash
npm install
npm start        # http://localhost:4200/
```

Скріншоти роботи — у каталозі `screenshots/` (`01–04` — пошук; `manager-01..03` — список / додавання / видалення).
