import { describe, it, expect } from 'vitest';
import { missingParts, isDraft, readiness, plainText, firstWords, lastPractised } from '../../src/rules/story.js';
import { pinCheck, pinned, repairPins } from '../../src/rules/five.js';
import { search, matchStories, missingKind } from '../../src/rules/find.js';
import { pickStory, lastTen, elapsedSeconds } from '../../src/rules/practice.js';
import { QUESTIONS, TAGS } from '../../src/rules/questions.js';

const DAY = 86400000;
const s = (id, extra = {}) => ({ id, title: `T${id}`, situation: 'a', task: 'b', action: 'c', result: 'saved 4 hours', requirement: `R${id}`, tags: [], link: '', change: '', noNumber: false, pinned: false, ...extra });

describe('practice', () => {
  const stories = [s(1), s(2), s(3)];
  const runs = [{ storyId: 1, at: 10 * DAY }, { storyId: 2, at: 1 * DAY }];
  const now = 10 * DAY;
  it('favours the least recently practised', () => {
    // weights 1, 10, 30
    expect(pickStory(stories, runs, now, () => 0).id).toBe(1);
    expect(pickStory(stories, runs, now, () => 2 / 41).id).toBe(2);
    expect(pickStory(stories, runs, now, () => 0.99).id).toBe(3);
    expect(pickStory(stories, runs, now, () => 1).id).toBe(3);
    expect(pickStory([], runs, now, () => 0)).toBeNull();
  });
  it('keeps the last ten runs of one story', () => {
    const many = Array.from({ length: 12 }, (_, i) => ({ storyId: 1, at: 12 - i }));
    expect(lastTen([...many, { storyId: 2, at: 1 }], 1).map((r) => r.at)).toEqual([3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(elapsedSeconds(5000, 0)).toBe(0);
  });
});

describe('question bank', () => {
  it('has 30 questions in six groups, each with two or three known tags', () => {
    expect(QUESTIONS).toHaveLength(30);
    expect(new Set(QUESTIONS.map((q) => q.group)).size).toBe(6);
    expect(new Set(QUESTIONS.map((q) => q.id)).size).toBe(30);
    for (const q of QUESTIONS) {
      expect(q.tags.length === 2 || q.tags.length === 3).toBe(true);
      expect(q.tags.every((t) => TAGS.includes(t))).toBe(true);
    }
  });
});

describe('defaults', () => {
  it('copes with empty filters, unpractised matches and missing requirements', () => {
    const list = [s(1, { tags: ['a'] }), s(2, { tags: ['a'] })];
    expect(search(list, [], {}, 0)).toHaveLength(2);
    expect(matchStories({ tags: ['a'] }, list, []).map((m) => m.story.id)).toEqual([1, 2]);
    expect(pinCheck([], { id: 1 })).toEqual({ needs: 'requirement' });
  });
});
