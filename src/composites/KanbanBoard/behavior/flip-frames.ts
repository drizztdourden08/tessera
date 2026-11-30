/* @layer renderer-components @kind logic */
import { MIN_SHIFT } from './motion.constants';
import type { FlipBox } from './motion.type';

const flipFrames = (before: FlipBox, now: FlipBox): Keyframe[] | null => {
  const dx = before.x - now.x;
  const dy = before.y - now.y;
  const grown = now.height - before.height;
  const moved = Math.abs(dx) >= MIN_SHIFT || Math.abs(dy) >= MIN_SHIFT;
  if (!moved && grown < MIN_SHIFT) return null;
  const from: Keyframe = { transform: `translate(${dx}px, ${dy}px)` };
  const to: Keyframe = { transform: 'translate(0px, 0px)' };
  if (grown >= MIN_SHIFT) {
    from.clipPath = `inset(0px 0px ${grown}px 0px)`;
    to.clipPath = 'inset(0px 0px 0px 0px)';
  }
  return [from, to];
};

export { flipFrames };
