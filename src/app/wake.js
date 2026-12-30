/** Keeps the screen on where the browser allows, and asks again after the tab returns. */
export function keepAwake(win) {
  let lock = null;
  let done = false;
  const request = async () => {
    if (done || win.document.visibilityState === 'hidden') return;
    try {
      lock = await win.navigator.wakeLock?.request('screen');
      if (done) await lock?.release();
    } catch {
      /* low battery or not allowed: the timer still works */
    }
  };
  win.document.addEventListener('visibilitychange', request);
  request();
  return {
    release() {
      done = true;
      win.document.removeEventListener('visibilitychange', request);
      lock?.release().catch(() => {});
    },
  };
}
