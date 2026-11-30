/* @layer renderer-components @kind hook */
import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { ownerWindowOf } from '../../../primitives/dom/owner-window';
import { outsideWindow } from './outside-window';

const useDragCancel = (active: boolean, cancel: () => void, boardRef: RefObject<HTMLElement | null>): void => {
  const latest = useRef(cancel);
  useEffect(() => {
    latest.current = cancel;
  });
  useEffect(() => {
    if (!active) return undefined;
    const view = ownerWindowOf(boardRef.current);
    const doc = view.document;
    const stop = () => latest.current();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') stop();
    };
    const onMenu = (event: Event) => {
      event.preventDefault();
      stop();
    };
    const onDown = (event: PointerEvent) => {
      if (event.button === 2) stop();
    };
    const onHide = () => {
      if (doc.visibilityState === 'hidden') stop();
    };
    const onUp = (event: PointerEvent) => {
      if (!outsideWindow(view, event)) return;
      event.stopPropagation();
      stop();
    };
    view.addEventListener('keydown', onKey);
    view.addEventListener('contextmenu', onMenu);
    view.addEventListener('pointerdown', onDown);
    view.addEventListener('blur', stop);
    view.addEventListener('pointercancel', stop, true);
    view.addEventListener('lostpointercapture', stop, true);
    view.addEventListener('pointerup', onUp, true);
    doc.addEventListener('visibilitychange', onHide);
    return () => {
      view.removeEventListener('keydown', onKey);
      view.removeEventListener('contextmenu', onMenu);
      view.removeEventListener('pointerdown', onDown);
      view.removeEventListener('blur', stop);
      view.removeEventListener('pointercancel', stop, true);
      view.removeEventListener('lostpointercapture', stop, true);
      view.removeEventListener('pointerup', onUp, true);
      doc.removeEventListener('visibilitychange', onHide);
    };
  }, [active, boardRef]);
};

export { useDragCancel };
