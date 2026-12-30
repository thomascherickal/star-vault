import { describe, it, expect } from 'vitest';
import { hasNumber } from '../../src/rules/number.js';
import { speaking, countWords } from '../../src/rules/speaking.js';
import { elapsedSeconds, clock, overrun } from '../../src/rules/practice.js';

const words = (n) => ({ situation: 'word '.repeat(n), task: '', action: '', result: '' });

describe('worked examples: number check', () => {
  it.each([
    ['I improved the pipeline', false],
    ['I cut build time from 40 minutes to 9', true],
    ['In 2024 I led the migration', false],
    ['Upgraded the service to Python 3.12', false],
    ['Cut latency from 1.2 to 0.4 seconds', true],
    ['Support tickets fell by half', true],
    ['It became one of the best tools we had', false],
  ])('%s', (text, pass) => expect(hasNumber(text)).toBe(pass));
});

describe('worked examples: speaking time and practice', () => {
  it('195 words is 90 seconds, Comfortable', () => expect(speaking(words(195), 130)).toMatchObject({ seconds: 90, verdict: 'Comfortable' }));
  it('260 words is 120 seconds, Tight', () => expect(speaking(words(260), 130)).toMatchObject({ seconds: 120, verdict: 'Tight', cut: 0 }));
  it('261 words is 121 seconds, Too long, cut 1', () => expect(speaking(words(261), 130)).toMatchObject({ seconds: 121, verdict: 'Too long', cut: 1 }));
  it('10:00:00 to 10:02:07 records 2:07 with 0:07 over', () => {
    const seconds = elapsedSeconds(new Date(2027, 0, 1, 10, 0, 0), new Date(2027, 0, 1, 10, 2, 7));
    expect([clock(seconds), clock(overrun(seconds))]).toEqual(['2:07', '0:07']);
  });
  it('bands change at 105 and 106 seconds, counting only words', () => {
    expect(speaking(words(105), 60).verdict).toBe('Comfortable');
    expect(speaking(words(106), 60).verdict).toBe('Tight');
    expect(countWords('a - b , 3x ...')).toBe(3);
    expect(speaking({}, 130).seconds).toBe(0);
  });
});

describe('number check edges', () => {
  it.each(['Shipped v2', 'Moved to v3.1', 'Done on 2024-03-05', 'On 5/3/24 we shipped', 'Since 12 March 2024', 'Since March 12, 2024', 'Between 1950 and 2099', 'Someone did it', 'Built it in Node 18.19.1'])(
    'does not count: %s', (text) => expect(hasNumber(text)).toBe(false));
  it.each(['Saved $2000', 'Served 2000% more', 'Reached 2,000 users', 'Grew 3x', 'Grew 2.5x', 'A DOZEN teams', 'Twice as fast', 'Zero outages', 'Cut Latency 1.5% more', 'Handled 1900 tickets'])(
    'counts: %s', (text) => expect(hasNumber(text)).toBe(true));
  it('copes with nothing', () => expect(hasNumber()).toBe(false));
});
