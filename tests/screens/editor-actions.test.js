import { describe, it, expect, afterEach, vi } from 'vitest';
import { start, go, $, $$, click, byText, labelled, type, settle } from './helpers.js';
import { NO_NUMBER } from '../../src/rules/number.js';

afterEach(() => vi.useRealTimers());

describe('editor actions', () => {
  it('saves at once when you leave', async () => {
    const ctx = await start('story/new');
    type(labelled('Title'), 'Quick');
    ctx.win.dispatchEvent(new Event('pagehide'));
    await settle();
    type(labelled('Title'), 'Quicker');
    go(ctx, '');
    await settle();
    expect(ctx.store.data.stories.map((s) => s.title)).toEqual(['Quicker']);
  });
  it('copies, prints and practises the open story', async () => {
    const writeText = vi.fn(async () => {});
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    const ctx = await start('story/sample-build', { sample: true });
    click('Copy as text');
    await settle();
    expect(writeText.mock.calls[0][0]).toContain('I cut build time from 40 minutes to 9');
    expect($('.toast').textContent).toBe('Story copied.');
    writeText.mockRejectedValueOnce(new Error('no'));
    click('Copy as text');
    await settle();
    expect($('.toast').textContent).toContain('blocked');
    click('Print or save PDF');
    await settle();
    expect(ctx.win.location.hash).toBe('#/print/story/sample-build');
    go(ctx, 'story/sample-build');
    byText('Practise').click();
    await settle();
    expect(ctx.win.location.hash).toBe('#/practice/sample-build');
    expect($('.chart')).not.toBeNull();
    vi.unstubAllGlobals();
  });
  it('deletes with ten seconds of Undo', async () => {
    const ctx = await start('story/sample-build', { sample: true });
    click('Delete story');
    await settle();
    expect(ctx.store.data.stories).toHaveLength(29);
    expect(ctx.store.data.practices.filter((p) => p.storyId === 'sample-build')).toEqual([]);
    expect(ctx.store.data.practices).toHaveLength(36);
    click('Undo');
    await settle();
    expect(ctx.store.data.stories).toHaveLength(30);
    expect(ctx.store.data.practices).toHaveLength(40);
  });
  it('ignores a delete of something never saved', async () => {
    const ctx = await start('story/new');
    click('Delete story');
    await settle();
    expect(ctx.win.location.hash).toBe('#/');
    expect($('.toast')).toBeNull();
  });
});

describe('editor form', () => {
  it('never submits, and lists untitled stories in practice', async () => {
    const ctx = await start('story/new');
    const submit = new Event('submit', { cancelable: true });
    $('form').dispatchEvent(submit);
    expect(submit.defaultPrevented).toBe(true);
    await ctx.store.update((d) => d.stories.push({ id: 'u', title: '', tags: [] }));
    go(ctx, 'practice');
    expect(labelled('Story').textContent).toBe('Untitled story');
  });
});
