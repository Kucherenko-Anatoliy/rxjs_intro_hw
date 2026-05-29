import { HttpInterceptorFn } from '@angular/common/http';
import { delay } from 'rxjs/operators';

/** Невелика штучна затримка, щоб індикатор завантаження було видно. */
export const httpDelayInterceptor: HttpInterceptorFn = (req, next) => next(req).pipe(delay(700));
