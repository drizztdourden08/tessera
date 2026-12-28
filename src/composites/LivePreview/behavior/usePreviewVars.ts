/* @layer renderer-components @kind hook */
import { useLayoutEffect } from 'react';
import type { RefObject } from 'react';

const usePreviewVars = (boxRef: RefObject<HTMLElement | null>, width: number, height: number, scale: number): void => {
  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    box.style.setProperty('--live-preview-w', `${width}px`);
    box.style.setProperty('--live-preview-h', `${height}px`);
    box.style.setProperty('--live-preview-ratio', `${width} / ${height}`);
    box.style.setProperty('--live-preview-scale', String(scale));
  }, [boxRef, width, height, scale]);
};

export { usePreviewVars };
