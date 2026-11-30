/* @layer renderer-components @kind logic */
import { ownerWindowOf } from '../../../primitives/dom/owner-window';
import { REDUCED_MOTION_QUERY } from '../../../primitives/dom/reduced-motion.constants';
import { fadeOut } from './fade-out';
import { flipSnapshot } from './flip-snapshot';
import { flipTiming } from './flip-timing';
import { GHOST_ID } from './frame-parts.constants';
import type { FlipSnapshot } from './motion.type';
import { settleEntry } from './settle-entry';

const playFlip = (board: HTMLElement, before: FlipSnapshot): FlipSnapshot => {
  const now = flipSnapshot(board);
  if (before.size === 0 || ownerWindowOf(board).matchMedia(REDUCED_MOTION_QUERY).matches) return now;
  const timing = flipTiming(board);
  now.forEach((entry, key) => settleEntry(key, entry, before.get(key), timing));
  before.forEach((entry, key) => {
    if (key !== GHOST_ID && !now.has(key) && !entry.node.isConnected) fadeOut(entry, timing.fade);
  });
  return now;
};

export { playFlip };
