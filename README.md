# Реактивний пошук курсів — Angular + RxJS

Сторінка `CoursesPage` зі списком курсів і полем пошуку. Пошук реактивний: введення тексту через невелику затримку автоматично оновлює список (без перезавантаження сторінки).

## RxJS

Потік значень з поля вводу обробляється операторами:

```ts
searchControl.valueChanges.pipe(
  startWith(''),            // одразу показати весь список
  debounceTime(300),        // чекати паузу в наборі
  distinctUntilChanged(),   // ігнорувати повтор того самого запиту
  switchMap(term => coursesService.search(term)),  // скасувати попередній запит
)
```

- Дані отримуються через `CoursesService` як `Observable<Course[]>`.
- Пошук виконується **тільки за полем `title`** (без урахування регістру).
- Порожній запит → показується весь список.
- ≥5 курсів у тестових даних; курс містить `id`, `title`, `category`, `duration`.

## Структура

```
src/app/
  course.model.ts            — інтерфейс Course
  courses.service.ts         — тестові дані + search(): Observable<Course[]>
  courses-page.component.*    — сторінка CoursesPage (поле пошуку + список)
  app.routes.ts              — '' → CoursesPage
```

## Запуск

```bash
npm install
npm start        # http://localhost:4200/
```

Скріншоти роботи — у каталозі `screenshots/`.
