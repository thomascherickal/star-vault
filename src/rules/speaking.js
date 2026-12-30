export const STAR = ['situation', 'task', 'action', 'result'];
export const COMFORTABLE = 105;
export const LIMIT = 120;

export const countWords = (text) => (text ?? '').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

/** Speaking time of the four STAR fields. Multiplies before dividing so 260 words is exactly 120 s. */
export function speaking(story, wpm) {
  const words = STAR.reduce((total, key) => total + countWords(story[key]), 0);
  const seconds = Math.ceil((words * 60) / wpm);
  if (seconds <= COMFORTABLE) return { words, seconds, verdict: 'Comfortable', tone: 'good', cut: 0 };
  if (seconds <= LIMIT) return { words, seconds, verdict: 'Tight', tone: 'warn', cut: 0 };
  return { words, seconds, verdict: 'Too long', tone: 'bad', cut: words - Math.floor((LIMIT * wpm) / 60) };
}
