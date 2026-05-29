# Курси — Angular + RxJS

Застосунок із чотирма сторінками (навігація зверху):

1. **Пошук** (`/`) — реактивний пошук курсів за назвою.
2. **Фільтр** (`/filter`) — комбінований фільтр (назва + категорія) через `combineLatest`.
3. **Керування** (`/manager`) — керування списком курсів через `BehaviorSubject`.
4. **HTTP** (`/http`) — завантаження курсів з mock API (json-server) через `HttpClient`.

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

## 2. Комбінований фільтр (`CoursesFilterPage`)

Окремі потоки тексту пошуку та обраної категорії об'єднуються через `combineLatest` зі списком курсів із сервісу:

```ts
combineLatest([title$, category$, coursesService.getAll()]).pipe(
  map(([term, category, courses]) =>
    courses
      .filter(c => !term || c.title.toLowerCase().includes(term.toLowerCase())) // лише за title
      .filter(c => category === 'all' || c.category === category)),             // select категорії
)
```

- Працюють разом: за назвою, за категорією, або одночасно; порожні фільтри → весь список.
- ≥6 курсів і ≥3 категорії (Frontend, Backend, Programming, DevOps). Фільтр за категорією — через `<select>`.

## 4. Завантаження через HTTP (`CoursesHttpPage`)

`http-course.service.ts` робить `GET http://localhost:3000/courses` через `HttpClient` і повертає `Observable<HttpCourse[]>`. Стан в'юхи — discriminated union `CoursesState`: `loading` / `success` / `error` (з кнопкою повтору). Штучна затримка 700мс (інтерсептор) робить індикатор завантаження видимим.

Mock API — `server/db.json`. Запуск:

```bash
npm run json-server   # GET http://localhost:3000/courses
```

## 3. Керування курсами через BehaviorSubject (`CoursesManagerPage`)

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

Скріншоти роботи — у каталозі `screenshots/`: `01–04` — пошук; `filter-01..04` — повний список / за назвою / за категорією / комбіновано; `manager-01..03` — список / додавання / видалення; `http-01..03` — завантаження / успіх / помилка.
