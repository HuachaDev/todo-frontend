import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpContext } from '@angular/common/http';
import { Observable, map, of } from 'rxjs';

import { environment } from '../../../../../environments/environment';
import { AuthRepositoryPort } from '../../domain/ports/auth-repository.port';
import { AuthSession, LoginPayload, RegisterPayload } from '../../domain/models/user.model';
import { LoginResponseDto, RegisterResponseDto } from './auth.dto';
import { SKIP_AUTH } from '../../../../core/interceptors/jwt.interceptor';


@Injectable()
export class AuthHttpRepository extends AuthRepositoryPort {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}`;


  register(payload: RegisterPayload): Observable<void> {
    const body = {
      name: payload.name,
      email: payload.email,
      password: payload.password,
      password_confirmation: payload.passwordConfirmation,
    };
    return this.http
      .post<RegisterResponseDto>(`${this.baseUrl}/register`, body, {
        context: new HttpContext().set(SKIP_AUTH, true),
      })
      .pipe(map(() => void 0));
  }


  login(payload: LoginPayload): Observable<AuthSession> {
    return this.http
      .post<LoginResponseDto>(`${this.baseUrl}/login`, payload, {
        context: new HttpContext().set(SKIP_AUTH, true),
      })
      .pipe(
        map((res) => ({
          user: res.data.user,
          accessToken: res.data.access_token,
          expiresAt: Date.now() + res.data.expires_in * 1000,
        })),
      );
  }


  logout(): Observable<void> {
    return of(void 0);
  }
}
