import { describe, it, expect, afterEach, vi } from 'vitest';
import { start, $, $$, settle } from './helpers.js';

afterEach(() => vi.useRealTimers());

describe('the Sample Data tab', () => {
  it('shows every story by its first tag and every run by its story, then adds them all', async () => {
    const ctx = await start('sample-data');
    expect($$('main h2').map((h) => h.textContent)).toEqual(['Stories (30)', 'Practice runs (40)']);
    expect($$('.sample-card')).toHaveLength(70);
    const ownership = $$('.sample-group').find((g) => g.querySelector('h3').textContent.startsWith('ownership'));
    const build = ownership.querySelector('.sample-card');
    expect(build.textContent).toContain('The slow build');
    expect(build.textContent).toContain('Situation: Our team of six');
    expect(build.textContent).toContain('Result: I cut build time from 40 minutes to 9');
    expect([...build.querySelectorAll('.chip')].map((c) => c.textContent)).toEqual(['CI/CD', 'ownership', 'initiative', 'delivery']);
    const runs = $$('.sample-group').find((g) => g.querySelector('h3').textContent === 'The slow build (4)');
    expect(runs.querySelector('h4').textContent).toBe('2:21, Shaky');
    expect(runs.querySelector('p').textContent).toMatch(/2027$/);
    $('#sample-add-all').click();
    await settle();
    expect(ctx.store.data.stories).toHaveLength(30);
    expect(ctx.store.data.practices).toHaveLength(40);
  });
});
