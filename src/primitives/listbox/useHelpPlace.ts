/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { observeResize } from '../dom/observe-resize';
import { helpFits } from './help-fits';
import { readWithHelp } from './read-with-help';
import type { UseHelpPlaceParams } from './listbox-help.type';

const useHelpPlace = (params: UseHelpPlaceParams): boolean => {
  const { enabled, scrollerRef, listRef, contentKey } = params;
  const [under, setUnder] = useState(false);
  const needed = useRef(0);

  const place = useCallback(() => {
    const list = listRef.current;
    if (list) setUnder(!helpFits(needed.current, list.clientWidth));
  }, [listRef]);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (enabled && list) needed.current = Math.max(needed.current, readWithHelp(list, 'measure', () => list.offsetWidth));
  }, [enabled, listRef, contentKey]);

  useLayoutEffect(() => {
    if (enabled) place();
  });

  useEffect(() => (enabled ? observeResize([scrollerRef.current], place) : undefined), [enabled, scrollerRef, place]);

  return enabled && under;
};

export { useHelpPlace };
