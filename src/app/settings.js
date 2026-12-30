import { h, field } from '../core/dom.js';

export function settingsScreen(ctx) {
  const { wpm } = ctx.store.data.settings;
  const shown = h('strong', null, `${wpm} words a minute`);
  const input = h('input', {
    type: 'range', min: 100, max: 180, step: 5, value: wpm,
    oninput: (e) => { shown.textContent = `${e.target.value} words a minute`; },
    onchange: (e) => ctx.store.update((d) => { d.settings.wpm = Math.min(180, Math.max(100, Number(e.target.value))); }),
  });
  return [
    h('h1', null, 'Settings'),
    h('section', { class: 'card' }, field('Your speaking speed', input, 'Used to estimate how long each story takes to say.'), h('p', null, shown)),
    h('p', null, h('a', { href: '#/data' }, 'Export, import or delete your data')),
  ];
}
