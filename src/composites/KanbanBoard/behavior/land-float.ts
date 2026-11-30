/* @layer renderer-components @kind logic */
import { ownerWindowOf } from '../../../primitives/dom/owner-window';
import { REDUCED_MOTION_QUERY } from '../../../primitives/dom/reduced-motion.constants';
import { flipTiming } from './flip-timing';
import { LANDING_CARD_SELECTOR } from './motion.constants';

const landFloat = (float: HTMLElement, board: HTMLElement | null, done: () => void): (() => void) => {
  const target = board?.querySelector<HTMLElement>(LANDING_CARD_SELECTOR);
  if (!board || !target || ownerWindowOf(board).matchMedia(REDUCED_MOTION_QUERY).matches) {
    done();
    return () => undefined;
  }
  const from = float.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const move = float.animate(
    [
      { transform: 'translate(0px, 0px)', width: `${from.width}px` },
      { transform: `translate(${to.left - from.left}px, ${to.top - from.top}px)`, width: `${to.width}px` },
    ],
    { ...flipTiming(board).slide, composite: 'replace', fill: 'forwards' },
  );
  move.onfinish = done;
  move.oncancel = done;
  return () => move.cancel();
};

export { landFloat };
