/* @layer renderer-components @kind util */
import { faceBox } from './face-box';
import { RESTING } from './insertion-slot.constants';

const insertionSlot = (list: HTMLElement, y: number, end: number): number => {
  const next = [...list.querySelectorAll<HTMLElement>(RESTING)].find((item) => {
    const box = faceBox(item);
    return y < box.top + box.height / 2;
  });
  return next ? Number(next.dataset.reorderIndex) : end;
};

export { insertionSlot };
