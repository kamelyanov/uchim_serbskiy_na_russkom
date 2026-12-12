import type { TrainerProgressStore } from '../types/profile';

const PROGRESS_KEY = 'ucimo-srpski-trainer-v1';

export function loadTrainerProgress(): TrainerProgressStore {
  try {
    return JSON.parse(localStorage.getItem(PROGRESS_KEY) ?? '{}') as TrainerProgressStore;
  } catch {
    return {};
  }
}

export function saveTrainerProgress(progress: TrainerProgressStore): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Trainer remains usable for the current session when storage is unavailable.
  }
}
