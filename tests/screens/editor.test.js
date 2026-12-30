import { describe, it, expect, afterEach, vi } from 'vitest';
import { start, go, $, $$, click, byText, labelled, type, settle } from './helpers.js';
import { NO_NUMBER } from '../../src/rules/number.js';

afterEach(() => vi.useRealTimers());

describe('story editor', () => {
  it('autosaves while typing, warns about numbers and length', async () => {
    const ctx = await start('story/new');
    type(labelled('Title'), 'Faster');
    type(labelled('Result'), 'It was better');
    expect($('main').textContent).toContain(NO_NUMBER);
    await settle();
    expect(ctx.store.data.stories[0]).toMatchObject({ title: 'Faster', result: 'It was better' });
    expect(ctx.win.history.replaceState).toHaveBeenCalled();
    type(labelled('Action'), 'word '.repeat(300));
    expect($('.side').textContent).toContain('Too long');
    expect($('.side').textContent).toContain('Cut 43 words');
    type(labelled('Action'), 'word '.repeat(258));
    expect($('.side').textContent).toContain('Cut 1 word ');
    for (const key of ['Situation', 'Task', 'Job requirement', 'Link']) type(labelled(key), 'x');
    expect($('.side').textContent).toContain('All parts are filled in.');
    type(labelled('Result'), 'Saved 3 hours');
    expect($('main').textContent).toContain('Your result has a number.');
  });
  it('lets you say no honest number exists and describe the change', async () => {
    const ctx = await start('story/new');
    const box = () => $$('.note input[type="checkbox"]')[0];
    box().checked = true;
    box().dispatchEvent(new Event('change'));
    type($('#change'), 'People stopped complaining');
    await settle();
    expect(ctx.store.data.stories[0]).toMatchObject({ noNumber: true, change: 'People stopped complaining' });
    expect($('main').textContent).not.toContain(NO_NUMBER);
    box().checked = false;
    box().dispatchEvent(new Event('change'));
    expect($('main').textContent).toContain(NO_NUMBER);
  });
  it('picks tags, both offered and your own', async () => {
    const ctx = await start('story/new');
    const [first, second] = $$('.tags input[type="checkbox"]');
    for (const box of [first, second]) {
      box.checked = true;
      box.dispatchEvent(new Event('change'));
    }
    second.checked = false;
    second.dispatchEvent(new Event('change'));
    type(labelled('Your own tags'), 'Kafka, kafka, ownership, ', 'change');
    await settle();
    expect(ctx.store.data.stories[0].tags).toEqual(['ownership', 'kafka']);
  });
});
