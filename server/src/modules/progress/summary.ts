interface SummaryEntry { itemType: string; completed: boolean; xp: number; updatedAt: Date }

export function summarizeProgress(entries: SummaryEntry[]) {
  const lessonDays = new Set<string>();
  let xp = 0;
  for (const entry of entries) {
    xp += entry.xp;
    if (entry.itemType === 'LESSON' && entry.completed) lessonDays.add(entry.updatedAt.toISOString().slice(0, 10));
  }
  const days = [...lessonDays].sort().reverse();
  let streak = 0;
  let cursor = days[0] ? Date.parse(`${days[0]}T00:00:00.000Z`) : 0;
  while (days.length && lessonDays.has(new Date(cursor).toISOString().slice(0, 10))) {
    streak += 1;
    cursor -= 86_400_000;
  }
  return { xp, streak, lastPlayed: days[0] ?? '' };
}
