/* @layer renderer-components @kind types */
import type { RefObject } from 'react';

type HelpMode = 'measure' | 'under';

interface UseHelpPlaceParams {
  enabled: boolean;
  scrollerRef: RefObject<HTMLElement | null>;
  listRef: RefObject<HTMLElement | null>;
  contentKey: string;
}

interface UseCutHelpParams {
  listRef: RefObject<HTMLElement | null>;
  activeIndex: number;
  helpUnder: boolean;
}

interface CutHelp {
  index: number;
  text: string;
  anchorRef: RefObject<HTMLElement | null>;
}

type ListboxHelpTipProps = UseCutHelpParams;

export type { CutHelp, HelpMode, ListboxHelpTipProps, UseCutHelpParams, UseHelpPlaceParams };
