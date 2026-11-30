/* @layer renderer-components @kind logic */
import { flipBox } from './flip-box';
import { FLIP_ATTRIBUTE, FLIP_SELECTOR } from './motion.constants';
import type { FlipEntry, FlipSnapshot } from './motion.type';

const flipSnapshot = (board: HTMLElement): FlipSnapshot => {
  const entries = new Map<string, FlipEntry>();
  board.querySelectorAll<HTMLElement>(FLIP_SELECTOR).forEach((node) => {
    const key = node.getAttribute(FLIP_ATTRIBUTE);
    if (!key) return;
    const view = node.getBoundingClientRect();
    entries.set(key, { box: flipBox(node), view: { left: view.left, top: view.top }, node, parent: node.parentElement, next: node.nextSibling });
  });
  return entries;
};

export { flipSnapshot };
