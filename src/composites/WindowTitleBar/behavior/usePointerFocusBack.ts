/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useRef } from 'react';
import type { KeyboardEvent, MouseEvent, RefObject } from 'react';
import { isNode } from '../../../primitives/Portal/behavior/is-node';
import { OPEN_TRIGGER_SELECTOR } from '../WindowTitleBar.constants';
import { cancelHide } from './cancel-hide';
import { giveFocusBack } from './give-focus-back';
import type { HideTimer } from './hide-timer.type';
import type { PointerFocusBack } from './pointer-focus-back.type';

const usePointerFocusBack = (barRef: RefObject<HTMLElement | null>, returnRef: RefObject<Element | null>, menuOpen: boolean): PointerFocusBack => {
  const before = useRef<Element | null>(null);
  const wasOpen = useRef(false);
  const timer: HideTimer = useRef(undefined);

  const settle = useCallback((): void => {
    cancelHide(timer);
    timer.current = setTimeout(() => {
      const bar = barRef.current;
      const back = before.current;
      if (!bar || !back || bar.querySelector(OPEN_TRIGGER_SELECTOR)) return;
      before.current = null;
      giveFocusBack(bar, back);
    });
  }, [barRef]);

  useEffect(() => {
    const closed = wasOpen.current && !menuOpen;
    wasOpen.current = menuOpen;
    if (closed) settle();
  }, [menuOpen, settle]);
  useEffect(() => () => cancelHide(timer), []);

  return {
    onPointerDownCapture: () => {
      const bar = barRef.current;
      if (!bar || bar.querySelector(OPEN_TRIGGER_SELECTOR)) return;
      const { body, activeElement } = bar.ownerDocument;
      before.current = (bar.contains(activeElement) ? returnRef.current : activeElement) ?? body;
    },
    onKeyDownCapture: (event: KeyboardEvent<HTMLElement>) => {
      if (event.key === 'Escape') return;
      before.current = null;
    },
    onClick: (event: MouseEvent<HTMLElement>) => {
      if (isNode(event.target) && barRef.current?.contains(event.target)) settle();
    },
  };
};

export { usePointerFocusBack };
