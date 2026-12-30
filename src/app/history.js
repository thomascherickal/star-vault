import { h } from '../core/dom.js';
import { clock } from '../rules/practice.js';

const SVG = 'http://www.w3.org/2000/svg';
const svg = (tag, attrs) => {
  const el = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
};

/** A small bar chart of the last ten times, plus the same numbers as a table. */
export function history(runs) {
  if (!runs.length) return h('p', { class: 'lead' }, 'No practice yet.');
  const top = Math.max(150, ...runs.map((r) => r.seconds));
  const chart = svg('svg', { viewBox: '0 0 200 80', class: 'chart', 'aria-hidden': 'true' });
  runs.forEach((r, i) => {
    const height = (r.seconds / top) * 76;
    chart.append(svg('rect', { x: i * 20 + 3, y: 80 - height, width: 14, height, rx: 2, class: r.seconds > 120 ? 'over-bar' : 'ok-bar' }));
  });
  chart.append(svg('line', { x1: 0, x2: 200, y1: 80 - (120 / top) * 76, y2: 80 - (120 / top) * 76, class: 'limit' }));
  return h('div', null, chart, h('p', { class: 'hint' }, 'Dashed line: two minutes.'),
    h('table', null, h('thead', null, h('tr', null, h('th', null, 'Run'), h('th', null, 'Time'), h('th', null, 'Rating'), h('th', null, 'Note'))),
      h('tbody', null, runs.map((r, i) => h('tr', null, h('td', null, i + 1), h('td', null, clock(r.seconds)), h('td', null, r.rating), h('td', null, r.note))))));
}
