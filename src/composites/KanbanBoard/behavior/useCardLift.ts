/* @layer renderer-components @kind hook */
import type { PointerEvent, RefObject } from 'react';
import type { ReorderDrag } from '../../reorder/reorder.type';
import type { KanbanColumn } from '../KanbanBoard.type';
import type { CardGrab, CardLift } from './card-lift.type';
import { ghostSpot } from './ghost-spot';
import { grabOf } from './grab-of';
import { placeOfSlot } from './place-of-slot';
import { sizesOf } from './sizes-of';

const useCardLift = (drag: ReorderDrag, columns: readonly KanbanColumn[], grab: RefObject<CardGrab | null>) => {
  const onGrab = (event: PointerEvent<HTMLElement>, slot: number): void => {
    if (event.button === 0) grab.current = grabOf(event, slot);
  };
  const { dragging, target, point } = drag;
  const held = grab.current;
  if (dragging === null || target === null || !point || !held) return { lift: null as CardLift | null, onGrab };
  const place = placeOfSlot(sizesOf(columns), dragging);
  const card = columns[place.column]?.cards[place.index];
  const spot = ghostSpot(columns, dragging, target);
  return { lift: card && spot ? { cardId: card.id, spot, point, grab: held } : null, onGrab };
};

export { useCardLift };
