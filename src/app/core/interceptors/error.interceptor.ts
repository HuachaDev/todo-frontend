import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

import { TokenStorageService } from '../services/token-storage.service';
import { NotificationService } from '../../shared/ui/snackbar/notification.service';


export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const tokenStorage = inject(TokenStorageService);
  const notifications = inject(NotificationService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        tokenStorage.clear();
        router.navigate(['/login']);
        notifications.error('Tu sesión expiró. Inicia sesión de nuevo.');
      } else if (error.status === 0) {
        notifications.error('No se pudo conectar con el servidor.');
      } else {
        const message = extractMessage(error);
        notifications.error(message);
      }
      return throwError(() => error);
    }),
  );
};

function extractMessage(error: HttpErrorResponse): string {
  const body = error.error;
  if (body?.message) return body.message as string;
  if (body?.errors) {
    const first = Object.values(body.errors as Record<string, string[]>)[0];
    if (Array.isArray(first) && first.length) return first[0];
  }
  return 'Ocurrió un error inesperado. Intenta de nuevo.';
}
