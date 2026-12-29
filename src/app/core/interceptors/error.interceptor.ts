import { HttpRequest, HttpHandlerFn, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../auth.service';

export function errorInterceptor(
  request: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> {
  const toastr = inject(ToastrService);
  const authService = inject(AuthService);
  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      console.log('ErrorInterceptor ejecutado', error);
      const sessionClosed = error.status === 401 && !request.url.endsWith('auth/login');
      if (sessionClosed) {
        // Varias peticiones pueden fallar a la vez: solo la primera avisa y sale.
        if (authService.isAuthenticated()) {
          authService.logout();
          toastr.info('Tu sesión se cerró. Entra de nuevo.');
        }
      } else if (error.error && error.error.message) {
        toastr.error(error.error.message, 'Error', {
          // timeOut: 3000,
          extendedTimeOut: 5000
        });
      }
      return throwError(() => error);
    })
  );
}