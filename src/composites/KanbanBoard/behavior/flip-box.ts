/* @layer renderer-components @kind logic */
import type { FlipBox } from './motion.type';

const flipBox = (node: HTMLElement): FlipBox => {
  let x = 0;
  let y = 0;
  let step: HTMLElement | null = node;
  while (step) {
    x += step.offsetLeft;
    y += step.offsetTop;
    step = step.offsetParent as HTMLElement | null;
  }
  return { x, y, width: node.offsetWidth, height: node.offsetHeight };
};

export { flipBox };
