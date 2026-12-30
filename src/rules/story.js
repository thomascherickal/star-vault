import { hasNumber } from './number.js';
import { speaking, LIMIT } from './speaking.js';

export const PARTS = [
  ['title', 'Title'], ['situation', 'Situation'], ['task', 'Task'],
  ['action', 'Action'], ['result', 'Result'], ['requirement', 'Job requirement'],
];
const DAY = 86400000;

export const missingParts = (story) => PARTS.filter(([key]) => !story[key]?.trim()).map(([, label]) => label);
export const isDraft = (story) => missingParts(story).length > 0;

/** Latest practice time per story id. */
export function lastPractised(practices) {
  const last = new Map();
  for (const p of practices) last.set(p.storyId, Math.max(last.get(p.storyId) ?? 0, p.at));
  return last;
}

export const practisedLately = (at, now) => Boolean(at) && now - at <= 7 * DAY;

export function readiness(story, practices, wpm, now) {
  return [
    ['Complete', !isDraft(story)],
    ['Number present', hasNumber(story.result)],
    ['Under two minutes', Boolean(story.result?.trim()) && speaking(story, wpm).seconds <= LIMIT],
    ['Practised in the last 7 days', practisedLately(lastPractised(practices).get(story.id), now)],
  ];
}

export const plainText = (s) =>
  [s.title, '', `Situation: ${s.situation}`, `Task: ${s.task}`, `Action: ${s.action}`, `Result: ${s.result}`,
    s.noNumber && s.change ? `What changed: ${s.change}` : null,
    '', `Proves: ${s.requirement}`, s.tags?.length ? `Tags: ${s.tags.join(', ')}` : null,
    s.link ? `Evidence: ${s.link}` : null]
    .filter((line) => line !== null)
    .join('\n');

export const firstWords = (text, n = 5) => (text ?? '').trim().split(/\s+/).filter(Boolean).slice(0, n).join(' ');
