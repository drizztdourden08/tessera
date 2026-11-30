/* @layer renderer-components @kind hook */
import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { ownerWindowOf } from '../../../primitives/dom/owner-window';

const useDragCancel = (active: boolean, cancel: () => void, boardRef: RefObject<HTMLElement | null>): void => {
  const latest = useRef(cancel);
  useEffect(() => {
    latest.current = cancel;
  });
  useEffect(() => {
    if (!active) return undefined;
    const view = ownerWindowOf(boardRef.current);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') latest.current();
    };
    const onMenu = (event: Event) => {
      event.preventDefault();
      latest.current();
    };
    const onDown = (event: PointerEvent) => {
      if (event.button === 2) latest.current();
    };
    view.addEventListener('keydown', onKey);
    view.addEventListener('contextmenu', onMenu);
    view.addEventListener('pointerdown', onDown);
    return () => {
      view.removeEventListener('keydown', onKey);
      view.removeEventListener('contextmenu', onMenu);
      view.removeEventListener('pointerdown', onDown);
    };
  }, [active, boardRef]);
};

export { useDragCancel };
