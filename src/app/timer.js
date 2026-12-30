import { h, fill, button } from '../core/dom.js';
import { elapsedSeconds, clock, overrun, MARKS } from '../rules/practice.js';
import { firstWords } from '../rules/story.js';
import { STAR } from '../rules/speaking.js';
import { keepAwake } from './wake.js';
import { review } from './review.js';

const LABELS = { situation: 'Situation', task: 'Task', action: 'Action', result: 'Result' };

const script = (story, full) =>
  STAR.map((key) => h('section', null, h('h3', null, LABELS[key]), h('p', { class: 'pre' }, full ? story[key] : `${firstWords(story[key])} ...`)));

function running(ctx, stage, story, question, awake) {
  const started = ctx.now();
  const time = h('p', { class: 'timer', role: 'timer' }, '0:00');
  const over = h('p', { class: 'over', 'aria-live': 'polite' });
  const bar = h('progress', { max: 150, value: 0, 'aria-label': 'Time, marked at 1:45 and 2:00' });
  const words = h('div', { class: 'card script' });
  let full = false;
  const view = button('Show full text', () => {
    full = !full;
    view.textContent = full ? 'Show prompts only' : 'Show full text';
    fill(words, script(story, full));
  });
  const marked = new Set();
  const tick = () => {
    const seconds = elapsedSeconds(started, ctx.now());
    time.textContent = clock(seconds);
    bar.value = Math.min(seconds, 150);
    time.classList.toggle('bad', seconds > 120);
    time.classList.toggle('warn', seconds >= 105 && seconds <= 120);
    over.textContent = overrun(seconds) ? `Over two minutes by ${clock(overrun(seconds))}` : '';
    for (const mark of MARKS) {
      if (seconds >= mark && !marked.has(mark)) {
        marked.add(mark);
        ctx.announce(`${clock(mark)} passed`);
      }
    }
  };
  const interval = setInterval(tick, 200);
  const shown = () => tick();
  ctx.win.document.addEventListener('visibilitychange', shown);
  const end = () => {
    clearInterval(interval);
    ctx.win.document.removeEventListener('visibilitychange', shown);
    awake.release();
  };
  ctx.onLeave(end);
  const stop = button('Stop', () => {
    const seconds = elapsedSeconds(started, ctx.now());
    end();
    review(ctx, stage, story, seconds);
  }, 'primary big');
  words.append(...script(story, false));
  fill(stage, question ? h('h2', null, question.text) : h('h2', null, story.title),
    time, h('div', { class: 'marks' }, bar, h('span', { class: 'm105' }, '1:45'), h('span', { class: 'm120' }, '2:00')), over,
    h('div', { class: 'row' }, stop, view), words);
  stop.focus();
}

/** Three seconds of countdown, then the timer. */
export function runTimer(ctx, stage, story, question) {
  const awake = keepAwake(ctx.win);
  const began = ctx.now();
  const count = h('p', { class: 'timer', role: 'status' }, '3');
  fill(stage, h('p', { class: 'lead' }, 'Breathe. Start in'), count);
  const interval = setInterval(() => {
    const left = 3 - elapsedSeconds(began, ctx.now());
    count.textContent = String(Math.max(left, 1));
    if (left > 0) return;
    clearInterval(interval);
    running(ctx, stage, story, question, awake);
  }, 100);
  ctx.onLeave(() => {
    clearInterval(interval);
    awake.release();
  });
}
