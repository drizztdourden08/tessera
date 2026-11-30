/* @layer renderer-components @kind hook */
import { useRef } from 'react';
import type { PointerEvent } from 'react';
import { isInteractiveTarget } from '../../../primitives/dom/is-interactive-target';
import { DRAG_THRESHOLD } from '../../reorder/reorder.constants';
import type { ReorderDrag } from '../../reorder/reorder.type';
import type { CardDragHandlers, CardDragPending } from '../KanbanBoard.type';

const useCardDrag = (drag: ReorderDrag, enabled: boolean) => {
  const pending = useRef<CardDragPending | null>(null);

  return (slot: number): CardDragHandlers => {
    if (!enabled) return {};
    const raw = drag.handlers(slot);
    return {
      onPointerDown: (event: PointerEvent<HTMLElement>) => {
        if (event.button !== 0 || isInteractiveTarget(event.target, event.currentTarget)) return;
        pending.current = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
      },
      onPointerMove: (event: PointerEvent<HTMLElement>) => {
        if (drag.dragging !== null) {
          raw.onPointerMove(event);
          return;
        }
        const start = pending.current;
        if (!start || start.pointerId !== event.pointerId || Math.hypot(event.clientX - start.x, event.clientY - start.y) < DRAG_THRESHOLD) return;
        pending.current = null;
        const { clientX, clientY, altKey, ctrlKey, metaKey, shiftKey, pointerId, currentTarget } = event;
        raw.onPointerDown({ button: 0, clientX, clientY, altKey, ctrlKey, metaKey, shiftKey, pointerId, currentTarget } as PointerEvent<HTMLElement>);
      },
      onPointerUp: (event: PointerEvent<HTMLElement>) => {
        pending.current = null;
        if (drag.dragging !== null) raw.onPointerUp(event);
      },
      onPointerCancel: () => {
        pending.current = null;
        if (drag.dragging !== null) raw.onPointerCancel();
      },
    };
  };
};

export { useCardDrag };
