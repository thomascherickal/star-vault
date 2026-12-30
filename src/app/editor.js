import { h, fill, button } from '../core/dom.js';
import { newId, copyText } from '../core/files.js';
import { plainText } from '../rules/story.js';
import { HINTS, textInput, tagPicker } from './editor-fields.js';
import { meter, numberCheck } from './meter.js';
import { autosaver } from '../ui/autosave.js';
import { togglePin } from './pin.js';
import { removeStory } from './remove.js';
import { history } from './history.js';
import { lastTen } from '../rules/practice.js';

const blank = (now) => ({ id: newId(), title: '', situation: '', task: '', action: '', result: '', requirement: '', tags: [], link: '', noNumber: false, change: '', pinned: false, createdAt: now });

export function editorScreen(ctx, [id]) {
  const found = ctx.store.data.stories.find((s) => s.id === id);
  if (!found && id !== 'new') return [h('h1', null, 'That story is gone'), h('a', { href: '#/' }, 'Back to your stories')];
  const draft = structuredClone(found ?? blank(ctx.now()));
  const save = () => ctx.store.update((d) => {
    const i = d.stories.findIndex((s) => s.id === draft.id);
    const record = { ...draft, pinned: d.stories[i]?.pinned ?? false, updatedAt: ctx.now() };
    if (i < 0) d.stories.push(record);
    else d.stories[i] = record;
    ctx.app.repair(d);
  }).then(() => {
    saved.textContent = 'Saved';
    if (!found && ctx.win.location.hash === '#/story/new') ctx.win.history.replaceState(null, '', `#/story/${draft.id}`);
  });
  const auto = autosaver(ctx, save);
  const saved = h('span', { class: 'lead', 'aria-live': 'polite' }, found ? 'Saved' : 'Not saved yet');
  const side = h('aside', { class: 'card side' });
  const check = h('div');
  const wpm = ctx.store.data.settings.wpm;
  const touch = () => {
    saved.textContent = 'Saving';
    fill(side, meter(draft, wpm));
    auto.touch();
  };
  const refresh = () => {
    fill(side, meter(draft, wpm));
    fill(check, numberCheck(draft, changed, touch));
  };
  function changed() {
    touch();
    fill(check, numberCheck(draft, changed, touch));
  }
  const input = (key, label, hint, rows) => textInput(draft, key, label, hint, key === 'result' ? changed : touch, rows);
  refresh();
  const actions = h('div', { class: 'row' },
    button('Copy as text', async () => ctx.toast((await copyText(plainText(draft))) ? 'Story copied.' : 'Copying is blocked here. Select the text instead.')),
    button('Print or save PDF', async () => { await auto.flush(); ctx.go(`print/story/${draft.id}`); }),
    button('Practise', async () => { auto.touch(); await auto.flush(); ctx.go(`practice/${draft.id}`); }),
    button('Pin to My Five', async () => { auto.touch(); await auto.flush(); togglePin(ctx, draft.id); }),
    button('Delete story', async () => { await auto.flush(); removeStory(ctx, draft.id); }, 'danger'));
  return [
    h('div', { class: 'row spread' }, h('h1', null, found ? 'Edit story' : 'New story'), saved),
    h('div', { class: 'editor' },
      h('form', { onsubmit: (e) => e.preventDefault() },
        input('title', 'Title', 'A name you will recognise in a hurry.'),
        Object.entries(HINTS).map(([key, [label, hint]]) => input(key, label, hint, 4)),
        check,
        input('requirement', 'Job requirement it proves', 'Copy the words from the job posting.'),
        tagPicker(draft, changed),
        input('link', 'Link to the evidence (optional)')),
      side),
    actions,
    found ? h('section', { class: 'card' }, h('h2', null, 'Last ten practice times'), history(lastTen(ctx.store.data.practices, draft.id))) : null,
  ];
}
