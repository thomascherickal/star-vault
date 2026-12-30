import { h, button } from '../core/dom.js';
import { pinned } from '../rules/five.js';
import { firstWords } from '../rules/story.js';
import { STAR } from '../rules/speaking.js';

const labels = { situation: 'Situation', task: 'Task', action: 'Action', result: 'Result' };

const page = (s) =>
  h('article', { class: 'card sheet' }, h('h2', null, s.title || 'Untitled story'), h('p', null, `Proves: ${s.requirement}`),
    STAR.map((k) => [h('h3', null, labels[k]), h('p', { class: 'pre' }, s[k])]),
    s.noNumber && s.change ? [h('h3', null, 'What changed'), h('p', null, s.change)] : null,
    s.link ? h('p', null, `Evidence: ${s.link}`) : null);

const crib = (five) =>
  h('div', { class: 'crib' }, five.map((s) => h('section', null, h('h2', null, `${s.requirement}: ${s.title}`),
    h('p', null, STAR.slice(0, 3).map((k) => `${labels[k][0]}: ${firstWords(s[k], 12)}`).join(' / ')),
    h('p', null, h('strong', null, `Result: ${s.result}`)))));

export function printScreen(ctx, [what, id]) {
  const { stories } = ctx.store.data;
  const chosen = what === 'story' ? stories.filter((s) => s.id === id) : stories;
  return [
    h('div', { class: 'row no-print' },
      button('Print or save as PDF', () => ctx.win.print(), 'primary'),
      h('a', { class: 'btn', href: what === 'five' ? '#/five' : '#/' }, 'Back')),
    what === 'five' ? [h('h1', null, 'My Five crib sheet'), crib(pinned(stories))] : chosen.map(page),
  ];
}
