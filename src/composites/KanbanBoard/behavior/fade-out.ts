/* @layer renderer-components @kind logic */
import { FLIP_ATTRIBUTE, LEAVING_CLASS } from './motion.constants';
import type { FlipEntry } from './motion.type';

const fadeOut = ({ node, parent, next, view, box }: FlipEntry, timing: KeyframeAnimationOptions): void => {
  if (!parent?.isConnected || box.height === 0) return;
  node.removeAttribute(FLIP_ATTRIBUTE);
  node.removeAttribute('data-reorder-index');
  node.setAttribute('aria-hidden', 'true');
  node.classList.add(LEAVING_CLASS);
  parent.insertBefore(node, next?.parentNode === parent ? next : null);
  const place = { left: `${view.left}px`, top: `${view.top}px`, width: `${box.width}px` };
  const gone = node.animate([{ ...place, opacity: 1 }, { ...place, opacity: 0 }], { ...timing, composite: 'replace', fill: 'forwards' });
  gone.onfinish = () => node.remove();
};

export { fadeOut };
