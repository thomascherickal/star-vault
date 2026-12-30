import { describe, it, expect, afterEach, vi } from 'vitest';
import { start, go, $, $$, click, labelled, type, settle } from './helpers.js';

afterEach(() => vi.useRealTimers());
const after = (ms) => vi.advanceTimersByTimeAsync(ms);
const wake = () => {
  const lock = { release: vi.fn(async () => {}) };
  return { lock, wakeLock: { request: vi.fn(async () => lock) } };
};

describe('timed practice', () => {
  it('needs a story first', async () => {
    await start('practice');
    expect($('main').textContent).toContain('Write a story first');
  });
  it('counts down, times from timestamps, shows the overrun and saves a rating', async () => {
    const { lock, wakeLock } = wake();
    const ctx = await start('practice/sample-build/ownership-1', { sample: true, win: { navigator: { userAgent: '', wakeLock } } });
    click('Start');
    expect($('.timer').textContent).toBe('3');
    await after(3000);
    expect($('.practice h2').textContent).toContain('nobody asked');
    expect($('.script').textContent).toContain('Our team of six waited ...');
    click('Show full text');
    expect($('.script').textContent).toContain('batching changes');
    click('Show prompts only');
    expect($('.script').textContent).not.toContain('batching changes');
    await after(105000);
    expect($('.timer').className).toContain('warn');
    // The tab sleeps: no ticks run, only the clock moves on.
    vi.setSystemTime(Date.now() + 22000);
    ctx.win.document.dispatchEvent(new Event('visibilitychange'));
    expect($('.timer').textContent).toBe('2:07');
    expect($('.over').textContent).toBe('Over two minutes by 0:07');
    click('Stop');
    expect(lock.release).toHaveBeenCalled();
    expect($('main').textContent).toContain('Over by 0:07.');
    type(labelled('One note'), 'slow down');
    click('Shaky');
    await settle();
    expect(ctx.store.data.practices.at(-1)).toMatchObject({ seconds: 127, rating: 'Shaky', note: 'slow down' });
    expect($$('.chart rect')).toHaveLength(5);
    expect($$('tbody tr')).toHaveLength(5);
    click('Practise again');
    expect(labelled('Story').value).toBe('sample-build');
  });
  it('can choose from My Five and stops cleanly when you leave', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.99);
    const ctx = await start('practice', { sample: true });
    type(labelled('Question'), 'learning-1', 'change');
    type(labelled('Story'), 'sample-mentor', 'change');
    click('Choose from My Five');
    await after(3100);
    expect($('.script').textContent).toContain('Two teams had each built');
    go(ctx, '');
    expect(vi.getTimerCount()).toBeLessThan(2);
  });
  it('picks from all stories when nothing is pinned, and can be left during the countdown', async () => {
    const ctx = await start('practice', { sample: true });
    await ctx.store.update((d) => d.stories.forEach((s) => { s.pinned = false; }));
    ctx.rerender();
    click('Choose from My Five');
    go(ctx, '');
    await after(5000);
    expect($('.timer')).toBeNull();
  });
  it('reviews a short run as inside two minutes', async () => {
    await start('practice/nope', { sample: true });
    click('Start');
    await after(4000);
    click('Stop');
    expect($('main').textContent).toContain('Inside two minutes.');
  });
});
