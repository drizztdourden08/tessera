/* @layer renderer-components @kind types */
import type { MouseEvent, PointerEvent } from 'react';

interface PointerFocusBack {
  onPointerDownCapture: (event: PointerEvent<HTMLElement>) => void;
  onKeyDownCapture: () => void;
  onClick: (event: MouseEvent<HTMLElement>) => void;
}

export type { PointerFocusBack };
