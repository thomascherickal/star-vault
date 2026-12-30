import { h, button } from '../core/dom.js';
import { pinned, MAX_PINS } from '../rules/five.js';
import { readiness } from '../rules/story.js';
import { storyCard } from './story-card.js';
import { togglePin } from './pin.js';

export function fiveScreen(ctx) {
  const { stories, practices, settings } = ctx.store.data;
  const five = pinned(stories);
  const line = (story) =>
    h('ul', { class: 'ready' }, readiness(story, practices, settings.wpm, ctx.now()).map(([label, ok]) =>
      h('li', { class: ok ? 'good' : 'warn' }, h('span', { 'aria-hidden': 'true' }, ok ? '✓ ' : '○ '), `${label}: ${ok ? 'yes' : 'not yet'}`)));
  return [
    h('div', { class: 'row spread' }, h('h1', null, 'My Five'),
      five.length ? button('Print crib sheet', () => ctx.go('print/five'), 'primary') : null),
    h('p', { class: 'lead' }, `${five.length} of ${MAX_PINS} pinned. Give each one a different job requirement.`),
    five.length
      ? h('div', { class: 'grid' }, five.map((s) => storyCard(ctx, s, [line(s), h('div', { class: 'row' }, button('Unpin', () => togglePin(ctx, s.id), '', { 'aria-label': `Unpin ${s.title}` }))])))
      : h('section', { class: 'card empty' }, h('p', null, 'Nothing pinned yet. Open a story and choose Pin to My Five.'), h('a', { class: 'btn primary', href: '#/' }, 'Choose stories')),
  ];
}
