/* @layer renderer-components @kind types */
import type { FocusEventHandler, KeyboardEventHandler, MouseEventHandler, RefObject } from 'react';

interface Peek {
  peeking: boolean;
  hinting: boolean;
  focused: boolean;
  returnRef: RefObject<Element | null>;
  handlers: {
    onMouseEnter: MouseEventHandler<HTMLElement>;
    onMouseLeave: MouseEventHandler<HTMLElement>;
    onFocus: FocusEventHandler<HTMLElement>;
    onBlur: FocusEventHandler<HTMLElement>;
    onKeyDown: KeyboardEventHandler<HTMLElement>;
  };
}

export type { Peek };
