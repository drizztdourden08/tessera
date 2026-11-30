/* @layer renderer-components @kind util */
import type { ActiveBox } from './active-box.type';
import { ownerWindowOf } from './owner-window';

const activeBoxOf = (track: HTMLElement, item: HTMLElement | null): ActiveBox | null => {
  if (!item) return null;
  const rtl = ownerWindowOf(track).getComputedStyle(track).direction === 'rtl';
  const trackRect = track.getBoundingClientRect();
  const itemRect = item.getBoundingClientRect();
  const left = itemRect.left - trackRect.left - track.clientLeft;
  const innerRight = trackRect.right - (track.offsetWidth - track.clientWidth - track.clientLeft);
  return { left, start: rtl ? innerRight - itemRect.right : left, size: itemRect.width };
};

export { activeBoxOf };
