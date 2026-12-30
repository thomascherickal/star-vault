import { DELIVERY } from './sample-stories-delivery.js';
import { PEOPLE } from './sample-stories-people.js';
import { CRAFT } from './sample-stories-craft.js';
import { RUNS } from './sample-practices.js';

const DAY = 86400000;

const story = (id, title, requirement, tags, pinned, [situation, task, action, result], extra = {}) =>
  ({ id: `sample-${id}`, title, requirement, tags, pinned, situation, task, action, result, link: '', noNumber: false, change: '', ...extra, sample: true });

export function sample(now) {
  const stories = [
    story('build', 'The slow build', 'CI/CD', ['ownership', 'initiative', 'delivery'], true, [
      'Our team of six waited on a slow build before every merge, and people had started batching changes to avoid it.',
      'Nobody owned the pipeline, so I asked to take it on alongside my sprint work.',
      'I profiled each stage, cached dependencies, split the tests into four parallel jobs and removed two steps that checked the same thing.',
      'I cut build time from 40 minutes to 9, and we went from two merges a day to seven.',
    ]),
    story('outage', 'The midnight outage', 'Incident response', ['pressure', 'ownership', 'customer'], true, [
      'Checkout started failing late on a Friday and I was the only backend engineer awake.',
      'I had to restore payments first and find the cause second.',
      'I rolled back the last release, posted an update every fifteen minutes, then traced the fault to an exhausted connection pool.',
      'Payments were back in 22 minutes and the fix has held since.',
    ]),
    story('mentor', 'Helping a new joiner', 'Mentoring', ['mentoring', 'leadership', 'teamwork'], false, [
      'A new developer had been stuck for a week and was afraid to ask questions.',
      'I wanted them shipping with confidence.',
      'I paired with them each morning for half an hour and let them drive while I asked questions.',
      'They merged their first change and have been much happier since.',
    ]),
    ...[...DELIVERY, ...PEOPLE, ...CRAFT].map((row) => story(...row)),
  ];
  const stamped = stories.map((s, i) => ({ ...s, createdAt: now - (i + 3) * DAY, updatedAt: now - (i + 3) * DAY }));
  const practices = [[1, 141], [2, 128], [3, 117], [4, 112]].map(([n, seconds]) => ({
    id: `sample-p${n}`, storyId: 'sample-build', at: now - (6 - n) * DAY, seconds,
    rating: seconds > 120 ? 'Shaky' : 'Smooth', note: '', sample: true,
  }));
  const runs = RUNS.map(([key, days, seconds, rating, note = ''], i) => ({
    id: `sample-p${i + 5}`, storyId: `sample-${key}`, at: now - days * DAY - (i % 5) * 3600000, seconds, rating, note, sample: true,
  }));
  return { stories: stamped, practices: [...practices, ...runs] };
}
