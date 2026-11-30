/* @layer renderer-components @kind logic */
import { ownerWindowOf } from '../../../primitives/dom/owner-window';
import { EASE_TOKEN, FADE_TOKEN, SLIDE_TOKEN } from './motion.constants';
import type { FlipTiming } from './motion.type';

const flipTiming = (board: HTMLElement): FlipTiming => {
  const style = ownerWindowOf(board).getComputedStyle(board);
  const read = (token: string): KeyframeAnimationOptions => {
    const value = style.getPropertyValue(token).trim();
    const duration = Number.parseFloat(value) * (value.endsWith('ms') ? 1 : 1000) || 0;
    return { duration, easing: style.getPropertyValue(EASE_TOKEN).trim() || 'ease', composite: 'add' };
  };
  return { slide: read(SLIDE_TOKEN), fade: read(FADE_TOKEN) };
};

export { flipTiming };
