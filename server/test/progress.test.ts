import assert from 'node:assert/strict';
import test from 'node:test';
import { summarizeProgress } from '../src/modules/progress/summary.js';

const entry = (day: number, xp = 10) => ({ itemType: 'LESSON', completed: true, xp, updatedAt: new Date(`2026-12-${String(day).padStart(2, '0')}T12:00:00Z`) });

test('progress totals count XP once and calculate consecutive activity days', () => {
  assert.deepEqual(summarizeProgress([entry(10), entry(11), entry(12), entry(12, 0)]), { xp: 30, streak: 3, lastPlayed: '2026-12-12' });
  assert.deepEqual(summarizeProgress([entry(8), entry(10)]), { xp: 20, streak: 1, lastPlayed: '2026-12-10' });
  assert.deepEqual(summarizeProgress([]), { xp: 0, streak: 0, lastPlayed: '' });
});
