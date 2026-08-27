import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

import { routes } from './app.routes';
import { jwtInterceptor } from './core/interceptors/jwt.interceptor';
import { errorInterceptor } from './core/interceptors/error.interceptor';

import { AuthRepositoryPort } from './features/auth/domain/ports/auth-repository.port';
import { AuthHttpRepository } from './features/auth/infrastructure/http/auth-http.repository';
import { TaskRepositoryPort } from './features/tasks/domain/ports/task-repository.port';
import { TaskHttpRepository } from './features/tasks/infrastructure/http/task-http.repository';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(routes, withComponentInputBinding()),
    provideAnimationsAsync(),
    provideHttpClient(
      withInterceptors([jwtInterceptor, errorInterceptor]),
    ),
    { provide: AuthRepositoryPort, useClass: AuthHttpRepository },
    { provide: TaskRepositoryPort, useClass: TaskHttpRepository },
  ],
};
