import { ArrowLeft } from 'lucide-react';
import type { AuthFormValues, AuthMode, AuthResult } from '../types/auth';
import { AuthForm } from '../components/auth/AuthForm';
import { Owl } from '../components/Owl';

interface Props {
  onBack: () => void;
  onAuthenticated: () => void;
  register: (values: AuthFormValues) => Promise<AuthResult>;
  login: (email: string, password: string) => Promise<AuthResult>;
}

export function AuthScreen({ onBack, onAuthenticated, register, login }: Props) {
  const submit = async (mode: AuthMode, values: AuthFormValues): Promise<AuthResult> => {
    const result = await (mode === 'register' ? register(values) : login(values.email, values.password));
    if (result.ok) onAuthenticated();
    return result;
  };

  return (
    <div className="mx-auto min-h-dvh w-full max-w-xl px-5 pb-14">
      <header className="screen-header sticky top-0 z-40 -mx-5 flex items-center gap-2 px-4 py-3">
        <button type="button" onClick={onBack} aria-label="На главную" className="cursor-pointer rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="font-display text-lg">Вход в аккаунт</h1>
      </header>
      <div className="pt-8 sm:pt-12">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-2xl bg-card p-2 shadow-[var(--shadow-sm)]"><Owl size={48} /></div>
          <div>
            <h2 className="font-display text-2xl">Личный кабинет</h2>
            <p className="mt-1 text-sm text-muted-foreground">Прогресс, слова и настройки — в одном месте</p>
          </div>
        </div>
        <AuthForm onSubmit={submit} />
      </div>
    </div>
  );
}
