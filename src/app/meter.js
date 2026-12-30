import { h } from '../core/dom.js';
import { speaking, LIMIT } from '../rules/speaking.js';
import { hasNumber, NO_NUMBER } from '../rules/number.js';
import { missingParts } from '../rules/story.js';
import { clock } from '../rules/practice.js';

export function meter(story, wpm) {
  const time = speaking(story, wpm);
  const missing = missingParts(story);
  return [
    h('p', { class: `time ${time.tone}` }, h('strong', null, clock(time.seconds)), ' ', time.verdict),
    h('progress', { max: LIMIT, value: Math.min(time.seconds, LIMIT), 'aria-label': 'Speaking time out of two minutes' }),
    h('p', { class: 'hint' }, `${time.words} words at ${wpm} a minute.`),
    time.cut ? h('p', { class: 'bad' }, `Cut ${time.cut} ${time.cut === 1 ? 'word' : 'words'} to reach two minutes.`) : null,
    missing.length ? h('p', { class: 'warn' }, `Draft. Missing: ${missing.join(', ')}.`) : h('p', { class: 'good' }, 'All parts are filled in.'),
  ];
}

export function numberCheck(story, onchange, ontype) {
  if (hasNumber(story.result)) return h('p', { class: 'note good' }, 'Your result has a number.');
  const change = h('textarea', { id: 'change', rows: 2, value: story.change, oninput: (e) => { story.change = e.target.value; ontype(); } });
  return h('div', { class: `note ${story.noNumber ? '' : 'warn'}` },
    story.noNumber ? null : h('p', { role: 'status' }, NO_NUMBER),
    h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: story.noNumber, onchange: (e) => { story.noNumber = e.target.checked; onchange(); } }), 'No honest number exists'),
    story.noNumber ? [h('label', { for: 'change' }, 'Describe the change in plain words'), change] : null);
}
