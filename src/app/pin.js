import { h, button } from '../core/dom.js';
import { pinCheck } from '../rules/five.js';
import { choose } from '../ui/dialog.js';

function setPins(ctx, on, off) {
  return ctx.store.update((d) => {
    for (const s of d.stories) {
      if (s.id === off) s.pinned = false;
      if (s.id === on) s.pinned = true;
    }
  }).then(ctx.rerender);
}

/** Pins or unpins. A sixth story, or a repeated requirement, asks which one to swap out. */
export function togglePin(ctx, id) {
  const { stories } = ctx.store.data;
  const story = stories.find((s) => s.id === id);
  if (!story) return ctx.toast('Write something first.');
  if (story.pinned) return setPins(ctx, null, id);
  const check = pinCheck(stories, story);
  if (check.needs) return ctx.toast('Add the job requirement this story proves first.');
  if (check.ok) return setPins(ctx, id).then(() => ctx.toast('Pinned to My Five.'));
  const why = check.why === 'full'
    ? 'My Five is full. Which story should make room?'
    : 'Another pinned story proves the same requirement. Swap it out?';
  return choose('Swap a story', h('p', null, why), (close) =>
    check.swap.map((other) => button(`Swap out ${other.title || 'Untitled story'}`, () => { close(); setPins(ctx, id, other.id); })));
}
