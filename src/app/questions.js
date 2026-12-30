import { h } from '../core/dom.js';
import { QUESTIONS } from '../rules/questions.js';
import { matchStories, missingKind } from '../rules/find.js';
import { storyCard } from './story-card.js';

function answers(ctx, question) {
  const { stories, practices } = ctx.store.data;
  const matches = matchStories(question, stories, practices);
  return [
    h('a', { href: '#/questions' }, 'All questions'),
    h('h1', null, question.text),
    h('p', { class: 'row' }, question.tags.map((t) => h('span', { class: 'chip' }, t))),
    matches.length
      ? h('div', { class: 'grid' }, matches.map(({ story, shared }) => storyCard(ctx, story, [
        h('p', { class: 'hint' }, `${shared} shared ${shared === 1 ? 'tag' : 'tags'}`),
        h('a', { class: 'btn primary', href: `#/practice/${story.id}/${question.id}` }, 'Rehearse this answer'),
      ])))
      : h('section', { class: 'card empty' }, h('p', null, missingKind(question)), h('a', { class: 'btn primary', href: '#/story/new' }, 'Write one')),
  ];
}

export function questionsScreen(ctx, [id]) {
  const question = QUESTIONS.find((q) => q.id === id);
  if (question) return answers(ctx, question);
  const groups = [...new Set(QUESTIONS.map((q) => q.group))];
  return [
    h('h1', null, 'Questions'),
    h('p', { class: 'lead' }, 'Tap a question to see which of your stories answers it.'),
    groups.map((group) => h('section', { class: 'card' }, h('h2', null, group),
      h('ul', { class: 'questions' }, QUESTIONS.filter((q) => q.group === group).map((q) => h('li', null, h('a', { href: `#/questions/${q.id}` }, q.text)))))),
  ];
}
