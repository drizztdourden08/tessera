/* @layer renderer-components @kind logic */
import type { HideTimer } from './hide-timer.type';

const scheduleHide = (timer: HideTimer, setPeeking: (peeking: boolean) => void, lingerMs: number): void => {
  if (timer.current !== undefined) return;
  timer.current = setTimeout(() => {
    timer.current = undefined;
    setPeeking(false);
  }, lingerMs);
};

export { scheduleHide };
