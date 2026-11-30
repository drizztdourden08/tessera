/* @layer renderer-components @kind util */
import { insertionAt } from '../../reorder/insertion-at';
import { RESTING } from './insertion-slot.constants';

const insertionSlot = (list: HTMLElement, y: number, end: number): number => {
  const next = list.querySelectorAll<HTMLElement>(RESTING)[insertionAt(list, RESTING, 'vertical', y)];
  return next ? Number(next.dataset.reorderIndex) : end;
};

export { insertionSlot };
