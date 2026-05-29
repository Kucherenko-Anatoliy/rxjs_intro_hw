/** Курс, який приходить з API (тривалість у годинах — число). */
export interface HttpCourse {
  id: number;
  title: string;
  category: string;
  duration: number;
}

/** Стан в'юхи: завантаження / успіх / помилка (discriminated union). */
export type CoursesState =
  | { status: 'loading' }
  | { status: 'success'; courses: HttpCourse[] }
  | { status: 'error'; message: string };
