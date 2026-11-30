/* @layer renderer-components @kind logic */
import { flipFrames } from './flip-frames';
import { GHOST_ID } from './frame-parts.constants';
import type { FlipEntry, FlipTiming } from './motion.type';

const settleEntry = (key: string, now: FlipEntry, before: FlipEntry | undefined, timing: FlipTiming): void => {
  if (now.box.height === 0) return;
  if (!before || before.box.height === 0) {
    const quiet = key === GHOST_ID || now.node.hasAttribute('data-landing');
    if (!quiet) now.node.animate([{ opacity: 0 }, { opacity: 1 }], timing.fade);
    return;
  }
  const frames = flipFrames(before.box, now.box);
  if (frames) now.node.animate(frames, timing.slide);
};

export { settleEntry };
