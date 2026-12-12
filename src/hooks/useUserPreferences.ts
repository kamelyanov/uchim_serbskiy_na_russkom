import { useCallback, useEffect, useState } from 'react';
import type { UserPreferences } from '../types/profile';
import { loadPreferences, savePreferences } from '../lib/preferences';
import { patchSettings } from '../lib/api';

export function useUserPreferences() {
  const [preferences, setPreferences] = useState<UserPreferences>(loadPreferences);
  useEffect(() => {
    const sync = () => setPreferences(loadPreferences());
    window.addEventListener('ucimo-preferences-sync', sync);
    return () => window.removeEventListener('ucimo-preferences-sync', sync);
  }, []);
  const updatePreferences = useCallback((patch: Partial<UserPreferences>) => {
    setPreferences((current) => {
      const next = { ...current, ...patch };
      savePreferences(next);
      void patchSettings(patch).catch(() => undefined);
      return next;
    });
  }, []);
  return { preferences, updatePreferences };
}
