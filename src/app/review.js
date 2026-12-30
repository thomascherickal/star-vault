import { h, fill, button, field } from '../core/dom.js';
import { newId } from '../core/files.js';
import { clock, overrun, lastTen } from '../rules/practice.js';
import { history } from './history.js';

export function review(ctx, stage, story, seconds) {
  const note = h('input', { autocomplete: 'off' });
  const save = async (rating) => {
    await ctx.store.update((d) => d.practices.push({ id: newId(), storyId: story.id, at: ctx.now(), seconds, rating, note: note.value }));
    fill(stage, h('section', { class: 'card' }, h('h2', null, `Saved: ${clock(seconds)}, ${rating}`), history(lastTen(ctx.store.data.practices, story.id)),
      h('div', { class: 'row' }, button('Practise again', ctx.rerender, 'primary'), h('a', { class: 'btn', href: '#/five' }, 'My Five'))));
  };
  fill(stage, h('section', { class: 'card' },
    h('h2', null, `You took ${clock(seconds)}`),
    h('p', { class: overrun(seconds) ? 'bad' : 'good' }, overrun(seconds) ? `Over by ${clock(overrun(seconds))}.` : 'Inside two minutes.'),
    field('One note for next time (optional)', note),
    h('p', null, 'How did it go?'),
    h('div', { class: 'row' }, ['Smooth', 'OK', 'Shaky'].map((r) => button(r, () => save(r), r === 'Smooth' ? 'primary' : '')))));
}
