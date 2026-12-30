import { h, fill, field, select, button } from '../core/dom.js';
import { search } from '../rules/find.js';
import { TAGS } from '../rules/questions.js';
import { storyCard } from './story-card.js';

export function loadSample(ctx) {
  return ctx.store.update((d) => {
    const extra = ctx.app.sample(ctx.now());
    for (const [name, records] of Object.entries(extra)) d[name].push(...records);
    ctx.app.repair(d);
  }).then(ctx.rerender);
}

const emptyState = (ctx) =>
  h('section', { class: 'card empty' },
    h('h2', null, 'Your vault is empty'),
    h('p', null, 'Write one story about something you did. Ten minutes is enough, and it can start rough.'),
    h('div', { class: 'row' }, button('Write my first story', () => ctx.go('story/new'), 'primary'), button('Try sample data', () => loadSample(ctx))));

export function storiesScreen(ctx) {
  const { stories, practices } = ctx.store.data;
  if (!stories.length) return [h('h1', null, 'Your stories'), emptyState(ctx)];
  const filters = { q: '', tag: '', requirement: '', draft: false, stale: false };
  const list = h('div', { class: 'grid' });
  const count = h('p', { class: 'lead', 'aria-live': 'polite' });
  const draw = () => {
    const found = search(stories, practices, filters, ctx.now());
    count.textContent = `${found.length} of ${stories.length} stories`;
    fill(list, found.map((s) => storyCard(ctx, s)));
  };
  const set = (key, value) => { filters[key] = value; draw(); };
  const requirements = [...new Set(stories.map((s) => s.requirement).filter(Boolean))].sort();
  const toggle = (key, label) => h('label', { class: 'check' }, h('input', { type: 'checkbox', onchange: (e) => set(key, e.target.checked) }), label);
  draw();
  return [
    h('div', { class: 'row spread' }, h('h1', null, 'Your stories'), button('New story', () => ctx.go('story/new'), 'primary')),
    h('section', { class: 'card filters' },
      field('Search every field', h('input', { type: 'search', oninput: (e) => set('q', e.target.value) })),
      h('div', { class: 'row' },
        h('label', null, h('span', { class: 'sr' }, 'Tag'), select('', [['', 'Any tag'], ...TAGS], { onchange: (e) => set('tag', e.target.value) })),
        h('label', null, h('span', { class: 'sr' }, 'Job requirement'), select('', [['', 'Any requirement'], ...requirements], { onchange: (e) => set('requirement', e.target.value) })),
        toggle('draft', 'Drafts only'), toggle('stale', 'Not practised lately'))),
    count, list,
  ];
}
