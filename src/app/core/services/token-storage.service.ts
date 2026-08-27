import { Injectable, signal } from '@angular/core';
import { User } from '../../features/auth/domain/models/user.model';

const STORAGE_KEY = 'todo_app_session';

interface StoredSession {
  accessToken: string;
  expiresAt: number; 
  user: User;
}

@Injectable({ providedIn: 'root' })
export class TokenStorageService {
  private readonly _session = signal<StoredSession | null>(this.readFromStorage());

  readonly session = this._session.asReadonly();

  save(accessToken: string, expiresAt: number, user: User): void {
    const value: StoredSession = { accessToken, expiresAt, user };
    this._session.set(value);
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  }

  clear(): void {
    this._session.set(null);
    sessionStorage.removeItem(STORAGE_KEY);
  }

  getToken(): string | null {
    const session = this._session();
    if (!session) return null;
    if (Date.now() >= session.expiresAt) {
      this.clear();
      return null;
    }
    return session.accessToken;
  }

  getUser(): User | null {
    const session = this._session();
    if (!session) return null;
    if (Date.now() >= session.expiresAt) {
      this.clear();
      return null;
    }
    return session.user;
  }

  isExpired(): boolean {
    const session = this._session();
    return !session || Date.now() >= session.expiresAt;
  }

  private readFromStorage(): StoredSession | null {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as StoredSession;
      if (Date.now() >= parsed.expiresAt) {
        sessionStorage.removeItem(STORAGE_KEY);
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  }
}
