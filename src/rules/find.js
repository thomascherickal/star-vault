import { isDraft, lastPractised, practisedLately } from './story.js';

const text = (s) => [s.title, s.situation, s.task, s.action, s.result, s.change, s.requirement, s.link, ...s.tags].join(' ').toLowerCase();

export function search(stories, practices, { q = '', tag = '', requirement = '', draft = false, stale = false }, now) {
  const last = lastPractised(practices);
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  return stories.filter((s) =>
    words.every((w) => text(s).includes(w)) &&
    (!tag || s.tags.includes(tag)) &&
    (!requirement || s.requirement === requirement) &&
    (!draft || isDraft(s)) &&
    (!stale || !practisedLately(last.get(s.id), now)));
}

/** Stories that share a tag with the question: most shared first, then most recently practised. */
export function matchStories(question, stories, practices) {
  const last = lastPractised(practices);
  return stories
    .map((story) => ({ story, shared: question.tags.filter((t) => story.tags.includes(t)).length }))
    .filter((m) => m.shared > 0)
    .sort((a, b) => b.shared - a.shared || (last.get(b.story.id) ?? 0) - (last.get(a.story.id) ?? 0));
}

export const missingKind = (question) => `You have no story about ${question.tags.join(' or ')} yet.`;
