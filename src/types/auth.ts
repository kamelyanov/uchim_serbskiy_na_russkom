export type AuthMode = 'login' | 'register';
export type AuthField = 'name' | 'email' | 'password' | 'confirmPassword';
export type AuthErrors = Partial<Record<AuthField, string>>;

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface StoredAuthAccount extends AuthUser {
  password: string;
}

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
