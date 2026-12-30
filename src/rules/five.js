export const MAX_PINS = 5;
const norm = (text) => (text ?? '').trim().replace(/\s+/g, ' ').toLowerCase();

export const pinned = (stories) => stories.filter((s) => s.pinned);

/**
 * Can this story join My Five? Returns {ok}, {needs: 'requirement'} or {swap: [candidates]}
 * when another story must make room.
 */
export function pinCheck(stories, story) {
  if (!norm(story.requirement)) return { needs: 'requirement' };
  const five = pinned(stories).filter((s) => s.id !== story.id);
  const same = five.filter((s) => norm(s.requirement) === norm(story.requirement));
  if (same.length) return { swap: same, why: 'requirement' };
  if (five.length >= MAX_PINS) return { swap: five, why: 'full' };
  return { ok: true };
}

/** After an import or edit, keeps at most five pins with different requirements. */
export function repairPins(doc) {
  const seen = new Set();
  for (const story of doc.stories) {
    if (!story.pinned) continue;
    const key = norm(story.requirement);
    if (!key || seen.has(key) || seen.size >= MAX_PINS) story.pinned = false;
    else seen.add(key);
  }
  return doc;
}
