import { h, button } from '../core/dom.js';
import { missingParts } from '../rules/story.js';
import { speaking } from '../rules/speaking.js';
import { hasNumber } from '../rules/number.js';
import { clock } from '../rules/practice.js';

export function storyCard(ctx, story, extra) {
  const missing = missingParts(story);
  const time = speaking(story, ctx.store.data.settings.wpm);
  return h('article', { class: 'card story' },
    h('h2', null, h('a', { href: `#/story/${story.id}` }, story.title.trim() || 'Untitled story')),
    h('p', { class: 'lead' }, story.requirement || 'No requirement yet'),
    h('div', { class: 'row' },
      missing.length ? h('span', { class: 'chip warn' }, 'Draft') : null,
      h('span', { class: `chip ${time.tone}` }, `${time.verdict} ${clock(time.seconds)}`),
      hasNumber(story.result) ? h('span', { class: 'chip good' }, 'Has a number') : h('span', { class: 'chip warn' }, story.noNumber ? 'No honest number' : 'No number yet')),
    missing.length ? h('p', { class: 'hint' }, `Missing: ${missing.join(', ')}`) : null,
    extra,
    h('div', { class: 'row' }, button('Practise', () => ctx.go(`practice/${story.id}`), '', { 'aria-label': `Practise ${story.title}` })));
}
