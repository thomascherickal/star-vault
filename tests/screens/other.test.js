import { describe, it, expect, afterEach, vi } from 'vitest';
import { start, go, $, $$, click, labelled, type, settle } from './helpers.js';

afterEach(() => vi.useRealTimers());

describe('questions', () => {
  it('finds the right story in two taps', async () => {
    const ctx = await start('questions', { sample: true });
    expect($$('.questions a')).toHaveLength(30);
    go(ctx, 'questions/delivery-2');
    expect($('.story h2').textContent).toBe('The midnight outage');
    expect($('main').textContent).toContain('3 shared tags');
    expect($('.story a.btn').getAttribute('href')).toBe('#/practice/sample-outage/delivery-2');
    go(ctx, 'questions/leadership-2');
    expect($('main').textContent).toContain('2 shared tags');
    await ctx.store.update((d) => { d.stories = d.stories.filter((s) => !s.tags.some((t) => ['conflict', 'decision'].includes(t))); });
    go(ctx, 'questions/conflict-1');
    expect($('main').textContent).toContain('You have no story about conflict or decision yet.');
    go(ctx, 'questions/learning-3');
    expect($('main').textContent).toContain('1 shared tag');
  });
});

describe('settings and print', () => {
  it('changes speaking speed within 100 to 180', async () => {
    const ctx = await start('settings');
    const range = labelled('Your speaking speed');
    type(range, '150');
    expect($('main').textContent).toContain('150 words a minute');
    range.dispatchEvent(new Event('change'));
    await settle();
    expect(ctx.store.data.settings.wpm).toBe(150);
  });
  it('lays out one story per page, or a crib sheet', async () => {
    const ctx = await start('print/story/sample-build', { sample: true });
    expect($$('.sheet')).toHaveLength(1);
    click('Print or save as PDF');
    expect(ctx.win.print).toHaveBeenCalled();
    go(ctx, 'print/five');
    expect($$('.crib section')).toHaveLength(5);
    await ctx.store.update((d) => Object.assign(d.stories[0], { title: '', noNumber: true, change: 'calmer', link: 'u' }));
    go(ctx, 'print');
    expect($$('.sheet')).toHaveLength(30);
    expect($('.sheet').textContent).toContain('What changed');
    expect($('.sheet').textContent).toContain('Evidence: u');
    expect($('.sheet h2').textContent).toBe('Untitled story');
  });
  it('starts the app from main.js', async () => {
    const booted = vi.fn();
    vi.doMock('../../src/boot.js', () => ({ boot: booted }));
    await import('../../src/main.js');
    expect(booted).toHaveBeenCalledWith(expect.objectContaining({ slug: 'star-vault' }), { landing: 'explain' });
    vi.doUnmock('../../src/boot.js');
  });
});
