import type { AuthErrors, AuthFormValues, AuthMode } from '../types/auth';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const normalizeEmail = (email: string) => email.trim().toLowerCase();

export function validateAuthForm(values: AuthFormValues, mode: AuthMode): AuthErrors {
  const errors: AuthErrors = {};
  if (mode === 'register' && values.name.trim().length < 2) errors.name = 'Введите имя (минимум 2 символа).';
  if (!EMAIL_PATTERN.test(normalizeEmail(values.email))) errors.email = 'Введите корректный email.';
  if (values.password.length < 12) errors.password = 'Пароль должен содержать минимум 12 символов.';
  if (mode === 'register' && values.password !== values.confirmPassword) {
    errors.confirmPassword = 'Пароли не совпадают.';
  }
  return errors;
}
