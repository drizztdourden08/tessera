/* @layer renderer-components @kind util */
import { insertionAt } from '../../reorder/insertion-at';
import { ITEM_SELECTOR } from '../../reorder/reorder-item.constants';

const RESTING = `${ITEM_SELECTOR}:not([data-lifted='yes'])`;

const insertionSlot = (list: HTMLElement, y: number, end: number): number => {
  const next = list.querySelectorAll<HTMLElement>(RESTING)[insertionAt(list, RESTING, 'vertical', y)];
  return next ? Number(next.dataset.reorderIndex) : end;
};

export { insertionSlot };
