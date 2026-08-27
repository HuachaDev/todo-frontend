import { Injectable, inject } from '@angular/core';
import { Observable, tap } from 'rxjs';

import { AuthRepositoryPort } from '../../domain/ports/auth-repository.port';
import { AuthSession, LoginPayload, RegisterPayload } from '../../domain/models/user.model';
import { TokenStorageService } from '../../../../core/services/token-storage.service';
import { AuthStore } from '../state/auth.store';


@Injectable({ providedIn: 'root' })
export class AuthUseCases {

  private readonly repository = inject(AuthRepositoryPort);
  private readonly tokenStorage = inject(TokenStorageService);
  private readonly authStore = inject(AuthStore);


  register(payload: RegisterPayload): Observable<void> {
    return this.repository.register(payload);
  }

  login(payload: LoginPayload): Observable<AuthSession> {
    return this.repository.login(payload).pipe(tap((session) => this.persist(session)));
  }


  logout(): Observable<void> {
    return this.repository.logout().pipe(
      tap({
        complete: () => this.clearLocalSession(),
        error: () => this.clearLocalSession(),
      }),
    );
  }

  private persist(session: AuthSession): void {
    this.tokenStorage.save(session.accessToken, session.expiresAt, session.user);
    this.authStore.setUser(session.user);
  }

  private clearLocalSession(): void {
    this.tokenStorage.clear();
    this.authStore.clear();
  }
}
