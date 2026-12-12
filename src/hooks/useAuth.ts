import { useCallback, useState } from 'react';
import type { AuthFormValues, AuthResult, AuthUser } from '../types/auth';
import { createAccountId, loadAccounts, loadSessionUser, normalizeEmail, saveAccounts, saveSession } from '../lib/auth';

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(loadSessionUser);

  const register = useCallback((values: AuthFormValues): AuthResult => {
    const email = normalizeEmail(values.email);
    const accounts = loadAccounts();
    if (accounts.some((account) => account.email === email)) {
      return { ok: false, error: 'Аккаунт с таким email уже существует.' };
    }
    const account = { id: createAccountId(), name: values.name.trim(), email, password: values.password };
    if (!saveAccounts([...accounts, account]) || !saveSession(email)) {
      return { ok: false, error: 'Не удалось сохранить данные в этом браузере.' };
    }
    setUser({ id: account.id, name: account.name, email });
    return { ok: true };
  }, []);

  const login = useCallback((emailInput: string, password: string): AuthResult => {
    const email = normalizeEmail(emailInput);
    const account = loadAccounts().find((item) => item.email === email);
    if (!account || account.password !== password) {
      return { ok: false, error: 'Неверный email или пароль.' };
    }
    if (!saveSession(email)) return { ok: false, error: 'Не удалось сохранить сессию.' };
    setUser({ id: account.id, name: account.name, email: account.email });
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    saveSession(null);
    setUser(null);
  }, []);

  return { user, register, login, logout };
}
