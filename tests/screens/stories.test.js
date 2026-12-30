import { describe, it, expect, afterEach, vi } from 'vitest';
import { start, go, $, $$, click, labelled, type, settle } from './helpers.js';

afterEach(() => vi.useRealTimers());

describe('stories screen', () => {
  it('starts empty and loads sample data that leaves with one click', async () => {
    const ctx = await start();
    expect($('.empty').textContent).toContain('Your vault is empty');
    click('Write my first story');
    expect(ctx.win.location.hash).toBe('#/story/new');
    ctx.win.location.hash = '#/';
    ctx.rerender();
    click('Try sample data');
    await settle();
    expect($$('.story')).toHaveLength(30);
    expect($('[data-id="sample"]').textContent).toContain('made up');
    click('Remove sample data');
    await settle();
    expect(ctx.store.data.stories).toEqual([]);
  });
  it('searches and filters', async () => {
    const ctx = await start('', { sample: true });
    type(labelled('Search every field'), 'pool');
    expect($$('.story')).toHaveLength(1);
    type(labelled('Search every field'), '');
    const pick = (i, value) => type($$('.filters select')[i], value, 'change');
    pick(0, 'mentoring');
    expect($$('.story')).toHaveLength(2);
    pick(0, '');
    pick(1, 'CI/CD');
    expect($$('.story')).toHaveLength(1);
    pick(1, '');
    for (const box of $$('.filters input[type="checkbox"]')) {
      box.checked = true;
      box.dispatchEvent(new Event('change'));
    }
    expect($$('.story').map((e) => e.querySelector('h2').textContent)).toEqual(['Rewriting the on-call runbook']);
    click('New story');
    expect(ctx.win.location.hash).toBe('#/story/new');
  });
  it('marks drafts, missing parts and missing numbers on each card', async () => {
    const ctx = await start();
    await ctx.store.update((d) => d.stories.push(
      { id: 'a', title: '', situation: '', task: '', action: '', result: '', requirement: '', tags: [], noNumber: false },
      { id: 'b', title: 'B', situation: '', task: '', action: '', result: 'calmer', requirement: '', tags: [], noNumber: true }));
    ctx.rerender();
    expect($('main').textContent).toContain('Untitled story');
    expect($('main').textContent).toContain('Missing: Title, Situation');
    expect($('main').textContent).toContain('No honest number');
    $$('.story button')[0].click();
    expect(ctx.win.location.hash).toBe('#/practice/a');
    go(ctx, 'story/zzz');
    expect($('h1').textContent).toBe('That story is gone');
  });
});
