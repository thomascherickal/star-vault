import { describe, it, expect } from 'vitest';
import { missingParts, isDraft, readiness, plainText, firstWords, lastPractised } from '../../src/rules/story.js';
import { pinCheck, pinned, repairPins } from '../../src/rules/five.js';
import { search, matchStories, missingKind } from '../../src/rules/find.js';
import { pickStory, lastTen, elapsedSeconds } from '../../src/rules/practice.js';
import { QUESTIONS, TAGS } from '../../src/rules/questions.js';

const DAY = 86400000;
const s = (id, extra = {}) => ({ id, title: `T${id}`, situation: 'a', task: 'b', action: 'c', result: 'saved 4 hours', requirement: `R${id}`, tags: [], link: '', change: '', noNumber: false, pinned: false, ...extra });

describe('story', () => {
  it('names what a draft is missing', () => {
    expect(missingParts(s(1, { title: ' ', result: undefined }))).toEqual(['Title', 'Result']);
    expect(isDraft(s(1))).toBe(false);
  });
  it('gives a readiness line', () => {
    const runs = [{ storyId: 1, at: 3 * DAY }, { storyId: 1, at: DAY }];
    expect(lastPractised(runs).get(1)).toBe(3 * DAY);
    expect(readiness(s(1), runs, 130, 10 * DAY).map(([, ok]) => ok)).toEqual([true, true, true, true]);
    expect(readiness(s(1), runs, 130, 10 * DAY + 1).at(-1)[1]).toBe(false);
    expect(readiness(s(2, { result: '' }), runs, 130, 0).map(([, ok]) => ok)).toEqual([false, false, false, false]);
  });
  it('writes plain text', () => {
    expect(plainText(s(1))).toBe('T1\n\nSituation: a\nTask: b\nAction: c\nResult: saved 4 hours\n\nProves: R1');
    expect(plainText(s(1, { noNumber: true, change: 'calmer', tags: ['x'], link: 'u' }))).toContain('What changed: calmer');
    expect(plainText(s(1, { tags: ['x'], link: 'u' }))).toContain('Tags: x\nEvidence: u');
    expect(firstWords(' one two three four five six ')).toBe('one two three four five');
    expect(firstWords()).toBe('');
  });
});

describe('My Five', () => {
  const five = [1, 2, 3, 4, 5].map((n) => s(n, { pinned: true }));
  it('needs a requirement', () => expect(pinCheck([], s(9, { requirement: ' ' }))).toEqual({ needs: 'requirement' }));
  it('asks which to swap for a sixth', () => expect(pinCheck(five, s(6))).toEqual({ swap: five, why: 'full' }));
  it('asks to swap a story proving the same requirement', () => expect(pinCheck(five, s(6, { requirement: ' r2 ' }))).toEqual({ swap: [five[1]], why: 'requirement' }));
  it('allows room', () => expect(pinCheck(five.slice(1), s(1))).toEqual({ ok: true }));
  it('repairs too many or repeated pins', () => {
    const doc = { stories: [...five, s(6, { pinned: true }), s(7, { pinned: true, requirement: 'r1' }), s(8, { pinned: true, requirement: '' }), s(9)].map((x) => ({ ...x })) };
    expect(pinned(repairPins(doc).stories)).toHaveLength(5);
  });
});

describe('finding', () => {
  const stories = [s(1, { tags: ['conflict'], change: 'zebra' }), s(2, { tags: ['conflict', 'decision'], task: '' }), s(3, { tags: ['conflict'] }), s(4)];
  const runs = [{ storyId: 3, at: 100 * DAY }, { storyId: 1, at: DAY }];
  const ids = (found) => found.map((x) => x.id);
  const now = 101 * DAY;
  it('searches every field and filters', () => {
    expect(ids(search(stories, runs, { q: 'ZEBRA' }, now))).toEqual([1]);
    expect(ids(search(stories, runs, { q: 'r4 saved' }, now))).toEqual([4]);
    expect(ids(search(stories, runs, { tag: 'decision' }, now))).toEqual([2]);
    expect(ids(search(stories, runs, { requirement: 'R3' }, now))).toEqual([3]);
    expect(ids(search(stories, runs, { draft: true }, now))).toEqual([2]);
    expect(ids(search(stories, runs, { stale: true }, now))).toEqual([1, 2, 4]);
  });
  it('orders by shared tags, then most recently practised', () => {
    const q = { tags: ['conflict', 'decision'] };
    expect(matchStories(q, stories, runs).map((m) => [m.story.id, m.shared])).toEqual([[2, 2], [3, 1], [1, 1]]);
    expect(missingKind(q)).toBe('You have no story about conflict or decision yet.');
  });
});
