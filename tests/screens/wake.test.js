import { describe, it, expect, afterEach, vi } from 'vitest';
import { start, go, $, $$, click, labelled, type, settle } from './helpers.js';

afterEach(() => vi.useRealTimers());
const after = (ms) => vi.advanceTimersByTimeAsync(ms);
const wake = () => {
  const lock = { release: vi.fn(async () => {}) };
  return { lock, wakeLock: { request: vi.fn(async () => lock) } };
};

describe('keeping the screen awake', () => {
  it('asks again on return, and copes with refusal', async () => {
    const { keepAwake } = await import('../../src/app/wake.js');
    const { lock, wakeLock } = wake();
    const doc = Object.assign(new EventTarget(), { visibilityState: 'hidden' });
    const awake = keepAwake({ document: doc, navigator: { wakeLock } });
    expect(wakeLock.request).not.toHaveBeenCalled();
    doc.visibilityState = 'visible';
    doc.dispatchEvent(new Event('visibilitychange'));
    await Promise.resolve();
    expect(wakeLock.request).toHaveBeenCalledTimes(1);
    lock.release.mockRejectedValueOnce(new Error('gone'));
    awake.release();
    keepAwake({ document: doc, navigator: { wakeLock: { request: async () => { throw new Error('no'); } } } }).release();
    keepAwake({ document: doc, navigator: {} }).release();
    const late = wake();
    keepAwake({ document: doc, navigator: { wakeLock: late.wakeLock } }).release();
    await new Promise((r) => setImmediate(r));
    expect(late.lock.release).toHaveBeenCalled();
  });
});

describe('history', () => {
  it('says when there is none and colours runs over two minutes', async () => {
    const { history } = await import('../../src/app/history.js');
    expect(history([]).textContent).toBe('No practice yet.');
    expect(history([{ seconds: 160, rating: 'OK', note: '' }]).querySelector('.over-bar')).not.toBeNull();
  });
});
