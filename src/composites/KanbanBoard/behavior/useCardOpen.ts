/* @layer renderer-components @kind hook */
import { useEffect, useRef } from 'react';
import type { MouseEvent } from 'react';
import type { KanbanCardData } from '../KanbanBoard.type';
import { isInteractiveTarget } from '../../../primitives/dom/is-interactive-target';
import { ownerWindowOf } from '../../../primitives/dom/owner-window';

const useCardOpen = <Card extends KanbanCardData>(dragging: number | null, onCardOpen: ((cardId: string) => void) | undefined) => {
  const wasDragged = useRef(false);

  useEffect(() => {
    if (dragging !== null) {
      wasDragged.current = true;
      return undefined;
    }
    if (!wasDragged.current) return undefined;
    const view = ownerWindowOf(null);
    let timer: ReturnType<typeof setTimeout> | undefined;
    const clearNow = () => {
      wasDragged.current = false;
    };
    const clearAfterClick = () => {
      timer = setTimeout(clearNow, 0);
    };
    view.addEventListener('pointerdown', clearNow, { capture: true, once: true });
    view.addEventListener('pointerup', clearAfterClick, { capture: true, once: true });
    return () => {
      clearTimeout(timer);
      view.removeEventListener('pointerdown', clearNow, { capture: true });
      view.removeEventListener('pointerup', clearAfterClick, { capture: true });
    };
  }, [dragging]);

  return (event: MouseEvent<HTMLElement>, card: Card): void => {
    if (!onCardOpen || wasDragged.current || isInteractiveTarget(event.target)) return;
    onCardOpen(card.id);
  };
};

export { useCardOpen };
