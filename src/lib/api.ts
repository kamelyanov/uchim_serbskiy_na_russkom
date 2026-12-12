import type { AuthResponse } from '../../shared/types/api';
import type { Progress } from '../types';
import type { UserPreferences } from '../types/profile';
import type { Palette } from './palettes';
import type { Script } from './transliterate';
import { mergeRemoteProgress, type ProgressSnapshot } from './progress-sync';

let accessToken: string | null = null;
let refreshRequest: Promise<AuthResponse | null> | null = null;

export class ApiError extends Error {
  readonly status: number;
  constructor(message: string, status: number) { super(message); this.status = status; }
}

async function responseJson<T>(response: Response): Promise<T> {
  const data = await response.json().catch(() => ({})) as { error?: string };
  if (!response.ok) throw new ApiError(data.error ?? 'Не удалось связаться с сервером.', response.status);
  return data as T;
}

export async function restoreSession(): Promise<AuthResponse | null> {
  if (!refreshRequest) {
    refreshRequest = fetch('/api/auth/refresh', { method: 'POST', credentials: 'include' })
      .then((response) => response.ok ? responseJson<AuthResponse>(response) : null)
      .catch(() => null)
      .then((session) => { accessToken = session?.accessToken ?? null; return session; })
      .finally(() => { refreshRequest = null; });
  }
  return refreshRequest;
}

export async function authenticate(path: 'login' | 'register', body: object): Promise<AuthResponse> {
  const response = await fetch(`/api/auth/${path}`, {
    method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
  });
  const session = await responseJson<AuthResponse>(response);
  accessToken = session.accessToken;
  return session;
}

async function request<T>(path: string, init: RequestInit = {}, retry = true): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body) headers.set('Content-Type', 'application/json');
  if (accessToken) headers.set('Authorization', `Bearer ${accessToken}`);
  const response = await fetch(`/api${path}`, { ...init, headers, credentials: 'include' });
  if (response.status === 401 && retry) {
    if (!(await restoreSession())) throw new ApiError('Сессия истекла. Войдите снова.', 401);
    return request<T>(path, init, false);
  }
  if (response.status === 204) return undefined as T;
  return responseJson<T>(response);
}

export async function endSession(): Promise<void> {
  try { await request<void>('/auth/logout', { method: 'POST' }); } finally { accessToken = null; }
}

export function patchSettings(patch: Partial<UserPreferences> | { script?: Script; palette?: Palette }): Promise<void> {
  return request('/settings', { method: 'PATCH', body: JSON.stringify(patch) });
}

export function getSettings(): Promise<{ dailyGoal: UserPreferences['dailyGoal']; script: Script; palette: Palette }> {
  return request('/settings');
}

export async function syncProgress(progress: Progress): Promise<Progress> {
  const remote = await request<ProgressSnapshot>('/progress');
  const merged = mergeRemoteProgress(progress, remote);
  await uploadProgress(merged);
  return mergeRemoteProgress(merged, await request<ProgressSnapshot>('/progress'));
}

export function uploadProgress(progress: Progress): Promise<void> {
  const entries = [
    ...progress.completedLessons.map((itemId) => ({ itemType: 'LESSON', itemId, completed: true })),
    ...progress.learnedWords.map((itemId) => ({ itemType: 'VOCABULARY', itemId, completed: true })),
    ...progress.unlockedSections.map((itemId) => ({ itemType: 'SECTION', itemId: String(itemId), completed: true })),
    ...Object.entries(progress.errorStats).map(([itemId, mistakes]) => ({ itemType: 'GRAMMAR', itemId, completed: false, mistakes })),
  ];
  return Promise.all(Array.from({ length: Math.ceil(entries.length / 500) }, (_, index) =>
    request('/progress/sync', { method: 'POST', body: JSON.stringify({ entries: entries.slice(index * 500, index * 500 + 500) }) })
  )).then(() => undefined);
}
