import { useCallback, useEffect, useState } from 'react';
import type { AuthFormValues, AuthResult, AuthUser } from '../types/auth';
import { authenticate, endSession, restoreSession } from '../lib/api';
import { normalizeEmail } from '../lib/auth';

const errorResult = (error: unknown): AuthResult => ({ ok: false, error: error instanceof Error ? error.message : 'Не удалось связаться с сервером.' });

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    localStorage.removeItem('ucimo-srpski-auth-v1');
    localStorage.removeItem('ucimo-srpski-auth-session-v1');
    let active = true;
    void restoreSession().then((session) => {
      if (active) setUser(session?.user ?? null);
    }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const register = useCallback(async (values: AuthFormValues): Promise<AuthResult> => {
    try {
      const session = await authenticate('register', { name: values.name.trim(), email: normalizeEmail(values.email), password: values.password });
      setUser(session.user);
      return { ok: true };
    } catch (error) { return errorResult(error); }
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    try {
      const session = await authenticate('login', { email: normalizeEmail(email), password });
      setUser(session.user);
      return { ok: true };
    } catch (error) { return errorResult(error); }
  }, []);

  const logout = useCallback(async () => {
    try { await endSession(); } finally { setUser(null); }
  }, []);

  return { user, loading, register, login, logout };
}
