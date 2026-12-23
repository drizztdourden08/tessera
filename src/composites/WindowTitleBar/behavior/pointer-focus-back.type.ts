/* @layer renderer-components @kind types */
import type { KeyboardEvent, MouseEvent, PointerEvent } from 'react';

interface PointerFocusBack {
  onPointerDownCapture: (event: PointerEvent<HTMLElement>) => void;
  onKeyDownCapture: (event: KeyboardEvent<HTMLElement>) => void;
  onClick: (event: MouseEvent<HTMLElement>) => void;
}

export type { PointerFocusBack };
