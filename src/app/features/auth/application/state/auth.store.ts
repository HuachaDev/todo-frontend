import { Injectable, computed, inject, signal } from '@angular/core';
import { User } from '../../domain/models/user.model';
import { TokenStorageService } from '../../../../core/services/token-storage.service';


@Injectable({ providedIn: 'root' })
export class AuthStore {
  private readonly tokenStorage = inject(TokenStorageService);

  private readonly _user = signal<User | null>(this.tokenStorage.getUser());

  readonly user = this._user.asReadonly();

 
  readonly isAuthenticated = computed(
    () => !!this.tokenStorage.getToken() && !!this._user(),
  );

  setUser(user: User): void {
    this._user.set(user);
  }

  clear(): void {
    this._user.set(null);
  }
}
