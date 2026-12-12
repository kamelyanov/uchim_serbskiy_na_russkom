import { sections } from '../data';
import { allVocabWords, type VocabWord } from '../data/vocab';
import type { Progress } from '../types';
import type { ModuleSummary, ProfileStatistics, TrainerProgressStore } from '../types/profile';

export function getModuleSummaries(progress: Progress): ModuleSummary[] {
  return sections.map((section) => {
    const lessons = section.units.flatMap((unit) => unit.lessons.filter((lesson) => !lesson.hidden));
    const completed = lessons.filter((lesson) => progress.completedLessons.includes(lesson.id)).length;
    const total = lessons.length;
    return {
      id: section.id,
      title: section.titleRu,
      completed,
      total,
      percent: total ? Math.round((completed / total) * 100) : 0,
      unlocked: progress.unlockedSections.includes(section.index),
    };
  });
}

export function getProfileStatistics(
  progress: Progress,
  trainerProgress: TrainerProgressStore
): ProfileStatistics {
  const modules = getModuleSummaries(progress);
  const totalLessons = modules.reduce((sum, module) => sum + module.total, 0);
  const completedLessons = modules.reduce((sum, module) => sum + module.completed, 0);
  return {
    totalLessons,
    completedLessons,
    totalModules: modules.length,
    completedModules: modules.filter((module) => module.total > 0 && module.completed === module.total).length,
    modulePercent: totalLessons ? Math.round((completedLessons / totalLessons) * 100) : 0,
    activeErrors: Object.values(progress.errorStats).reduce((sum, count) => sum + count, 0),
    weakTopics: Object.values(progress.errorStats).filter((count) => count >= 2).length,
    trainerTopicsStarted: Object.keys(trainerProgress).length,
  };
}

export function getLearnedVocabulary(learnedWordIds: string[]): VocabWord[] {
  const learned = new Set(learnedWordIds);
  return allVocabWords.filter((word) => learned.has(word.id));
}
