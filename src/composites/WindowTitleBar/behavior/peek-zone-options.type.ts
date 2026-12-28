/* @layer renderer-components @kind types */
import type { RefObject } from 'react';
import type { HideTimer } from './hide-timer.type';

interface PeekZoneOptions {
  tucked: boolean;
  follow: boolean;
  menuOpen: boolean;
  barRef: RefObject<HTMLElement | null>;
  timer: HideTimer;
  lingerMs: number;
  setPeeking: (peeking: boolean) => void;
  hintTimer: HideTimer;
  setHinting: (hinting: boolean) => void;
}

export type { PeekZoneOptions };
