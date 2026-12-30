import { describe, it, expect } from 'vitest';
import { app } from '../../src/app/app.js';
import { sample } from '../../src/app/sample.js';
import { freshDoc } from '../../src/core/schema.js';

describe('the STAR Vault assistant', () => {
  it('has ten sample questions', () => {
    expect(app.ai.queries).toHaveLength(10);
    expect(new Set(app.ai.queries).size).toBe(10);
  });
  it('sums up the stories, My Five and recent practice', () => {
    const empty = freshDoc(app);
    expect(app.ai.context(empty)).toBe('0 stories; pinned to My Five: none. 0 practice runs; latest: none. Speaking speed 130 words a minute.');
    const doc = { ...empty, ...sample(Date.UTC(2027, 0, 15)) };
    doc.stories[0].pinned = true;
    doc.stories[0].title = '';
    doc.practices.push({ id: 'p', storyId: 'gone', at: Date.UTC(2030, 0, 1), seconds: 125.4, rating: 'OK', note: '' });
    const text = app.ai.context(doc);
    expect(text).toContain(`${doc.stories.length} stories; pinned to My Five: Untitled`);
    expect(text).toContain('latest: a deleted story 2:05 (OK)');
  });
});
