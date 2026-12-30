import { lastPractised } from './story.js';

const DAY = 86400000;
export const MARKS = [105, 120];

export const elapsedSeconds = (start, end) => Math.max(0, Math.floor((end - start) / 1000));
export const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
export const overrun = (seconds) => Math.max(0, seconds - 120);

/** Picks a story, favouring those practised longest ago. `random` returns [0, 1). */
export function pickStory(stories, practices, now, random) {
  const last = lastPractised(practices);
  const weights = stories.map((s) => (last.has(s.id) ? 1 + Math.floor((now - last.get(s.id)) / DAY) : 30));
  let roll = random() * weights.reduce((a, b) => a + b, 0);
  return stories.find((_, i) => (roll -= weights[i]) < 0) ?? stories.at(-1) ?? null;
}

export const lastTen = (practices, storyId) =>
  practices.filter((p) => p.storyId === storyId).sort((a, b) => a.at - b.at).slice(-10);
