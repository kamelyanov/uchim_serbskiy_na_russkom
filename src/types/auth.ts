import type { ApiUser } from '../../shared/types/api';

export type AuthMode = 'login' | 'register';
export type AuthField = 'name' | 'email' | 'password' | 'confirmPassword';
export type AuthErrors = Partial<Record<AuthField, string>>;
export type AuthUser = ApiUser;

export interface AuthFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface AuthResult {
  ok: boolean;
  error?: string;
}
