/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import type { RefObject } from 'react';
import { ownerDocumentOf } from '../dom/owner-document';
import { keyboardFocus } from '../hint/keyboard-focus';
import { isTextEntry } from '../undo-stack/is-text-entry';
import { TOUCH_POINTER } from './listbox.constants';

const useHelpArmed = (listRef: RefObject<HTMLElement | null>): boolean => {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;
    const doc = ownerDocumentOf(list);
    const { activeElement } = doc;
    const arm = () => setArmed(true);
    const disarm = () => setArmed(false);
    const pointed = (event: PointerEvent) => setArmed(event.pointerType !== TOUCH_POINTER);
    setArmed(keyboardFocus(activeElement) && !isTextEntry(activeElement));
    doc.addEventListener('keydown', arm);
    doc.addEventListener('pointerdown', disarm);
    doc.addEventListener('wheel', disarm, { passive: true });
    list.addEventListener('pointermove', pointed);
    list.addEventListener('pointerleave', disarm);
    return () => {
      doc.removeEventListener('keydown', arm);
      doc.removeEventListener('pointerdown', disarm);
      doc.removeEventListener('wheel', disarm);
      list.removeEventListener('pointermove', pointed);
      list.removeEventListener('pointerleave', disarm);
    };
  }, [listRef]);

  return armed;
};

export { useHelpArmed };
