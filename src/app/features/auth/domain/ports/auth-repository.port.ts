import { Observable } from 'rxjs';
import { AuthSession, LoginPayload, RegisterPayload } from '../models/user.model';

                       
export abstract class AuthRepositoryPort {
  abstract register(payload: RegisterPayload): Observable<void>;
  abstract login(payload: LoginPayload): Observable<AuthSession>;
  abstract logout(): Observable<void>;
}
