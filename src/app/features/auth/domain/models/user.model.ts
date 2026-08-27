
export interface User {
  id: number;
  name: string;
  email: string;
}

export interface AuthSession {
  user: User;
  accessToken: string;
  expiresAt: number;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  passwordConfirmation: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}
