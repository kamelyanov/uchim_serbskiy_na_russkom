export type UserRole = 'USER' | 'ADMIN';
export type LearningScript = 'latin' | 'cyrillic';
export type LearningPalette = 'light' | 'dark' | 'sepia' | 'amoled' | 'contrast';

export interface ApiUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface AuthResponse {
  user: ApiUser;
  accessToken: string;
}

export interface UserSettingsDto {
  dailyGoal: 5 | 10 | 20 | 30;
  script: LearningScript;
  palette: LearningPalette;
  tts: Record<string, unknown>;
}

export type ProgressItemType = 'LESSON' | 'VOCABULARY' | 'GRAMMAR' | 'SECTION';

export interface ProgressEntryDto {
  itemType: ProgressItemType;
  itemId: string;
  completed: boolean;
  xp: number;
  mistakes: number;
  metadata?: Record<string, unknown>;
}
