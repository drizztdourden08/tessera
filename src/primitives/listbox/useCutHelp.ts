/* @layer renderer-components @kind hook */
import { useEffect, useRef, useState } from 'react';
import { cutHelpCell } from './cut-help-cell';
import { useHelpArmed } from './useHelpArmed';
import type { CutHelp, UseCutHelpParams } from './listbox-help.type';

const useCutHelp = (params: UseCutHelpParams): CutHelp | null => {
  const { listRef, activeIndex, helpUnder } = params;
  const armed = useHelpArmed(listRef);
  const anchorRef = useRef<HTMLElement | null>(null);
  const [cut, setCut] = useState<Omit<CutHelp, 'anchorRef'> | null>(null);

  useEffect(() => {
    const list = listRef.current;
    const cell = armed && list && activeIndex >= 0 ? cutHelpCell(list, activeIndex) : null;
    anchorRef.current = helpUnder && cell ? cell.parentElement : cell;
    setCut(cell ? { index: activeIndex, text: cell.textContent } : null);
  }, [armed, listRef, activeIndex, helpUnder]);

  return cut?.index === activeIndex ? { ...cut, anchorRef } : null;
};

export { useCutHelp };
