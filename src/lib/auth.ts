import type { AuthErrors, AuthFormValues, AuthMode, AuthUser, StoredAuthAccount } from '../types/auth';

const ACCOUNTS_KEY = 'ucimo-srpski-auth-v1';
const SESSION_KEY = 'ucimo-srpski-auth-session-v1';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const normalizeEmail = (email: string) => email.trim().toLowerCase();

export function validateAuthForm(values: AuthFormValues, mode: AuthMode): AuthErrors {
  const errors: AuthErrors = {};
  if (mode === 'register' && values.name.trim().length < 2) errors.name = 'Введите имя (минимум 2 символа).';
  if (!EMAIL_PATTERN.test(normalizeEmail(values.email))) errors.email = 'Введите корректный email.';
  if (values.password.length < 6) errors.password = 'Пароль должен содержать минимум 6 символов.';
  if (mode === 'register' && values.password !== values.confirmPassword) {
    errors.confirmPassword = 'Пароли не совпадают.';
  }
  return errors;
}

export function loadAccounts(): StoredAuthAccount[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) ?? '[]') as StoredAuthAccount[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveAccounts(accounts: StoredAuthAccount[]): boolean {
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
    return true;
  } catch {
    return false;
  }
}

export function loadSessionUser(): AuthUser | null {
  try {
    const email = localStorage.getItem(SESSION_KEY);
    if (!email) return null;
    const account = loadAccounts().find((item) => item.email === email);
    return account ? { id: account.id, name: account.name, email: account.email } : null;
  } catch {
    return null;
  }
}

export function saveSession(email: string | null): boolean {
  try {
    if (email) localStorage.setItem(SESSION_KEY, email);
    else localStorage.removeItem(SESSION_KEY);
    return true;
  } catch {
    return false;
  }
}

export function createAccountId(): string {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
