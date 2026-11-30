/* @layer renderer-components @kind hook */
import { useEffect, useRef } from 'react';
import type { KanbanBoardProps, KanbanCardData, KanbanColumn } from '../KanbanBoard.type';
import { placeOfSlot } from './place-of-slot';
import { sizesOf } from './sizes-of';

const useDragReport = <Card extends KanbanCardData>(dragging: number | null, columns: readonly KanbanColumn<Card>[], onDragStateChange: KanbanBoardProps<Card>['onDragStateChange']) => {
  const columnsRef = useRef(columns);
  const callbackRef = useRef(onDragStateChange);
  const wasDragging = useRef(false);
  columnsRef.current = columns;
  callbackRef.current = onDragStateChange;

  useEffect(() => {
    if (dragging === null) {
      if (wasDragging.current) callbackRef.current?.(null);
      wasDragging.current = false;
      return;
    }
    if (wasDragging.current) return;
    const now = columnsRef.current;
    const place = placeOfSlot(sizesOf(now), dragging);
    const column = now[place.column];
    const card = column?.cards[place.index];
    if (!column || !card) return;
    wasDragging.current = true;
    callbackRef.current?.({ cardId: card.id, from: column.id });
  }, [dragging]);
};

export { useDragReport };
