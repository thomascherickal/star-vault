import { describe, it, expect } from 'vitest';
import { app } from '../../src/app/app.js';
import { clean } from '../../src/core/validate.js';
import { repairPins, MAX_PINS } from '../../src/rules/five.js';
import { isDraft } from '../../src/rules/story.js';
import { hasNumber } from '../../src/rules/number.js';
import { speaking, LIMIT } from '../../src/rules/speaking.js';
import { TAGS } from '../../src/rules/questions.js';

const now = new Date(2027, 0, 15, 10).getTime();
const { stories, practices } = app.sample(now);

describe('sample data', () => {
  it('has 30 stories and 40 practice runs, ten times the first sample', () => {
    expect([stories.length, practices.length]).toEqual([30, 40]);
  });
  it('spreads over many requirements and every tag, with five pins that repair keeps', () => {
    expect(new Set(stories.map((s) => s.requirement).filter(Boolean)).size).toBeGreaterThanOrEqual(25);
    expect(new Set(stories.flatMap((s) => s.tags))).toEqual(new Set(TAGS));
    const pins = stories.filter((s) => s.pinned).map((s) => s.id);
    expect(pins).toHaveLength(MAX_PINS);
    const copy = structuredClone({ stories });
    expect(repairPins(copy).stories.filter((s) => s.pinned).map((s) => s.id)).toEqual(pins);
  });
  it('uses unique sample ids and marks every record as sample', () => {
    const all = [...stories, ...practices];
    expect(new Set(all.map((r) => r.id)).size).toBe(70);
    expect(all.every((r) => r.id.startsWith('sample-') && r.sample === true)).toBe(true);
  });
  it('is valid, links runs to stories, and keeps finished stories under two minutes with a number', () => {
    for (const s of stories) expect(() => clean(s, app.collections.stories)).not.toThrow();
    for (const p of practices) expect(() => clean(p, app.collections.practices)).not.toThrow();
    const ids = new Set(stories.map((s) => s.id));
    expect(practices.every((p) => ids.has(p.storyId) && p.at < now)).toBe(true);
    const done = stories.filter((s) => !isDraft(s));
    expect(stories.length - done.length).toBe(1);
    for (const s of done) {
      expect(speaking(s, 130).seconds).toBeLessThanOrEqual(LIMIT);
      // The first sample's mentor story shows the missing-number hint on purpose.
      if (s.id !== 'sample-mentor') expect(hasNumber(s.result) || (s.noNumber && Boolean(s.change))).toBe(true);
    }
  });
});
