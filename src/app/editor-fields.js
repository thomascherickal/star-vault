import { h, field } from '../core/dom.js';
import { TAGS } from '../rules/questions.js';

export const HINTS = {
  situation: ['Situation', 'Where were you and what was at stake? Two sentences.'],
  task: ['Task', 'What was yours to do?'],
  action: ['Action', 'Say I, not we. What did you decide?'],
  result: ['Result', 'What changed? How much, how fast or how often?'],
};

export const textInput = (draft, key, label, hint, onchange, rows) => {
  const control = h(rows ? 'textarea' : 'input', {
    name: key, rows, value: draft[key], autocomplete: 'off',
    oninput: (e) => { draft[key] = e.target.value; onchange(); },
  });
  return field(label, control, hint);
};

export function tagPicker(draft, onchange) {
  const box = (tag) =>
    h('label', { class: 'check tag' },
      h('input', {
        type: 'checkbox', checked: draft.tags.includes(tag),
        onchange: (e) => { draft.tags = e.target.checked ? [...draft.tags, tag] : draft.tags.filter((t) => t !== tag); onchange(); },
      }), tag);
  const own = h('input', {
    value: draft.tags.filter((t) => !TAGS.includes(t)).join(', '),
    onchange: (e) => {
      const typed = e.target.value.split(',').map((t) => t.trim().toLowerCase()).filter((t) => t && !TAGS.includes(t));
      draft.tags = [...draft.tags.filter((t) => TAGS.includes(t)), ...new Set(typed)];
      onchange();
    },
  });
  return h('fieldset', { class: 'tags' }, h('legend', null, 'Tags'), h('div', { class: 'row' }, TAGS.map(box)), field('Your own tags, separated by commas', own));
}
