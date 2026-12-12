import { useState, type FormEvent, type InputHTMLAttributes } from 'react';
import type { AuthErrors, AuthField, AuthFormValues, AuthMode, AuthResult } from '../../types/auth';
import { validateAuthForm } from '../../lib/auth';
import { cn } from '@/lib/utils';

interface Props {
  onSubmit: (mode: AuthMode, values: AuthFormValues) => Promise<AuthResult>;
}

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  field: AuthField;
  label: string;
  error?: string;
}

function Field({ field, label, error, className, ...inputProps }: FieldProps) {
  const errorId = `auth-${field}-error`;
  return (
    <div>
      <label htmlFor={`auth-${field}`} className="mb-1.5 block text-sm font-medium">{label}</label>
      <input
        {...inputProps}
        id={`auth-${field}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'w-full rounded-xl border bg-card px-3 py-2.5 text-[15px] outline-none transition-colors placeholder:text-muted-foreground focus-visible:outline-3 focus-visible:outline-[hsl(var(--ring))]',
          error ? 'border-[hsl(var(--error))] bg-[hsl(var(--error-bg))]' : 'border-border',
          className
        )}
      />
      {error && <p id={errorId} className="mt-1.5 text-xs font-medium text-[hsl(var(--error))]">{error}</p>}
    </div>
  );
}

export function AuthForm({ onSubmit }: Props) {
  const [mode, setMode] = useState<AuthMode>('login');
  const [values, setValues] = useState<AuthFormValues>({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState<AuthErrors>({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const patch = (field: AuthField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setFormError('');
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const nextErrors = validateAuthForm(values, mode);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || submitting) return;
    setSubmitting(true);
    try {
      const result = await onSubmit(mode, values);
      if (!result.ok) setFormError(result.error ?? 'Не удалось выполнить вход.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-[20px] border border-border bg-card p-5 shadow-[var(--shadow-sm)] sm:p-6">
      <div className="mb-5 grid grid-cols-2 gap-1 rounded-full bg-secondary p-1" role="tablist" aria-label="Вход или регистрация">
        {(['login', 'register'] as const).map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={mode === item}
            onClick={() => { setMode(item); setErrors({}); setFormError(''); }}
            className={cn(
              'cursor-pointer rounded-full px-3 py-2 text-sm font-medium transition-colors',
              mode === item ? 'bg-card text-[hsl(var(--primary))] shadow-[var(--shadow-sm)]' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {item === 'login' ? 'Вход' : 'Регистрация'}
          </button>
        ))}
      </div>
      <form onSubmit={submit} noValidate className="space-y-4">
        {mode === 'register' && (
          <Field field="name" label="Имя" value={values.name} onChange={(e) => patch('name', e.target.value)} error={errors.name} placeholder="Как к вам обращаться?" autoComplete="name" />
        )}
        <Field field="email" label="Email" type="email" value={values.email} onChange={(e) => patch('email', e.target.value)} error={errors.email} placeholder="you@example.com" autoComplete="email" />
        <Field field="password" label="Пароль" type="password" value={values.password} onChange={(e) => patch('password', e.target.value)} error={errors.password} placeholder="Минимум 12 символов" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
        {mode === 'register' && (
          <Field field="confirmPassword" label="Повторите пароль" type="password" value={values.confirmPassword} onChange={(e) => patch('confirmPassword', e.target.value)} error={errors.confirmPassword} placeholder="Ещё раз тот же пароль" autoComplete="new-password" />
        )}
        {formError && <p className="rounded-xl bg-[hsl(var(--error-bg))] px-3 py-2 text-sm font-medium text-[hsl(var(--error))]" aria-live="polite">{formError}</p>}
        <button type="submit" disabled={submitting} className="btn-push btn-gradient w-full px-5 py-3 text-base">
          {submitting ? 'Подождите…' : mode === 'login' ? 'Войти' : 'Создать аккаунт'}
        </button>
      </form>
      <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
        Пароль передаётся на сервер по защищённому соединению и хранится только в виде криптографического хеша.
      </p>
    </div>
  );
}
