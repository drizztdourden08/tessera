/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import type { RefObject } from 'react';
import { observeResize } from '../../../primitives/dom/observe-resize';

const useBoxWidth = (boxRef: RefObject<HTMLElement | null>): number => {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return undefined;
    const read = () => setWidth(box.clientWidth);
    read();
    return observeResize([box], read);
  }, [boxRef]);
  return width;
};

export { useBoxWidth };
