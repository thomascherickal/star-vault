import { describe, it, expect, afterEach, vi } from 'vitest';
import { start, go, $, $$, click, byText, settle } from './helpers.js';
import { pinned } from '../../src/rules/five.js';

afterEach(() => vi.useRealTimers());

const six = (d) => {
  for (let n = 1; n <= 6; n += 1) d.stories.push({ id: `s${n}`, title: n === 2 ? '' : `Story ${n}`, situation: 'a', task: 'b', action: 'c', result: '2x', requirement: `R${n}`, tags: [], noNumber: false, pinned: n <= 5 });
};

describe('My Five', () => {
  it('shows readiness and unpins', async () => {
    const ctx = await start('five', { sample: true });
    expect($$('.ready')).toHaveLength(2);
    expect($('.ready').textContent).toContain('Practised in the last 7 days: yes');
    expect($$('.ready')[1].textContent).toContain('not yet');
    click('Print crib sheet');
    expect(ctx.win.location.hash).toBe('#/print/five');
    ctx.win.location.hash = '#/five';
    click('Unpin');
    await settle();
    expect($$('.ready')).toHaveLength(1);
  });
  it('asks which story to swap out for a sixth', async () => {
    const ctx = await start('five');
    expect($('main').textContent).toContain('Nothing pinned yet');
    await ctx.store.update(six);
    go(ctx, 'story/s6');
    click('Pin to My Five');
    await settle();
    expect($('dialog').textContent).toContain('My Five is full');
    click('Cancel');
    expect($('dialog')).toBeNull();
    click('Pin to My Five');
    await settle();
    click('Swap out Untitled story');
    await settle();
    expect(pinned(ctx.store.data.stories).map((s) => s.id)).toEqual(['s1', 's3', 's4', 's5', 's6']);
  });
  it('handles the other pin cases', async () => {
    const ctx = await start('story/new');
    click('Pin to My Five');
    await settle();
    expect($('.toast').textContent).toBe('Add the job requirement this story proves first.');
    await ctx.store.update((d) => d.stories.push(
      { id: 'a', title: 'A', requirement: 'Go', tags: [], result: '', pinned: true },
      { id: 'b', title: 'B', requirement: 'go', tags: [], result: '' },
      { id: 'c', title: 'C', requirement: 'SQL', tags: [], result: '' }));
    const { togglePin } = await import('../../src/app/pin.js');
    togglePin(ctx, 'b');
    expect($('dialog').textContent).toContain('same requirement');
    $('dialog').dispatchEvent(new Event('cancel'));
    await togglePin(ctx, 'c');
    expect($('.toast').textContent).toBe('Pinned to My Five.');
    await togglePin(ctx, 'c');
    expect(pinned(ctx.store.data.stories).map((s) => s.id)).toEqual(['a']);
    togglePin(ctx, 'zzz');
    expect($('.toast').textContent).toBe('Write something first.');
    expect(byText('Cancel')).toBeUndefined();
  });
  it('uses the native modal where there is one', async () => {
    HTMLDialogElement.prototype.showModal = vi.fn();
    HTMLDialogElement.prototype.close = vi.fn();
    const { choose } = await import('../../src/app/dialog.js');
    choose('t', document.createElement('p'), (close) => [close.name]);
    click('Cancel');
    expect(HTMLDialogElement.prototype.close).toHaveBeenCalled();
    delete HTMLDialogElement.prototype.showModal;
    delete HTMLDialogElement.prototype.close;
  });
});
