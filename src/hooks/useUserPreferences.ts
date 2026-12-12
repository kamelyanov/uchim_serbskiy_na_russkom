import { useCallback, useState } from 'react';
import type { UserPreferences } from '../types/profile';
import { loadPreferences, savePreferences } from '../lib/preferences';

export function useUserPreferences() {
  const [preferences, setPreferences] = useState<UserPreferences>(loadPreferences);
  const updatePreferences = useCallback((patch: Partial<UserPreferences>) => {
    setPreferences((current) => {
      const next = { ...current, ...patch };
      savePreferences(next);
      return next;
    });
  }, []);
  return { preferences, updatePreferences };
}
