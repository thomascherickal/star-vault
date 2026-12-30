import { h, fill, button, field, select } from '../core/dom.js';
import { QUESTIONS } from '../rules/questions.js';
import { pinned } from '../rules/five.js';
import { pickStory } from '../rules/practice.js';
import { runTimer } from './timer.js';

function setup(ctx, stage, storyId, questionId) {
  const { stories, practices } = ctx.store.data;
  const chosen = { story: storyId ?? stories[0].id, question: questionId ?? '' };
  const storySelect = select(chosen.story, stories.map((s) => [s.id, s.title || 'Untitled story']), { onchange: (e) => { chosen.story = e.target.value; } });
  const start = (id) => runTimer(ctx, stage, stories.find((s) => s.id === id), QUESTIONS.find((q) => q.id === chosen.question));
  const surprise = () => {
    const five = pinned(stories);
    start(pickStory(five.length ? five : stories, practices, ctx.now(), Math.random).id);
  };
  fill(stage, h('section', { class: 'card' },
    field('Question', select(chosen.question, [['', 'No question, just the story'], ...QUESTIONS.map((q) => [q.id, q.text])], { onchange: (e) => { chosen.question = e.target.value; } })),
    field('Story', storySelect),
    h('div', { class: 'row' }, button('Start', () => start(chosen.story), 'primary'), button('Choose from My Five', surprise))));
}

export function practiceScreen(ctx, [storyId, questionId]) {
  const stage = h('div', { class: 'practice' });
  const { stories } = ctx.store.data;
  if (!stories.length) {
    stage.append(h('section', { class: 'card empty' }, h('p', null, 'Write a story first, then rehearse it here.'), h('a', { class: 'btn primary', href: '#/story/new' }, 'Write a story')));
  } else {
    setup(ctx, stage, stories.some((s) => s.id === storyId) ? storyId : undefined, questionId);
  }
  return [h('h1', null, 'Timed practice'), stage];
}
