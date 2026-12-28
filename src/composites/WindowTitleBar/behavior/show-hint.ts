/* @layer renderer-components @kind logic */
import { PEEK_HINT_IDLE_MS } from '../WindowTitleBar.constants';
import { cancelHide } from './cancel-hide';
import type { HideTimer } from './hide-timer.type';

const showHint = (timer: HideTimer, setHinting: (hinting: boolean) => void): void => {
  cancelHide(timer);
  setHinting(true);
  timer.current = setTimeout(() => {
    timer.current = undefined;
    setHinting(false);
  }, PEEK_HINT_IDLE_MS);
};

export { showHint };
